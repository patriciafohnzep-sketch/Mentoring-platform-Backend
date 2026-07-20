# Routes (Services)

This folder contains NestJS services that handle business logic. Despite the folder name "routes", these are NestJS services.

## Structure

Each service should follow this pattern:
- One service per resource (e.g., `user.service.ts`, `product.service.ts`)
- Services contain all business logic and data manipulation
- Services interact with models/repository for database operations

## Example

```typescript
import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
  async findAll() {
    // Business logic here
    return [];
  }

  async create(createUserDto: CreateUserDto) {
    // Business logic here
    return {};
  }
}
```

## Rules

- Do NOT handle HTTP concerns in services
- Do NOT import controllers
- Use dependency injection for database/repository access
- Keep services focused on a single responsibility
