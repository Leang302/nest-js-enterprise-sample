# NestJS Enterprise API

Enterprise-grade NestJS project structure for teams of 5–20 engineers.

## Features

- **Modular + feature-based** (vertical slices) with clear boundaries
- **REST API** with optional GraphQL support
- **Auth**: JWT + refresh tokens + optional OAuth2
- **Authorization**: RBAC (roles) + optional policies
- **Validation, exception handling, logging** via global pipes/filters/interceptors
- **Postgres + Prisma** with migrations
- **Config**: Zod validation, multi-env (local/dev/stage/prod)
- **Security**: Helmet, CORS, rate limiting, request size limits
- **API quality**: Versioning, OpenAPI/Swagger, pagination, DTOs
- **Background jobs**: BullMQ (Redis)
- **Testing**: Unit + integration + e2e

## Quick Start

### Prerequisites

- Node.js 20+
- PostgreSQL 16+
- Redis 7+

### Setup

```bash
# Install dependencies
npm install

# Copy config
cp .env.example .env.local
# Edit .env.local with your values

# Start dev services (Postgres + Redis)
docker compose -f docker/docker-compose.dev.yml up -d

# Run migrations
npm run prisma:migrate

# Seed roles
npm run prisma:seed

# Start dev server
npm run start:dev
```

### API

- **Base URL**: `http://localhost:3000/api/v1`
- **Swagger**: `http://localhost:3000/api/docs`

### Run Tests

```bash
npm run test
npm run test:e2e
```

### Docker (Production)

```bash
cd docker
docker compose up -d
```

## Project Structure

```
src/
├── common/          # Shared: filters, pipes, guards, decorators, interceptors
├── config/          # Environment validation (Zod)
├── database/        # Prisma client, transactions
├── auth/            # JWT, refresh, strategies
├── users/           # Users feature (vertical slice)
├── roles/           # RBAC roles & policies
├── health/          # Health checks
└── queues/          # BullMQ producers & processors
```

## Adding a New Feature

1. Add route in controller: `@Controller({ path: 'orders', version: '1' })`
2. Create DTOs in `src/orders/dto/`
3. Add Prisma model in `prisma/schema.prisma`, run `prisma migrate dev`
4. Create `orders.repository.ts`
5. Create `orders.service.ts`
6. Create `orders.module.ts` and register in `AppModule`
7. Add tests in `test/unit/` and `test/integration/`

## License

MIT
