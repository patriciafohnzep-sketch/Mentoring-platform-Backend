# Utils

This folder contains utility functions and helper classes that can be used across the application.

## Structure

- Helper functions for common operations
- Custom decorators
- Validators
- Formatters
- Error handling utilities

## Example

```typescript
// hash.util.ts
import * as bcrypt from 'bcrypt';

export class HashUtil {
  static async hash(password: string): Promise<string> {
    return bcrypt.hash(password, 10);
  }

  static async compare(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }
}
```

## Rules

- Keep utility functions pure and stateless
- Do NOT import controllers, services, or models
- Do NOT have side effects
- Functions should be reusable across the application
