# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Podii Motors POS: customers, three-wheeler repair jobs, spare parts sales, cash billing and profit reports for one shop computer that must work offline.

This repository is the React frontend. Related folders sit beside it:

- `../podii-motors`: Spring Boot backend, a separate Git repository
- `../docs/spec.md`: what the system does; the authority on business rules
- `../docs/architecture.md`: how it is built; the authority on structure, security and naming

Read the relevant section of both documents before implementing a feature. Spec section 14 lists assumptions the owner has not confirmed. Partial returns would change the database tables. Confirmed: workers are paid monthly, not per job, and there is no VAT.

**Current state:** all phases in spec section 12 are built. See `README.md` in each repository for setup and installation.

## Shared rules (keep identical in both repositories)

### Git

- Start each feature from an up-to-date `development` branch, on a branch named `feat/feature_name`, such as `feat/customer_management`. Never develop directly on `main` or `development`.
- If a feature changes both repositories, use the same branch name in each.
- Make small commits that each contain one logical, working change. Do not put a whole feature in one commit or mix unrelated changes.
- Write commit messages as `type: short description`, using `feat`, `fix`, `refactor`, `test`, `docs`, `style` or `chore`. Example: `feat: add customer search by phone`.
- Do not rewrite history that has been pushed.

### Currency

- Show every amount as `Rs.` with a space, thousands separators and 2 decimals: `Rs. 1,250.00`. Do not use `LKR`, `₨` or `$`.
- APIs and the database hold plain numbers. Add `Rs.` only when displaying or printing.

## UI and UX

Use modern UI and UX techniques, with a look based on the logo at `../docs/referances/IMG_2740.PNG` (the folder name is spelled this way). View the logo before designing a new page.

- **Brand:** black, bright yellow and amber-orange, with white and silver. Set these as theme colours in one place; do not repeat colour values in pages.
- **Logo elements:** the gear, crossed wrench and screwdriver, speed stripes and three-wheeler can be used where they help, such as Login, the menu header and empty states. Keep working screens clean.
- **Contrast:** use dark text on yellow. Never use yellow text on white. Keep separate colours for success, warning and error, always with a label or icon.
- **Logo file:** it has a solid black background, so place it on black or make a transparent copy. It is about 1.4 MB, so use a smaller copy in the app.
- **Fast counter work:** clear main action, large buttons, keyboard and barcode scanner use, and focus on the search box in New Sale.
- **Feedback:** show loading, empty, error and success states, and ask for confirmation before voiding or cancelling.
- **Consistency:** build with shadcn UI and Tailwind, and reuse shared components. Design for 1366 x 768 and larger.
- **Bills:** print in black on white. The 80mm receipt has no logo.

## Commands

Frontend, from this folder:

- `npm run dev`: development server on `http://localhost:5173`
- `npm run build`: production build into `dist/`
- `npm run lint`: ESLint; for one file, `npx eslint src/App.jsx`
- `npm test`: all Vitest tests; for one file, `npx vitest run src/lib/bill.test.js`

Backend, from `../podii-motors` (Java 17; use `./mvnw` in Git Bash):

- `.\mvnw.cmd spring-boot:run`: run on `http://localhost:8080`
- `.\mvnw.cmd package`: build the WAR
- `.\mvnw.cmd test`: all tests
- `.\mvnw.cmd test "-Dtest=PodiiMotorsApplicationTests#contextLoads"`: one test

The backend and its tests need MySQL and a filled-in `config/application.properties` (see its README).

## Target architecture

JavaScript, not TypeScript. In development, Vite and Spring Boot run on separate ports with CORS. In the shop, Spring Boot serves the built React files from one address.

**Frontend:** `pages/` holds screens and `components/` holds reusable parts (`ui/` for shadcn UI). Components never import from pages, and page areas never import from each other. Only `api/` uses Axios. Forms use React Hook Form with Zod.

**Backend:** Controller -> Service interface -> `service/impl` -> Repository -> Entity, in package `lk.podiimotors`. Services accept and return DTOs; entities never reach controllers.

Rules that span several parts of the system:

- **Cost is hidden from Cashiers in the API**, through separate response DTOs without cost or profit fields. Hiding it in the UI is not enough.
- **Only `StockService` changes stock quantity or average cost.** Sales, jobs, purchases, voids and adjustments all go through it, with part rows locked in ID order.
- **Bills are snapshots.** They copy names, prices and costs, and are voided rather than edited or deleted. Profit uses the average cost at the time a part left stock.
- **Parts leave stock when added to a job**, not when the job is billed. Voiding a repair bill leaves them on the job; voiding a counter sale returns them to stock.
- **Discounts apply only to spare part lines**, never to services or the whole bill, and Cashiers have a maximum percentage.
- **The backend recalculates all totals.** Frontend totals are previews.
- **JWT:** the access token stays in memory and the rotating refresh token in an HttpOnly cookie. Never put tokens in local storage.
- **Flyway owns the schema;** Hibernate only validates it. Use `BigDecimal` and `DECIMAL` for money and quantities.
- **Offline:** bundle fonts, icons and scripts; do not load them from a CDN.
