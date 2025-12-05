import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { environment } from '../../environment/environment.js';
import { TokenStorageService } from './token-storage.service.js';

export interface AuthResponse {
  token: string;
  message: string;
  user?: any;
}

export interface LoginRequest {
  email: string;
  password: number;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  age: number;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiBaseUrl}/api/auth`;
  private currentUserSubject: BehaviorSubject<any>;
  public currentUser$: Observable<any>;

  constructor(
    private http: HttpClient,
    private tokenStorageService: TokenStorageService
  ) {
    this.currentUserSubject = new BehaviorSubject<any>(
      this.tokenStorageService.getUser()
    );
    this.currentUser$ = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): any {
    return this.currentUserSubject.value;
  }

  register(data: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, data)
      .pipe(
        tap(response => {
          if (response.token) {
            this.tokenStorageService.saveToken(response.token);
            this.tokenStorageService.saveUser(response.user || {});
            this.currentUserSubject.next(response.user || {});
          }
        }),
        catchError(this.handleError)
      );
  }

  login(data: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, data)
      .pipe(
        tap(response => {
          if (response.token) {
            this.tokenStorageService.saveToken(response.token);
            this.tokenStorageService.saveUser(response.user || {});
            this.currentUserSubject.next(response.user || {});
          }
        }),
        catchError(this.handleError)
      );
  }

  logout(): void {
    this.tokenStorageService.clearAll();
    this.currentUserSubject.next(null);
  }

  isAuthenticated(): boolean {
    return this.tokenStorageService.isLoggedIn();
  }

  getToken(): string | null {
    return this.tokenStorageService.getToken();
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An unknown error occurred';

    if (error.error instanceof ErrorEvent) {
      errorMessage = error.error.message;
    } else {
      errorMessage = error.error?.message || `Error Code: ${error.status}`;
    }

    return throwError(() => new Error(errorMessage));
  }
}