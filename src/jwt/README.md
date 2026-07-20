# JWT (JSON Web Token)

This folder contains JWT-related functionality for authentication and authorization.

## Structure

- Token generation
- Token verification
- Token payload interfaces
- JWT strategy for Passport.js

## Example

```typescript
// jwt.service.ts
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async generateToken(payload: any): Promise<string> {
    return this.jwtService.sign(payload);
  }

  async verifyToken(token: string): Promise<any> {
    return this.jwtService.verify(token);
  }
}
```

## Rules

- Keep JWT configuration in environment variables
- Do NOT store secrets in code
- Use appropriate token expiration times
- Follow security best practices for token handling
