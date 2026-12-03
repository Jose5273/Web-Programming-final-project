# Academic Portal Architecture

Academic Portal is the seventh-semester Web Programming project at Universidad Central del Ecuador. It provides a foundation for presenting student information, course grades, and attendance in one application.

## Prototype Foundation scope

WP-85 provides the Next.js foundation and application shell. WP-84 defines shared TypeScript contracts, reserves space for shared utilities, and documents project setup and planned configuration. Form behavior, data access, and the UI showcase are owned by their respective work items.

## Current architecture

The App Router root layout applies Tailwind CSS and loads Geist fonts through `next/font/google`. The Emotion registry collects server-rendered styles. The client providers supply TanStack Query and Chakra UI context, with Chakra preflight disabled so Tailwind controls the CSS reset. The application shell renders the header, sidebar, page content, and footer.

```mermaid
flowchart TD
    Layout["App Router root layout"] --> Emotion["Emotion registry"]
    Emotion --> Providers["TanStack Query and Chakra UI providers"]
    Providers --> Shell["Application shell"]
    Shell --> Pages["Home, dashboard, grades, attendance, and login pages"]
```

The home page displays a welcome message. Dashboard, grades, attendance, and login are placeholder screens. The sidebar links to `/showcase`, whose page is pending. The `@/` alias resolves to `src/`.

## Directory responsibilities

| Path or area | Responsibility | Owner |
| --- | --- | --- |
| `src/app/`, `src/components/layout/` | App Router foundation, shared layout, and shell | Jostin Lemache |
| `src/types/` | Shared compile-time domain contracts | Darwin Toapanta |
| `src/lib/` | Reserved for shared utilities. Contains only `.gitkeep`. | Darwin Toapanta |
| `src/docs/`, root setup documentation and template | Architecture and contributor setup | Darwin Toapanta |
| React Hook Form components | Prototype form fields, input handling, and validation | Jose Cuadro |
| Formik, Zustand, and UI library showcase | Formik forms, client state, and component demonstrations | Jordan Sanchez Velarde |
| API routes and TanStack Query integration | Route handlers and client data fetching | Dennis Bermeo |

## Domain contracts and decisions

The base repository has no authoritative domain schema. The provisional interfaces in [`src/types/index.ts`](../types/index.ts) use camelCase properties and opaque string identifiers. Consumers can import these contracts with `import type` from `@/types`.

| Entity | Fields | Provisional assumptions and relationships |
| --- | --- | --- |
| `User` | `id`, `name`, `email`, `role` | `role` is a string until the team defines the supported roles. |
| `Grade` | `id`, `studentId`, `courseId`, `value` | `studentId` references a student `User.id` and `courseId` references `Course.id`. The numeric value supports decimals and represents a grade from 0 to 10 inclusive. |
| `Attendance` | `id`, `studentId`, `courseId`, `date`, `status` | References a student and course in the same way as `Grade`. A course and calendar date identify the context of the entry. The date uses `YYYY-MM-DD`. The two statuses, `present` and `absent`, map to the status toggle. |
| `Course` | `id`, `name` | A named course can be referenced by multiple grade and attendance records. |

These interfaces apply at compile time. Forms and API handlers must validate values at runtime, including finite grades within the scale, valid calendar dates, and valid references when data is available. Authorization rules and persistence constraints belong to their corresponding implementations.

## Environment configuration

The blank template at [`.env.example`](../../.env.example) documents planned settings. Keep local values in a root-level `.env.local` when an integration requires them. The current prototype runs with all three settings empty.

| Variable | Intended purpose | Visibility |
| --- | --- | --- |
| `DATABASE_URL` | Database connection URL for future persistence | Server only |
| `NEXTAUTH_SECRET` | Secret for future authentication | Server only |
| `NEXT_PUBLIC_API_URL` | API base URL for future browser requests | Public. Next.js can inline references into the browser bundle at build time. |

The existing `.env*` Git ignore rule covers the template and local environment files. Keep credentials out of the template and public variables.

## Integration considerations

| Work item | Integration |
| --- | --- |
| WP-82 | Map React Hook Form input into the domain contracts after validation. Convert numeric input to a number and map the attendance toggle to `present` or `absent` before constructing the record. |
| WP-83 | Keep Formik field state and Zustand UI state scoped to their features. Use the domain interfaces for academic records exchanged with other modules. The showcase can use the libraries declared in the package manifest. |
| WP-86 | Align API payloads with the shared contracts where appropriate, validate incoming data in route handlers, and reuse the existing TanStack Query provider for client requests. Agree on endpoint paths, payloads, and errors before wiring forms to handlers. |

## Current and planned capabilities

| Current | Planned |
| --- | --- |
| App Router shell and placeholder pages, Tailwind styles, and Emotion, Chakra UI, and TanStack Query context | Form interactions, Zustand state, UI library showcase, API route handlers, and query integration |
| Shared compile-time contracts and an environment template | Authentication, database persistence, rendering demonstrations, communication protocols, and OWASP controls |

## Git workflow and Jira discrepancy

Use the existing `WP-<number>-...` branch for the assigned work item. Coordinate changes across ownership boundaries, review the diff against the work item, then run lint, TypeScript, build, and a local smoke check before handing off for publication and review.

The approved team ownership specification takes precedence over the folder instructions in WP-84. Shared contracts live in `src/types/`, the shared library directory is `src/lib/`, and architecture documentation lives in `src/docs/`. The Jira folder instructions list `src/services/` and root-level `docs/`. Those paths are outside the approved WP-84 scope.
