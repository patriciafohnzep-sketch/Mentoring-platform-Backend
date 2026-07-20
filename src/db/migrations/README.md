# Database Migrations

This folder contains database migration files for schema changes.

## Structure

- Timestamped migration files
- Up and down functions for applying/reverting changes
- Version controlled schema changes

## Example

```typescript
// 20240101-create-user-table.ts
import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateUserTable1704067200000 implements MigrationInterface {
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        name VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE users');
  }
}
```

## Rules

- Never modify existing migrations
- Always test migrations before deploying
- Include both up and down methods
- Use meaningful migration names
