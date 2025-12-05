import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service.js'
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  loading = false;
  submitted = false;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private authService: AuthService,
    private toastr: ToastrService
  ) {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    // Rediriger si déjà connecté
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/dashboard']);
    }
  }

  get f() {
    return this.loginForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.loginForm.invalid) {
      console.log('Form invalid:', this.loginForm.errors);
      console.log('Email errors:', this.f['email'].errors);
      console.log('Password errors:', this.f['password'].errors);
      return;
    }

    this.loading = true;

    const loginData = {
      email: this.f['email'].value,
      password: Number(this.f['password'].value)
    };
    
    console.log('Sending login data:', loginData);

    this.authService.login(loginData).subscribe({
      next: (response) => {
        console.log('Login successful:', response);
        this.loading = false;
        this.toastr.success(response.message || 'Connexion réussie');
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        console.error('Login error:', error);
        this.toastr.error(error.message || 'Erreur de connexion');
        this.loading = false;
      }
    });
  }

  goToRegister(): void {
    this.router.navigate(['/auth/register']);
  }
}