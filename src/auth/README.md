# Auth (Authentication & Authorization)

This folder contains authentication and authorization logic.

## Structure

- Auth module
- Auth service
- Auth guards
- Auth strategies (Passport.js)
- Login/register DTOs

## Example

```typescript
// auth.guard.ts
import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    // Check authentication
    return true;
  }
}
```

## Rules

- Use JWT for stateless authentication
- Implement proper password hashing
- Use guards for route protection
- Never expose sensitive user data
