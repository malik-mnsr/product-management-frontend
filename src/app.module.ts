import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule, HTTP_INTERCEPTOR } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToastrModule } from 'ngx-toastr';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Auth
import { AuthComponent } from './auth/auth.component';
import { LoginComponent } from './auth/pages/login/login.component';
import { RegisterComponent } from './auth/pages/register/register.component';
import { JwtInterceptor } from './auth/interceptors/jwt.interceptor';

// Products
import { ProductListComponent } from './products/pages/product-list/product-list.component';
import { AddProductComponent } from './products/pages/add-product/add-product.component';
import { ExpensiveProductsComponent } from './products/pages/expensive-products/expensive-products.component';

// Users
import { UserListComponent } from './users/pages/user-list/user-list.component';
import { AddUserComponent } from './users/pages/add-user/add-user.component';
import { GenerateProfilesComponent } from './users/pages/generate-profiles/generate-profiles.component';

// Shared
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { SidebarComponent } from './shared/components/sidebar/sidebar.component';
import { DashboardComponent } from './shared/pages/dashboard/dashboard.component';

@NgModule({
  declarations: [
    AppComponent,
    AuthComponent,
    LoginComponent,
    RegisterComponent,
    ProductListComponent,
    AddProductComponent,
    ExpensiveProductsComponent,
    UserListComponent,
    AddUserComponent,
    GenerateProfilesComponent,
    NavbarComponent,
    SidebarComponent,
    DashboardComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    BrowserAnimationsModule,
    FormsModule,
    ReactiveFormsModule,
    ToastrModule.forRoot({
      positionClass: 'toast-top-right',
      preventDuplicates: true,
      timeOut: 4000
    })
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTOR,
      useClass: JwtInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }