# Test Automation Patterns

These are the project-wide patterns for Playwright test automation. Follow them
when creating or refactoring tests, page objects, or fixtures.

## Page Object Model

- New and refactored Playwright tests must use Page Objects for page interactions
  instead of long chains of raw `page` calls.
- Keep locators, UI actions, and page-specific assertions in the relevant Page
  Object. Tests should describe the scenario by calling its methods.
- If a test needs an interaction or assertion that is not available on a Page
  Object, add a focused method to that object rather than reaching into
  `page` from the test.
- Pass Page Object fixtures into helper functions when needed; do not construct
  Page Objects in tests or helpers.
- Keep reusable widgets with their own locators and workflows in
  `pages/components/`. `BasePage` should compose those components and keep only
  behavior shared across pages.

## Page Object fixtures

- Provide a typed Playwright fixture for every concrete Page Object used by
  tests. Extend the shared test object in `fixtures/fixture.ts` with
  `test.extend<MyFixtures>()`.
- Create each Page Object from Playwright's built-in `page` fixture inside its
  fixture, then provide it to the test with `await use(pageObject)`. This keeps
  Page Objects test-scoped, lazy, reusable, and type-safe.
- Compose fixtures through dependencies when setup requires another Page
  Object. For example, the authenticated dashboard fixture can depend on the
  login fixture, perform login, and then provide a Dashboard Page Object.
- Tests and hooks must import `test` from `fixtures/fixture.ts` and request the
  Page Object fixtures they use in their fixture arguments. Do not import
  `test` directly from `@playwright/test` for project tests that use Page
  Objects.
- Keep setup and teardown in the fixture that owns that setup; always call
  `use` so Playwright can manage the fixture lifecycle.

Follow the [Playwright fixtures documentation](https://playwright.dev/docs/test-fixtures)
and [Page Object Model guidance](https://playwright.dev/docs/pom).
