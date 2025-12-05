# Environment Configuration

## Development
For development, the application connects to the backend at:
- Base URL: `http://localhost:8080`

## Production
Update the API base URL in:
- `src/app/core/services/auth.service.ts`
- `src/app/core/services/product.service.ts`
- `src/app/core/services/user.service.ts`

## Environment Variables

Create a `.env` file in the root directory:

```
NG_APP_API_URL=http://localhost:8080
NG_APP_ENVIRONMENT=development
```

Then access in your services:
```typescript
const apiUrl = import.meta.env.NG_APP_API_URL;
```

## CORS Configuration

Ensure your backend has CORS enabled:

```java
@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
            .allowedOrigins("http://localhost:4200")
            .allowedMethods("GET", "POST", "PUT", "DELETE")
            .allowedHeaders("*")
            .allowCredentials(true);
    }
}
```

## Authentication

JWT tokens are stored in browser's localStorage under key: `jwt_token`

Token format in requests:
```
Authorization: Bearer <jwt_token>
```
