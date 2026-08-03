# Project Constitution: Software Development

## 1. Architectural Principles
* **Separation of Concerns:** Business logic must never be placed inside UI components. Services must communicate only through defined interfaces.
* **Database Access:** All data must be accessed strictly through a repository or ORM layer. No raw SQL queries are allowed in controllers.
* **CLI-First Approach:** Every core application feature must be executable via a CLI command before building the web interface.

## 2. Technology & Dependency Constraints
* **Languages:** TypeScript must be used for all backend and frontend services. 
* **Frameworks:** Frontend must use Next.js. Backend must use Drizzle ORM.
* **Hosting:** All deployments must target Microsoft Azure. No exceptions.
* **Dependencies:** External libraries require team review. Minimize bloat and prioritize lightweight packages.

## 3. Testing & Quality Standards
* **Coverage:** Every pull request requires a minimum of $90\%$ unit test coverage.
* **No Mocking on Integration Tests:** Do not mock databases in integration tests; use actual database fixtures.
* **Fail Fast:** The system must not have silent defaults. It must crash and log clear errors when invalid states occur.

## 4. Accessibility & Security
* **Accessibility:** All user-facing components must pass WCAG 2.1 AA compliance.
* **Data Security:** User passwords must be hashed using `bcrypt` with a minimum cost factor of $12$. Secrets must never be committed to version control.