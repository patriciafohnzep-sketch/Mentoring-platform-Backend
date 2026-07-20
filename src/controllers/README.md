# Controllers

This folder contains all NestJS controllers. Controllers are responsible for handling incoming HTTP requests and returning responses to the client.

## Structure

Each controller should follow this pattern:
- One controller per resource (e.g., `user.controller.ts`, `product.controller.ts`)
- Controllers should only handle HTTP concerns (parsing requests, validating input, returning responses)
- Business logic should be delegated to services (located in `src/routes/`)

## Example

```typescript
import { Controller, Get, Post, Body, Param } from '@nestjs/common';

@Controller('users')
export class UserController {
  @Get()
  findAll() {
    // Call service and return response
  }

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    // Call service and return response
  }
}
```

## Rules

- Do NOT place business logic in controllers
- Do NOT access the database directly from controllers
- Always use DTOs for request validation
- Use appropriate HTTP status codes
