# Project Architecture Guide for Agents

## Project Overview
This is a NestJS backend API project (`m-link-api`) following a modular architecture.

## Folder Structure

```
src/
├── controllers/    # HTTP request handlers (NestJS Controllers)
├── routes/         # Business logic services (NestJS Services)
├── models/         # Data models, DTOs, interfaces, entities
├── utils/          # Utility functions and helpers
├── jwt/            # JWT token generation and verification
├── auth/           # Authentication and authorization logic
├── middleware/      # Request/response middleware
├── db/             # Database configuration and connection
│   └── migrations/ # Database migration files
├── app.module.ts   # Root application module
├── main.ts         # Application entry point
└── app.controller.ts # Default app controller (remove if not needed)
```

## Rules for Agents

### DO NOT Create Extra Folders
The folder structure above is **final and complete**. Do NOT create additional folders like:
- `services/` (use `routes/` instead)
- `interfaces/` (use `models/` instead)
- `helpers/` (use `utils/` instead)
- `guards/` (use `auth/` instead)
- `strategies/` (use `auth/` instead)
- `dto/` (use `models/` instead)

### File Placement Rules

1. **Controllers** (`src/controllers/`):
   - Place all NestJS controllers here
   - One controller per resource
   - Handle HTTP concerns only

2. **Routes/Services** (`src/routes/`):
   - Place all business logic services here
   - Despite the name, these are NestJS services
   - Handle business logic and data manipulation

3. **Models** (`src/models/`):
   - Place all data models, DTOs, interfaces, entities here
   - Use `.entity.ts` for database entities
   - Use `.dto.ts` for Data Transfer Objects
   - Use `.interface.ts` for TypeScript interfaces

4. **Utils** (`src/utils/`):
   - Place utility functions and helpers here
   - Keep functions pure and stateless
   - Do NOT import controllers, services, or models

5. **JWT** (`src/jwt/`):
   - Place JWT-related functionality here
   - Token generation and verification
   - JWT strategy configuration

6. **Auth** (`src/auth/`):
   - Place authentication and authorization logic here
   - Guards, strategies, login/register DTOs

7. **Middleware** (`src/middleware/`):
   - Place NestJS middleware here
   - Request/response transformation
   - Cross-cutting concerns (logging, sanitization, etc.)

8. **Database** (`src/db/`):
   - Place database configuration here
   - Connection management
   - Repository patterns

9. **Migrations** (`src/db/migrations/`):
   - Place database migration files here
   - Timestamped migration files

## Module Registration

When creating new modules, register them in `app.module.ts`:

```typescript
@Module({
  imports: [
    // Register new modules here
    UserModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
```

## Naming Conventions

- Controllers: `*.controller.ts` (e.g., `user.controller.ts`)
- Services: `*.service.ts` (e.g., `user.service.ts`)
- DTOs: `*.dto.ts` (e.g., `create-user.dto.ts`)
- Entities: `*.entity.ts` (e.g., `user.entity.ts`)
- Middleware: `*.middleware.ts` (e.g., `sanitize.middleware.ts`)
- Guards: `*.guard.ts` (e.g., `auth.guard.ts`)
- Modules: `*.module.ts` (e.g., `user.module.ts`)

## Import Patterns

```typescript
// Import from controllers
import { UserController } from './controllers/user.controller';

// Import from routes (services)
import { UserService } from './routes/user.service';

// Import from models
import { User } from './models/user.entity';
import { CreateUserDto } from './models/create-user.dto';

// Import from utils
import { HashUtil } from './utils/hash.util';

// Import from middleware
import { SanitizeMiddleware } from './middleware/sanitize.middleware';
```

## Important Notes

1. **No New Folders**: The structure is complete. Do not create additional folders.
2. **Single Responsibility**: Each folder has a specific purpose. Do not mix concerns.
3. **Module Registration**: Always register new modules in `app.module.ts`.
4. **Environment Variables**: Use `.env` file for configuration (never commit secrets).
5. **TypeScript**: Use TypeScript for all files. Follow existing code style.

## Common Mistakes to Avoid

- Creating `services/` folder (use `routes/` instead)
- Creating `dto/` folder (use `models/` instead)
- Placing business logic in controllers
- Importing controllers in services
- Creating circular dependencies
- Not registering modules in `app.module.ts`
