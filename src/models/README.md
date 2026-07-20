# Models

This folder contains data models, interfaces, and DTOs (Data Transfer Objects).

## Structure

- `*.entity.ts` - Database entity definitions
- `*.dto.ts` - Data Transfer Objects for request/response
- `*.interface.ts` - TypeScript interfaces
- `*.schema.ts` - Database schemas (if using MongoDB)

## Example

```typescript
// user.entity.ts
export class User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
}

// create-user.dto.ts
export class CreateUserDto {
  email: string;
  name: string;
  password: string;
}
```

## Rules

- Keep models simple and focused on data structure
- Use DTOs for API request/response validation
- Do NOT place business logic in models
- Do NOT import controllers or services
