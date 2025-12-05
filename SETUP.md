# SETUP GUIDE - Product Management Frontend

## Prerequisites

Before you start, ensure you have the following installed:

- **Node.js**: v18 or higher (Download from https://nodejs.org/)
- **npm**: v9 or higher (Comes with Node.js)
- **Angular CLI**: v17 (Optional, but recommended)
  ```bash
  npm install -g @angular/cli@17
  ```

## Installation Steps

### 1. Navigate to Project Directory
```bash
cd /path/to/product-management-frontend
```

### 2. Install Dependencies
```bash
npm install
```

This will install all required packages including:
- Angular 17
- RxJS
- Tailwind CSS
- TypeScript
- And other development dependencies

### 3. Configure API Connection

By default, the app connects to `http://localhost:8080`. 

**If your backend runs on a different URL**, update these files:

**src/app/core/services/auth.service.ts (line 22)**
```typescript
private apiUrl = 'http://YOUR_API_URL:PORT/api/auth';
```

**src/app/core/services/product.service.ts (line 16)**
```typescript
private apiUrl = 'http://YOUR_API_URL:PORT/api/products';
```

**src/app/core/services/user.service.ts (line 22)**
```typescript
private apiUrl = 'http://YOUR_API_URL:PORT/api/users';
```

## Running the Application

### Development Server

Start the development server:
```bash
npm start
```

The application will automatically open in your default browser at:
```
http://localhost:4200
```

If it doesn't open automatically, manually visit the URL above.

### Building for Production

To create an optimized production build:
```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory. Use the contents of this directory when deploying to a web server.

### Running Tests

Execute unit tests via Karma:
```bash
npm test
```

### Watching for File Changes

Watch for file changes during development:
```bash
npm run watch
```

## Project Structure

```
product-management-frontend/
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── services/
│   │   │   │   ├── auth.service.ts
│   │   │   │   ├── product.service.ts
│   │   │   │   └── user.service.ts
│   │   │   ├── interceptors/
│   │   │   │   └── auth.interceptor.ts
│   │   │   └── guards/
│   │   │       └── auth.guard.ts
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   │   ├── login.component.ts
│   │   │   │   └── signup.component.ts
│   │   │   ├── products/
│   │   │   │   └── product-list.component.ts
│   │   │   └── users/
│   │   │       └── user-list.component.ts
│   │   ├── shared/
│   │   │   ├── layout.component.ts
│   │   │   └── dashboard.component.ts
│   │   ├── app.component.ts
│   │   └── app.routes.ts
│   ├── main.ts
│   ├── index.html
│   ├── styles.scss
│   ├── test.ts
│   └── polyfills.ts
├── angular.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── package.json
├── README.md
└── SETUP.md (this file)
```

## Backend Setup

### For Spring Boot Backend

1. Ensure your Spring Boot backend is running
2. Check that CORS is enabled for `http://localhost:4200`
3. Verify all API endpoints are accessible

#### Required Backend Endpoints

**Authentication:**
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

**Products:**
- `GET /api/products` - Get all products
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `GET /api/products/expensive?priceThreshold=X` - Get expensive products

**Users:**
- `GET /api/users` - Get all users
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `POST /api/users/generate-profiles` - Generate profiles
- `GET /api/users/profiles` - Get user profiles

## Common Issues & Solutions

### Issue: Port 4200 Already in Use
```bash
# Use a different port
ng serve --port 4201
```

### Issue: API Connection Error
- Check if backend is running: `http://localhost:8080`
- Verify correct API URL in service files
- Check browser console for CORS errors
- Ensure backend has CORS enabled

### Issue: Token Not Persisting
- Check if browser allows localStorage
- Verify no browser extensions are blocking storage
- Clear browser cache and cookies
- Try in incognito mode

### Issue: Module Not Found
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

### Issue: Build Fails
```bash
# Clear Angular cache
rm -rf .angular
npm run build
```

## Environment Setup

### Development Environment

The application is configured for development by default. Key settings:

- **API Base URL**: `http://localhost:8080`
- **Production**: `false`
- **Source Maps**: Enabled
- **Hot Module Reload**: Enabled

### Production Environment

For production deployment:

1. Build the application:
   ```bash
   npm run build
   ```

2. Deploy `dist/product-management-frontend` to your web server

3. Update backend API URL if needed in service files

4. Ensure CORS is properly configured on backend

## Debugging

### Browser DevTools

1. Open Chrome DevTools (F12)
2. Check Console tab for errors
3. Use Network tab to inspect API calls
4. Use Application tab to view localStorage tokens

### Angular DevTools Extension

Install Angular DevTools browser extension for better debugging:
- [Chrome Extension](https://chrome.google.com/webstore)
- Search for "Angular DevTools"

### Logging

Add console logs in services for debugging:

```typescript
console.log('API Response:', data);
console.error('API Error:', error);
```

## Performance Tips

1. **Enable Production Build**
   ```bash
   npm run build -- --prod
   ```

2. **Lazy Load Routes** (already configured)

3. **Use OnPush Change Detection** in components for better performance

4. **Implement Virtual Scrolling** for large lists

## Security Notes

1. **Token Storage**: Tokens are stored in localStorage (not HTTP-only cookies)
   - For production, consider using HTTP-only cookies
   
2. **HTTPS**: Always use HTTPS in production

3. **CORS**: Configure CORS properly on backend

4. **Input Validation**: Client-side validation is implemented, backend validation is required

## Deployment

### Deploying to Vercel
```bash
npm install -g vercel
vercel
```

### Deploying to Netlify
```bash
npm run build
# Drag dist/ folder to Netlify dashboard
```

### Deploying to Firebase
```bash
npm install -g firebase-tools
firebase login
firebase init
firebase deploy
```

### Deploying to Traditional Web Server
```bash
npm run build
# Copy contents of dist/product-management-frontend to web server
```

## Getting Help

For issues and questions:

1. Check the [Angular Documentation](https://angular.io/docs)
2. Review error messages in browser console
3. Check README.md for API documentation
4. Open an issue on GitHub with:
   - Error message
   - Steps to reproduce
   - Expected vs actual behavior

## Next Steps

After successful setup:

1. ✅ Login with test credentials
2. ✅ Explore Product Management features
3. ✅ Try User Management functionality
4. ✅ Generate and view user behavior profiles
5. ✅ Integrate with your backend API

## Support

For additional support:
- Check ENVIRONMENT.md for configuration details
- Review README.md for feature documentation
- Check browser console for detailed error messages

---

**Happy Coding! 🚀**

Last Updated: 2024
