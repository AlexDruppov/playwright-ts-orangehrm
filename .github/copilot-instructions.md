# Engineering Rules

- Follow the project-wide [test automation patterns](../testAutomationPatterns.md)
  for Playwright tests, Page Objects, and fixtures.
- New and refactored Playwright tests must use Page Object fixtures instead of
  long raw `page` call chains or manually constructed Page Objects.
