# Skill: playwright-test-writer

**Use when:** the user pastes, uploads, or references one or more manual test cases and wants Playwright TypeScript test script(s) generated from them.

**Do not use for:** debugging existing tests, writing Page Objects with no test case behind them, or non-Playwright frameworks.

---

## 0. Project conventions (always apply, even outside this workflow)

- **Stack:** Playwright Test (`@playwright/test`) + TypeScript. Page Object Model for all page interactions — no raw locators inside spec files.
- **Fixture-based POM (not manual instantiation):** page objects are injected as fixtures via a custom `test` exported from `fixtures/basefixture.ts` — e.g. `import { test } from '../../../fixtures/basefixture';` then `test('...', async ({ homePage, searchPage }) => { ... })`. **Never write `new HomePage(page)` in a spec** — if a page object isn't yet exposed as a fixture, add it to `basefixture.ts`, don't work around it.
- **Test data lives in JSON, never hardcoded:** `import searchData from '../../../testdata/searchData.json';` then reference by key (`searchData.lsnr`, `searchData.kdnr`). If a test needs a data point that doesn't exist yet, add a new key to the relevant JSON file instead of inlining a literal in the spec.
- **Folder layout (confirmed from repo):**
  - `src/tests/testcases/<PARENT-TICKET>/<TICKET-ID>.spec.ts` — test files, grouped in a subfolder per parent ticket/epic (e.g. `src/tests/testcases/UNEW-391/UNEW-429.spec.ts`)
  - `src/pages/<feature>.page.ts` — Page Object classes, lowercase filename with `.page.ts` suffix (e.g. `home.page.ts`, `search.page.ts`, `login.page.ts`, `base.page.ts`)
  - `src/fixtures/basefixture.ts` — extends Playwright's `test` with page-object fixtures
  - `src/testdata/*.json` — test data, one file per domain area
  - `src/tests/auth/` and `src/tests/e2e/` — other test groupings outside the ticket-based `testcases/` folder
  - **Before placing any new spec file, always ask the user two things — do not infer or guess:**
    1. Does this test belong in `testcases/<PARENT-TICKET>/`, `auth/`, or `e2e/`?
    2. If it's going under `testcases/`, which parent ticket folder (e.g. `UNEW-391`, `UNEW-392`, `UNEW-621`) does it belong under — there's no mapping doc, it's a manual call each time.
  - Confirms the relative import depth seen in examples: from `src/tests/testcases/<TICKET>/<file>.spec.ts`, `../../../` resolves to `src/`, so `../../../fixtures/basefixture` and `../../../testdata/searchData.json` are correct as written — don't add or remove `../` levels when generating new specs at this same depth.
- **Spec file naming:** `<TICKET-ID>.spec.ts`, placed inside a folder named after the parent ticket (e.g. a new case for epic UNEW-391 → `src/tests/testcases/UNEW-391/<TICKET-ID>.spec.ts`). If the user doesn't give a ticket ID, ask for one rather than inventing a feature-name-based filename — this project's convention is ticket-ID-based, not descriptive filenames.
- **Method naming on Page Objects** — follow the existing verb pattern exactly:
  - `clickX()` — clicks (`clickDropDown`, `clickCustomerDataView`, `clickVersicherungsfälle`, `clickAlleKunden`)
  - `enterInXSearchField()` — fills a search input (`enterInLSNRSearchField`, `enterInKDNRSearchField`)
  - `verifySearchResultsByX()` / `verifySearchResultByX()` — assertions live *inside* the page object method, not as raw `expect()` in the spec
  - `navigateToX()` — navigation (`navigateToDashboard`)
- **Locator priority inside Page Object classes (highest to lowest):**
  1. `getByRole(role, { name })`
  2. `getByLabel()`
  3. `getByPlaceholder()`
  4. `getByText()`
  5. `getByTestId()`
  6. CSS/XPath — last resort, must include `// TODO: ask dev for a stable selector`
- **Structure:** `test.describe('<Feature description>', () => { test.beforeEach(...) => navigation setup; test('should <action> and <expected outcome>', async ({ ...fixtures }) => { ... }) })`
- **Steps:** use `test.step()` per original test-case step, in order, with a descriptive label (often includes the interpolated test data, e.g. `` `Search using LSNR: ${searchData.lsnr}` ``).
- **Shared setup → `beforeEach`:** if multiple test cases for the same feature share navigation/setup steps, factor them into `test.beforeEach()`, named descriptively (e.g. `'Navigate to Versicherungsfälle tab'`).
- No `try/catch` swallowing assertion failures. No `page.waitForTimeout()`.
- Tag tests (`{ tag: '@smoke' }` etc.) only if the source test case specifies priority/type.
- If a step can't be mapped to a concrete action or assertion, insert `// TODO(needs clarification): <what's ambiguous>` rather than guessing.

---

## 1. Detect input format

Test cases arrive in whatever format the tester used. Detect which, then normalize — don't assume one format:

| Signal | Format |
|---|---|
| `Given / When / Then` keywords | Gherkin / BDD |
| Numbered "Steps" + "Expected Result" columns/rows | Structured (CSV/Excel/JSON export) |
| Freeform prose ("Login, then click X, then check Y appears") | Plain English |
| Mix of the above in one doc | Mixed — normalize each case independently |

## 2. Normalize to canonical form

Before writing any code, rewrite the test case into this internal shape (in your reasoning, not necessarily shown to the user):

```
TC-ID:            <from source, or ask the user for a ticket ID if none given — filenames in this project are ticket-ID-based (e.g. UNEW-429), not descriptive names, so don't invent one>
Title:
Preconditions:    [ ... ]
Steps:            [ {action, target, data?} ... ]
Expected Results: [ tied to a specific step, not just "test passes" ]
Test Data:        [ any explicit values — usernames, inputs, URLs ]
```

Rules while normalizing:
- Gherkin: `Given` → preconditions, `When` → steps, `Then` → expected results.
- Structured files: map columns directly; if "Expected Result" is empty for a step, don't invent one — flag it.
- Plain English: split on sentence/action boundaries. If a step is genuinely ambiguous (e.g. "verify the page looks right"), don't guess a specific assertion — flag it.
- If no TC-ID exists in the source, generate one and note that it was generated.
- **Before writing any file, ask the user where it goes** — see the two placement questions in Section 0 (`testcases/` vs `auth/` vs `e2e/`, and which parent ticket folder). Never guess this; there's no rule that determines it automatically.

## 3. Where functions/locators come from — check in this order

**Never invent a raw locator inside a `.spec.ts` file.** Everything goes through a page-object method. Source them in this order:

1. **`src/fixtures/basefixture.ts`** — check which page objects are already exposed as fixtures (e.g. `homePage`, `searchPage`). If the feature under test uses a page object not yet in this file, add it here rather than instantiating manually in the spec.
2. **The matching Page Object class** (e.g. `src/pages/search.page.ts`) — search for an existing method that already does what the step needs (e.g. `enterInLSNRSearchField`, `clickdialogSearchButton`, `verifySearchResultByLSNR`). Reuse it exactly, same name, same signature.
3. **If no matching method exists**, add one to the Page Object class, following the naming pattern in Section 0 (`clickX` / `enterInXSearchField` / `verifySearchResultsByX` / `navigateToX`), using the locator priority order below. Put the `expect()` assertion *inside* the page-object method for `verify*` methods, matching the existing style — not as a bare `expect()` in the spec.
4. **If the actual selector can't be derived** (not in an existing method, not inferable from the test case), write the best-guess locator using the priority order and mark it `// TODO(needs clarification): verify selector against app`.
5. **Test data** — check `testdata/*.json` for an existing key before hardcoding. Add a new key to the relevant file if the test case introduces new data.

**Locator priority when writing a new page-object method:**
1. `getByRole(role, { name })`
2. `getByLabel()`
3. `getByPlaceholder()`
4. `getByText()`
5. `getByTestId()`
6. CSS/XPath — last resort, `// TODO: ask dev for a stable selector`

## 4. Reference examples — match this style exactly

These are real examples from this project. New specs must follow this structure precisely: fixture-injected page objects, `beforeEach` for shared navigation, `test.step()` per action, data from JSON, assertions inside `verify*` page-object methods.

```typescript
// Customer Search using LSNR
import { test } from '../../../fixtures/basefixture';
import { expect } from '@playwright/test';
import searchData from '../../../testdata/searchData.json';

test.describe('Customer Search using LSNR', () => {

    test.beforeEach('Navigate to Versicherungsfälle tab', async ({ homePage, searchPage }) => {
        await test.step('Navigate to dashboard page', async () => {
            await homePage.navigateToDashboard();
        });

        await test.step('Open Customer Data view', async () => {
            await homePage.clickDropDown();
            await homePage.clickCustomerDataView();
        });

        await test.step('Open Versicherungsfälle tab', async () => {
            await searchPage.clickVersicherungsfälle();
        });
    });

    test('should search customer by LSNR and return matching results', async ({ searchPage }) => {

        await test.step(`Search using LSNR: ${searchData.lsnr}`, async () => {
            await searchPage.enterInLSNRSearchField(searchData.lsnr);
            await searchPage.clickdialogSearchButton();
        });

        await test.step('Verify search results match the searched LSNR', async () => {
            await searchPage.verifySearchResultByLSNR(searchData.lsnr);
        });
    });

});
```

```typescript
// Customer Search using KDNR
import { test } from '../../../fixtures/basefixture';
import { expect } from '@playwright/test';
import searchData from '../../../testdata/searchData.json';

test.describe('Customer Search Using KDNR', () => {

    test.beforeEach('Navigate to All Customer view', async ({ homePage, searchPage }) => {
        await test.step('Navigate to dashboard page', async () => {
            await homePage.navigateToDashboard();
        });

        await test.step('Open Customer Data view', async () => {
            await homePage.clickDropDown();
            await homePage.clickCustomerDataView();
        });

        await test.step('Open All Customer (Alle Kunden)', async () => {
            await searchPage.clickAlleKunden();
        });
    });

    test('should search customer by KDNR and return matching results', async ({ searchPage }) => {

        await test.step(`Search using KDNR: ${searchData.kdnr}`, async () => {
            await searchPage.enterInKDNRSearchField(searchData.kdnr);
            await searchPage.clickdialogSearchButton();
        });

        await test.step('Verify search results match the searched KDNR', async () => {
            await searchPage.verifySearchResultsByKDNR(searchData.kdnr);
        });
    });

});
```

## 5. Generate the spec

For each normalized test case, produce a file matching Section 4's structure exactly:
- `test.describe('<Feature description>', ...)` — plain description, no TC-ID needed in the describe block (this project doesn't use TC-IDs in titles — match that, don't add IDs the codebase doesn't use)
- `test.beforeEach()` for shared navigation/setup steps, named descriptively, when multiple cases in the same file share setup
- One `test('should <action> and <expected outcome>', async ({ ...fixtures }) => { ... })` per case
- One `test.step()` per normalized step, using template strings to interpolate test data into the step label where relevant
- Data pulled from `testdata/*.json`, never hardcoded
- Assertions inside `verify*` page-object calls, not bare `expect()` in the spec, unless the existing codebase shows bare `expect()` used elsewhere — match whatever the closest existing example does
- `// TODO(needs clarification)` for any ambiguity (missing selector, missing expected result, undefined data)

## 6. Self-review before returning output (updated for this project's conventions)

Check the generated file against this list; fix anything that fails before presenting it:

- [ ] No `waitForTimeout` or arbitrary sleeps
- [ ] No raw locators or manual `new PageObject(page)` inside the `.spec.ts` — page objects come from fixtures only
- [ ] Every step from the normalized test case is represented (nothing silently dropped)
- [ ] Test data pulled from `testdata/*.json`, nothing hardcoded
- [ ] Method names on page objects follow the `clickX` / `enterInXSearchField` / `verifySearchResultsByX` / `navigateToX` pattern
- [ ] `test.beforeEach` used for shared setup if this file has multiple related test cases
- [ ] Any assumption made is visible as a `TODO` comment, not hidden

## 7. Summarize for the human

After generating, give a 2-4 line summary: which TC-IDs were converted, which Page Object(s) were created/extended, and any `TODO(needs clarification)` items so the tester knows what to check before running the suite.
