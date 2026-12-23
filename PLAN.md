# SmartDocs build plan

This plan uses the structure and staged approach in `Invoice-Parser/PLAN.md` as the template. SmartDocs will be built in small, runnable phases. Each phase gets its own real commit and is pushed after its work is complete and reviewed. Commit history will record the work as it happens; commit dates and contents will not be fabricated.

## Starting point

- `smartdocs/` currently contains a README copied from the Invoice-Parser project. It still describes invoices, the Invoice-Parser stack, and Invoice-Parser setup. Rewrite it for SmartDocs in the presentation phase, after the actual product behavior is settled.
- No Git repository was detected inside `smartdocs/`. Before the first commit, confirm the intended remote and initialize or connect the SmartDocs repository without changing the Invoice-Parser repository.
- The product name and project layout can follow Invoice-Parser. Product-specific document types, fields, rules, and examples must match the SmartDocs brief rather than being guessed from invoice behavior.

## Target layout

Keep the same overall shape as Invoice-Parser:

```text
apps/web/                 React and Vite frontend
apps/api/                 Express API and processing services
packages/shared/          Shared Zod schemas and inferred types
fixtures/                 Synthetic sample documents and expected JSON
scripts/eval-extraction.ts
docs/adr/                 Architecture decision records
docs/screenshots/         Real screenshots and captions
.github/workflows/ci.yml
docker-compose.yml
README.md
PLAN.md
```

Use npm workspaces, TypeScript, ESLint, Prettier, Vitest, and Docker Compose as in Invoice-Parser, unless an early SmartDocs requirement calls for a change. Keep secrets in local `.env` files and commit only `.env.example`.

## Phases and push checkpoints

Each phase is a focused commit (or a small set of commits if it is too large to review as one change). Finish and review the phase before pushing it. The commit message examples below are suggestions, not pre-created history.

### Phase 1 — Foundations

- Set up the workspace layout, root scripts, strict TypeScript, linting, formatting, and environment parsing.
- Add the shared Zod contract for a SmartDocs document, source file, extraction result, validation issue, and processing status. Confirm the fields against the SmartDocs requirements before implementation.
- Create an API app and web app that start locally, plus health-check plumbing and a basic landing screen.
- Move no Invoice-Parser source blindly; keep the SmartDocs naming and contract consistent.

**Ready to push when:** install, lint, typecheck, tests, and local startup work for the foundation.

Suggested commit: `chore: establish SmartDocs workspace foundations`

### Phase 2 — Document ingestion and extraction

- Add upload handling and safe file validation for the formats SmartDocs actually supports.
- Define a provider interface and implement deterministic providers first where useful, then the configured AI provider.
- Validate model output against the shared schema; keep raw output and confidence only where useful and appropriately protected.
- Add synthetic fixtures and tests for successful parsing, malformed input, and extraction failures.

**Ready to push when:** supported sample documents can be ingested and produce schema-valid results, with automated coverage for the main paths.

Suggested commit: `feat: add SmartDocs document extraction`

### Phase 3 — Normalization and validation

- Normalize provider output into one canonical SmartDocs document shape.
- Implement independent validation rules for the fields and policies in the SmartDocs brief.
- Return stable issue codes and clear messages; test each rule separately.
- Keep uncertain or missing model values visible for human review rather than inventing values.

**Ready to push when:** fixture cases produce expected normalized data and validation issues.

Suggested commit: `feat: validate extracted SmartDocs documents`

### Phase 4 — Processing pipeline and persistence

- Persist uploaded documents and their processing states.
- Move longer extraction work into a queue, using an in-memory adapter for local development and Redis-backed processing when configured.
- Add polling, safe retry/reprocess behavior, and storage interfaces for local files and object storage.
- Cover queue behavior and failure recovery with automated tests.

**Ready to push when:** upload, processing, failure, and reprocessing can be followed end to end locally.

Suggested commit: `feat: add asynchronous document processing`

### Phase 5 — API hardening

- Version the API, validate route inputs, and centralize error responses.
- Add request IDs, structured logs, rate limits, security headers, and an explicit CORS allow-list.
- Make health checks report required dependencies and document the API contract.
- Add API tests for valid requests, invalid input, and dependency failures.

**Ready to push when:** the API has documented contracts and tests cover its key success and error paths.

Suggested commit: `feat: harden the SmartDocs API`

### Phase 6 — Authentication, access control, and audit

- Add registration, login, logout, and current-user endpoints if the SmartDocs requirements call for accounts.
- Scope documents to the correct user or organization on every read and write.
- Record important document actions in an audit trail without logging secrets or unnecessary source contents.
- Test access isolation and authentication failures.

**Ready to push when:** protected data cannot be read or changed across accounts and audited actions are verified.

Suggested commit: `feat: add account-scoped SmartDocs access`

### Phase 7 — Review experience

- Build the document list and a review screen with source preview and editable extracted fields.
- Show validation issues and extraction uncertainty beside the relevant fields.
- Add the supported review actions, search/filtering, and export only if required by the SmartDocs scope.
- Check keyboard use, responsive layout, and accessible labels and focus behavior.

**Ready to push when:** a user can take a sample document through extraction, correction, and final review in the UI.

Suggested commit: `feat: add the SmartDocs review experience`

### Phase 8 — Quality and delivery

- Complete unit, API, and deterministic fixture evaluation coverage.
- Add CI for install, lint, typecheck, tests, build, and fixture evaluation.
- Add Dockerfiles and Compose services for the actual app and its dependencies.
- Document deployment settings and required environment variables without secrets.

**Ready to push when:** CI is green and a clean local Compose start is documented and verified.

Suggested commit: `build: add SmartDocs CI and deployment setup`

### Phase 9 — Presentation and documentation

- Replace the copied README with an accurate SmartDocs overview, architecture, setup, verification results, limits, and next steps.
- Add short ADRs for the decisions actually made and screenshot captions for real UI captures.
- Check that names, package metadata, links, commands, and examples all refer to SmartDocs.

**Ready to push when:** a new reviewer can understand, run, and verify the project from its own documentation.

Suggested commit: `docs: document SmartDocs for reviewers`

## Completion criteria

- The SmartDocs repository has a clear, chronological history of completed work, with each phase pushed after review.
- The app starts using the documented local or Compose workflow.
- CI passes lint, typecheck, tests, build, and deterministic fixture evaluation.
- README claims match implemented and verified behavior; unverified capabilities are labeled as future work.
- Fixtures are synthetic, and no credentials or real customer documents are committed.

## Working rule for every phase

1. Agree on the phase scope and acceptance checks.
2. Implement only that phase and keep the project runnable.
3. Run the checks relevant to the change and record any manual verification honestly.
4. Review the diff and commit the completed work with a descriptive message.
5. Push that commit, then move to the next phase.
