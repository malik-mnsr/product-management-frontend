import { Component } from '@angular/core';
import { AuthService } from './app/auth/services/auth.service.js';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  constructor(private authService: AuthService) { }

  get isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }
}