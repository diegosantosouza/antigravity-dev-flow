---
name: Create New Module
description: Guide to creating a domain module with full CRUD operations, following Modular Monolith and Clean Architecture.
---

# Create New Module Skill

This skill provides a standard way to implement new domain modules. It relies on a **Modular Monolith** structure where each feature is a self-contained module in `src/modules/`.

## Reference Implementation

A complete, working reference implementation for a CRUD module is available in the `examples/full-crud` directory.
It demonstrates:
- **Entity**: `examples/full-crud/src/modules/resource/entities/resource.ts`
- **Schema**: `examples/full-crud/src/modules/resource/schemas/resource-schema.ts`
- **Repository**: `examples/full-crud/src/modules/resource/repositories/resource-repository-mongo.ts` (Extends `BaseRepository`)
- **DTOs**: `examples/full-crud/src/modules/resource/dto/`
- **Use Cases**: `examples/full-crud/src/modules/resource/usecases/`
- **Controllers**: `examples/full-crud/src/modules/resource/controllers/`
- **Factories**: `examples/full-crud/src/modules/resource/factories/`
- **Routing**: `examples/full-crud/src/modules/resource/index.ts`

## Step-by-Step Workflow

1.  **Define Domain**: Start by creating the **Entity** and **Schema** to define your data structure.
2.  **Data Access**: Create the **Repository** extending the project's `BaseRepository`.
3.  **Operations**: Implement the following standard operations: **Create**, **GetById**, **List** (with pagination), **Update**, and **Delete**.
    For *each* operation:
    *   **DTOs**: Define Input/Output interfaces and Zod Schemas for validation.
    *   **Usecase**: Implement usage logic.
    *   **Controller**: Create a Controller to handle HTTP requests.
    *   **Factory**: Create a Factory to instantiate the Controller with dependencies injected.
    *   **Tests**: Create unit tests for the Usecase and e2e tests for the Controller. Refer to the `write-tests` skill for guidance on testing flow control and error handling.
4.  **Wiring**:
    *   Create an `entrypoints` directory.
    *   Create a file named `<module>-http-entrypoint.ts` inside it.
    *   Define the router using `adaptRoute` from `@/shared/adapters`.
    *   Example: `router.post('/', adaptRoute(makeCreateController()));`
5.  **Expose**:
    *   Create `index.ts` in the module root.
    *   Export all subdirectories: `export * from './controllers';`, `export * from './entrypoints';`, etc.
    *   Register your new module router in the main application router (`src/router/index.ts`).

## Directory Structure

Ensure your module follows this structure:

```text
src/modules/<module-name>/
├── controllers/       # HTTP Controllers
├── usecases/          # Business Logic
├── repositories/      # Data Access
├── dto/               # Data Transfer Objects
├── entities/          # Domain Models
├── schemas/           # Mongoose Schemas
├── factories/         # Dependency Injection Factories
├── entrypoints/       # Router Configuration
└── index.ts           # Barrel file (exports *)
```
