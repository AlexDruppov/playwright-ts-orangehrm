# CI Pipelines

## Playwright tests

The GitHub Actions workflow in `.github/workflows/playwright.yml` runs the
Playwright test suite on every `push` and `pull_request`, regardless of branch.

- Install dependencies with `npm ci` and run the complete suite in `tests/`
  with `npm test`.
- Cache the npm package cache and Playwright browser binaries so subsequent
  runs avoid downloading dependencies and browsers again.
- Print test progress with Playwright's `list` reporter and generate an HTML
  report.
- Upload `playwright-report/` and `test-results/` as workflow artifacts so
  failures can be reviewed after the run. Videos and screenshots are not
  required for the baseline pipeline.
