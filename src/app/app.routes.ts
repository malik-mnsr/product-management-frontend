import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login.component';
import { SignupComponent } from './features/auth/signup.component';
import { LayoutComponent } from './shared/layout.component';
import { DashboardComponent } from './shared/dashboard.component';
import { ProductListComponent } from './features/products/product-list.component';
import { UserListComponent } from './features/users/user-list.component';
import { AuthGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'products', component: ProductListComponent },
      { path: 'users', component: UserListComponent }
    ]
  },
  { path: '**', redirectTo: '/dashboard' }
];
