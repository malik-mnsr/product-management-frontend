import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './auth/guards/auth.guard';
import { LoginComponent } from './auth/pages/login/login.component';
import { RegisterComponent } from './auth/pages/register/register.component';
import { DashboardComponent } from './shared/pages/dashboard/dashboard.component';
import { ProductListComponent } from './products/pages/product-list/product-list.component';
import { AddProductComponent } from './products/pages/add-product/add-product.component';
import { ExpensiveProductsComponent } from './products/pages/expensive-products/expensive-products.component';
import { UserListComponent } from './users/pages/user-list/user-list.component';
import { AddUserComponent } from './users/pages/add-user/add-user.component';
import { GenerateProfilesComponent } from './users/pages/generate-profiles/generate-profiles.component';

const routes: Routes = [
  // Auth Routes
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'auth/login', component: LoginComponent },
  { path: 'auth/register', component: RegisterComponent },

  // Dashboard
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard]
  },

  // Product Routes
  {
    path: 'products',
    canActivate: [AuthGuard],
    children: [
      { path: '', component: ProductListComponent },
      { path: 'add', component: AddProductComponent },
      { path: 'edit/:id', component: AddProductComponent },
      { path: 'expensive', component: ExpensiveProductsComponent }
    ]
  },

  // User Routes
  {
    path: 'users',
    canActivate: [AuthGuard],
    children: [
      { path: '', component: UserListComponent },
      { path: 'add', component: AddUserComponent },
      { path: 'edit/:id', component: AddUserComponent },
      { path: 'profiles', component: GenerateProfilesComponent }
    ]
  },

  // Wildcard
  { path: '**', redirectTo: '/dashboard' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }