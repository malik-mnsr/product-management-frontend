# Product Management Frontend - Angular

A modern, feature-rich Angular 17 web application that extends the Python CLI for managing products and users. This frontend provides a beautiful, intuitive interface for all your product and user management needs.

## 🎯 Features

### Authentication
- ✅ User login with JWT token authentication
- ✅ User signup with form validation
- ✅ Secure token storage in localStorage
- ✅ Automatic logout functionality
- ✅ Protected routes with AuthGuard

### Product Management
- 📦 View all products with detailed information
- ➕ Create new products with validation
- ✏️  Edit existing products
- 🗑️  Delete products with confirmation
- 💰 Search for expensive products by price threshold
- 📊 Real-time updates of product list

### User Management  
- 👥 View all system users
- ➕ Create new user accounts
- ✏️  Edit user information
- 🗑️  Delete user accounts
- 📊 Generate and view user behavior profiles
- 🔄 Profile analysis with categorization (READ_HEAVY, WRITE_HEAVY, etc.)

### Dashboard
- 🎯 Quick navigation to all features
- 📈 System overview with key metrics
- ℹ️  Quick guide for all functionality
- 🎨 Responsive and modern design

## 🛠️ Tech Stack

- **Framework**: Angular 17 with standalone components
- **Language**: TypeScript 5.2
- **Styling**: Tailwind CSS 3.3
- **HTTP Client**: Angular HttpClient with interceptors
- **State Management**: RxJS Observables
- **Routing**: Angular Router with route guards
- **Forms**: Reactive Forms with validation

## 📋 Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── services/
│   │   │   ├── auth.service.ts          # Authentication logic
│   │   │   ├── product.service.ts       # Product API calls
│   │   │   └── user.service.ts          # User API calls
│   │   ├── interceptors/
│   │   │   └── auth.interceptor.ts      # JWT token injection
│   │   └── guards/
│   │       └── auth.guard.ts            # Route protection
│   ├── features/
│   │   ├── auth/
│   │   │   ├── login.component.ts       # Login page
│   │   │   └── signup.component.ts      # Signup page
│   │   ├── products/
│   │   │   └── product-list.component.ts # Product management
│   │   └── users/
│   │       └── user-list.component.ts    # User management
│   ├── shared/
│   │   ├── layout.component.ts          # Main layout with navbar
│   │   └── dashboard.component.ts       # Dashboard/home page
│   ├── app.component.ts                 # Root component
│   └── app.routes.ts                    # Route configuration
├── main.ts                              # Application bootstrap
├── index.html                           # HTML template
└── styles.scss                          # Global styles
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn
- Angular CLI 17 (optional, but recommended)

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd product-management-frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure the API base URL:**
   - Open `src/app/core/services/auth.service.ts`
   - Change `BASE_URL` if your backend is not running on `http://localhost:8080`

### Running the Application

1. **Start the development server:**
   ```bash
   npm start
   ```
   The application will open automatically at `http://localhost:4200`

2. **Build for production:**
   ```bash
   npm run build
   ```
   Build artifacts will be stored in the `dist/` directory.

3. **Run tests:**
   ```bash
   npm test
   ```

## 🔐 Authentication Flow

1. User navigates to the login/signup page
2. Credentials are sent to the backend API
3. Backend returns a JWT token
4. Token is stored in localStorage
5. AuthInterceptor automatically includes token in all API requests
6. Protected routes check if user is authenticated via AuthGuard
7. On logout, token is removed from localStorage

## 🔌 API Integration

The frontend communicates with the following backend endpoints:

### Authentication
- `POST /api/auth/register` - Sign up new user
- `POST /api/auth/login` - Sign in user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `GET /api/products/expensive?priceThreshold=X` - Get expensive products

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `POST /api/users/generate-profiles` - Generate behavior profiles
- `GET /api/users/profiles` - Get user behavior profiles

## 🎨 UI/UX Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Dark/Light Gradients**: Beautiful gradient backgrounds for login/signup
- **Interactive Modals**: Create and edit forms in modal dialogs
- **Real-time Updates**: Data refreshes immediately after operations
- **Form Validation**: Client-side validation with error messages
- **Loading States**: Visual feedback during API calls
- **Error Handling**: User-friendly error messages
- **Confirmation Dialogs**: Prevent accidental deletions

## 📝 Data Models

### User
```typescript
{
  id: number;
  name: string;
  email: string;
  age: number;
}
```

### Product
```typescript
{
  id: number;
  name: string;
  price: number;
  expirationDate: string;
}
```

### User Behavior Profile
```typescript
{
  userId: number;
  behaviorType: string; // READ_HEAVY, WRITE_HEAVY, etc.
  description: string;
}
```

## 🔧 Available Commands

```bash
# Development
npm start                 # Start dev server
npm run build            # Build for production
npm test                 # Run unit tests
npm run lint             # Run ESLint

# Building
npm run build            # Build for production
npm run build --prod     # Build with optimization
```

## 🌐 Deployment

### Deploying to Vercel
```bash
npm install -g vercel
vercel
```

### Deploying to Netlify
```bash
npm run build
# Drag and drop the 'dist' folder to Netlify
```

### Deploying to Firebase
```bash
npm install -g firebase-tools
firebase login
firebase init
npm run build
firebase deploy
```

## 🐛 Troubleshooting

### Issue: API Connection Errors
**Solution**: Make sure your backend server is running on `http://localhost:8080`

### Issue: Port 4200 Already in Use
**Solution**: Run on a different port:
```bash
ng serve --port 4201
```

### Issue: Token Not Persisting
**Solution**: Check browser's localStorage is enabled in settings

### Issue: CORS Errors
**Solution**: Ensure backend has CORS enabled for `http://localhost:4200`

## 📚 Further Documentation

- [Angular Official Documentation](https://angular.io/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [RxJS Documentation](https://rxjs.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 🤝 Contributing

To contribute to this project:

1. Create a feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
3. Push to the branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

Built with ❤️ by the Development Team

## 🙏 Acknowledgments

- Thanks to the Angular community for excellent documentation
- Tailwind CSS for the amazing utility-first CSS framework
- The Python CLI that inspired this frontend

---

## 📞 Support

For issues and questions, please open an issue on the GitHub repository.

**Happy coding! 🚀**
