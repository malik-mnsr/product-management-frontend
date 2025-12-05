import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-green-500 to-blue-600 flex items-center justify-center p-4">
      <div class="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
        <div class="text-center mb-8">
          <h1 class="text-3xl font-bold text-gray-800">🎉 Create Account</h1>
          <p class="text-gray-600 mt-2">Join our Product Management System</p>
        </div>

        <form [formGroup]="signupForm" (ngSubmit)="onSubmit()" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input 
              type="text" 
              formControlName="name"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="John Doe"
            />
            <p *ngIf="signupForm.get('name')?.invalid && signupForm.get('name')?.touched" 
               class="text-red-500 text-sm mt-1">
              Name is required
            </p>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input 
              type="email" 
              formControlName="email"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="your@email.com"
            />
            <p *ngIf="signupForm.get('email')?.invalid && signupForm.get('email')?.touched" 
               class="text-red-500 text-sm mt-1">
              Valid email is required
            </p>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Age</label>
            <input 
              type="number" 
              formControlName="age"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="25"
            />
            <p *ngIf="signupForm.get('age')?.invalid && signupForm.get('age')?.touched" 
               class="text-red-500 text-sm mt-1">
              Age must be a positive number
            </p>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              formControlName="password"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="••••••••"
            />
            <p *ngIf="signupForm.get('password')?.invalid && signupForm.get('password')?.touched" 
               class="text-red-500 text-sm mt-1">
              Password must be at least 6 characters
            </p>
          </div>

          <button 
            type="submit" 
            [disabled]="signupForm.invalid || loading"
            class="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white font-semibold py-2 rounded-lg transition"
          >
            {{ loading ? '⏳ Creating account...' : '✅ Sign Up' }}
          </button>

          <p *ngIf="error" class="text-red-500 text-sm bg-red-50 p-3 rounded">
            {{ error }}
          </p>
        </form>

        <div class="mt-6 border-t pt-4 text-center">
          <p class="text-gray-600">Already have an account? 
            <a routerLink="/login" class="text-green-500 hover:underline font-semibold">Sign In</a>
          </p>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class SignupComponent implements OnInit {
  signupForm!: FormGroup;
  loading = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.signupForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      age: ['', [Validators.required, Validators.min(1)]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
    if (this.signupForm.invalid) return;

    this.loading = true;
    this.error = '';

    const { name, email, age, password } = this.signupForm.value;
    
    this.authService.signup(name, email, password, age).subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Sign up failed. Please try again.';
      }
    });
  }
}
