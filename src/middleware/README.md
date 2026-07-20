# Middleware

This folder contains NestJS middleware functions that process requests before they reach controllers.

## Structure

- Request/response transformation
- Logging
- CORS
- Rate limiting
- Input sanitization

## Example

```typescript
// sanitize.middleware.ts
import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class SanitizeMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    // Sanitize request data
    next();
  }
}
```

## Rules

- Middleware should be generic and reusable
- Do NOT place business logic in middleware
- Use middleware for cross-cutting concerns
- Register middleware in the app module
