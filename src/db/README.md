# Database

This folder contains database configuration and connection setup.

## Structure

- Database configuration
- Connection management
- Repository patterns
- Database modules

## Example

```typescript
// database.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [__dirname + '/../**/*.entity{.ts,.js}'],
      synchronize: false,
    }),
  ],
})
export class DatabaseModule {}
```

## Rules

- Use environment variables for database credentials
- Never commit credentials to version control
- Use connection pooling
- Handle connection errors gracefully
