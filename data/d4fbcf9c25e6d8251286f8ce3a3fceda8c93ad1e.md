# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth/login.spec.ts >> Authentication Flow >> Should successfully log in with valid credentials
- Location: src/tests/auth/login.spec.ts:14:7

# Error details

```
Error: page.goto: net::ERR_NAME_NOT_RESOLVED at https://fait.example.com/
Call log:
  - navigating to "https://fait.example.com/", waiting until "domcontentloaded"

```

# Test source

```ts
  1  | // src/pages/base.page.ts
  2  | import { Page, Locator } from '@playwright/test';
  3  | 
  4  | export class BasePage {
  5  |   readonly page: Page;
  6  | 
  7  |   constructor(page: Page) {
  8  |     page.setDefaultTimeout(50000); // 50 seconds default timeout
  9  |     this.page = page;
  10 |   }
  11 | 
  12 |   async navigateTo(url: string) {
> 13 |     await this.page.goto(url, { waitUntil: 'domcontentloaded' });
     |                     ^ Error: page.goto: net::ERR_NAME_NOT_RESOLVED at https://fait.example.com/
  14 |   }
  15 | 
  16 |   async click(locator: Locator) {
  17 |     await locator.waitFor({ state: 'visible' });
  18 |     //await this.page.waitForTimeout(30000); // Add a short delay to ensure the element is fully interactable
  19 |     await locator.click();
  20 |   }
  21 | 
  22 |   async sendKeys(locator: Locator, text: string) {
  23 |     await locator.waitFor({ state: 'visible' });
  24 |     await locator.fill(text);
  25 |   }
  26 | }
```