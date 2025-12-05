// === ULTIMATE TELEMETRY AGENT 2025 - MAXIMUM DETAILS EDITION ===
class UltimateTelemetryAgent {
  private events: any[] = [];
  private otelEndpoint = 'http://localhost:4318/v1/traces';
  private currentUser = this.loadUser();

  constructor() {
    this.init();
    console.info('ULTIMATE TELEMETRY AGENT → MAX DETAILS ACTIVATED');
  }

  private loadUser() {
    try {
      const u = localStorage.getItem('user');
      const t = localStorage.getItem('token');
      if (u && t) return JSON.parse(u);
    } catch {}
    return null;
  }

  private getUserAttrs() {
    if (!this.currentUser) return { 'enduser.id': 'anonymous', 'enduser.email': 'anonymous', 'enduser.role': 'GUEST' };
    return {
      'enduser.id': this.currentUser.id || this.currentUser.sub || 'unknown',
      'enduser.email': this.currentUser.email || this.currentUser.username || 'unknown@example.com',
      'enduser.role': this.currentUser.role || this.currentUser.authorities?.[0] || 'USER'
    };
  }

  private init() {
    document.addEventListener('click', e => this.trackClick(e));
    this.instrumentFetch();
    setInterval(() => this.flush(), 4000);
  }

  private trackClick(e: Event) {
    const el = e.target as HTMLElement;
    const clickable = el.closest('button, a, input, [role="button"]');
    if (!clickable) return;

    const text = (clickable as HTMLElement).innerText?.trim() || clickable.getAttribute('aria-label') || clickable.id || 'unknown';
    const form = clickable.closest('form');
    const formData: any = {};

    if (form) {
      new FormData(form as HTMLFormElement).forEach((value, key) => {
        formData[key] = value;
      });
    }

    this.record('ui.click', `User clicked: "${text}"`, {
      'ui.element': clickable.tagName,
      'ui.text': text,
      'ui.id': clickable.id,
      'ui.class': clickable.className,
      'ui.form.data': JSON.stringify(formData),
      'page.url': location.href,
      'page.path': location.pathname,
      ...this.getUserAttrs()
    });
  }

  private instrumentFetch() {
    const orig = window.fetch;
    window.fetch = (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
      const method = (init?.method || 'GET').toUpperCase();
      const start = performance.now();

      let reqBody: any = null;
      if (init?.body && typeof init.body === 'string') {
        try { reqBody = JSON.parse(init.body); } catch {}
      }

      return orig(input, init).then(async res => {
        const duration = performance.now() - start;
        let resBody: any = null;
        try { resBody = await res.clone().json(); } catch {}

        // Detect login
        if (url.includes('/api/auth/login') && res.ok && resBody?.user) {
          this.currentUser = resBody.user;
          localStorage.setItem('user', JSON.stringify(resBody.user));
          localStorage.setItem('token', resBody.token || resBody.accessToken || 'set');
        }

        const operation = this.makeOperationName(method, url, reqBody, resBody);

        this.record('http.client.request', operation, {
          'http.method': method,
          'http.url': url,
          'http.status_code': res.status,
          'http.duration_ms': Math.round(duration),
          'http.request.body': reqBody ? JSON.stringify(reqBody) : undefined,
          'http.response.body': resBody ? JSON.stringify(resBody) : undefined,
          'http.response.size': res.headers.get('content-length') || 'unknown',
          'network.bytes_sent': init?.body ? String(init.body).length : 0,
          'network.bytes_received': res.headers.get('content-length') || 0,
          'page.url': location.href,
          ...this.getUserAttrs()
        });

        return res;
      });
    };
  }

  private makeOperationName(method: string, url: string, req?: any, res?: any): string {
    const path = new URL(url, location.origin).pathname;

    if (path.includes('/auth/login')) return 'User Login';
    if (path.includes('/auth/register')) return 'User Register';

    if (path.startsWith('/api/products')) {
      if (method === 'POST') return `Create Product → ${req?.name || 'New'}`;
      if (method === 'PUT') return `Update Product #${path.match(/\/(\d+)/)?.[1] || '?'} → ${req?.name || ''}`;
      if (method === 'DELETE') return `Delete Product #${path.match(/\/(\d+)/)?.[1] || '?'}`;
      if (method === 'GET' && path.endsWith('/products')) return 'List All Products';
      if (method === 'GET') return `Read Product #${path.match(/\/(\d+)/)?.[1] || '?'}`;
    }

    return `${method} ${path}`;
  }

  private record(name: string, description: string, attrs: Record<string, any>) {
    this.events.push({
      name,
      description,
      timestamp: Date.now(),
      attrs
    });
  }

  private async flush() {
    if (!this.events.length) return;
    const batch = this.events.splice(0);

    const spans = batch.map(ev => ({
      traceId: this.randomHex(32),
      spanId: this.randomHex(16),
      name: ev.description,
      kind: ev.name.startsWith('http') ? 3 : 1,
      startTimeUnixNano: String(ev.timestamp * 1_000_000),
      endTimeUnixNano: String((ev.timestamp + 100) * 1_000_000),
      attributes: Object.entries(ev.attrs).map(([k, v]) => ({
        key: k,
        value: { stringValue: v === undefined ? 'null' : String(v) }
      })),
      status: { code: 0 }
    }));

    const payload = {
      resourceSpans: [{
        resource: { attributes: [
          { key: "service.name", value: { stringValue: "frontend-product-app" } },
          { key: "deployment.environment", value: { stringValue: "development" } },
          ...Object.entries(this.getUserAttrs()).map(([k, v]) => ({
            key: k, value: { stringValue: v }
          }))
        ]},
        scopeSpans: [{ scope: { name: "ultimate-agent", version: "2.0" }, spans }]
      }]
    };

    try {
      await fetch(this.otelEndpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload), keepalive: true
      });
    } catch { this.events.unshift(...batch); }
  }

  private randomHex(len: number) {
    return Array.from({ length: len }, () => Math.floor(Math.random() * 16).toString(16)).join('');
  }
}

// DÉMARRAGE IMMÉDIAT
new UltimateTelemetryAgent();