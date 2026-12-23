# Playwright Methods and `await`

This is a practical reference for common Playwright Test APIs and where `await` is needed. It is not an exhaustive list of every Playwright method.

## A basic test

```js
import { test, expect } from '@playwright/test';

test('has a Google title', async ({ page }) => {
  await page.goto('https://www.google.com');
  await expect(page).toHaveTitle(/Google/);
});
```

- `test(...)` registers a test. It is not something you normally `await`.
- `async ({ page }) => { ... }` is the asynchronous test callback. Playwright provides `page` as a fixture.
- `page.goto(...)` returns a Promise, so `await` it before interacting with the page.
- `expect(...).toHaveTitle(...)` is an asynchronous, retrying assertion, so `await` it.
- The URL needs `https://`; `https:www.google.com` is missing the `//`.

## What `async` and `await` mean

- An `async` function always returns a Promise.
- `await` waits for a Promise or other thenable to settle and gives you its fulfilled value. If it rejects, `await` throws the rejection.
- `await` pauses the current async function, not the whole JavaScript runtime.
- In Playwright, awaiting an action or assertion makes the test wait for that operation to finish before proceeding.

```js
const response = await page.goto('https://example.com');
console.log(response?.status());
```

`page.goto()` resolves to a response in normal navigation cases, but may return `null` for navigations such as same-document URL changes.

## Common methods

| Purpose | Example | Await? |
|---|---|---|
| Navigate | `await page.goto('https://example.com')` | Yes |
| Reload | `await page.reload()` | Yes |
| Go back | `await page.goBack()` | Yes |
| Find by accessible role | `page.getByRole('button', { name: 'Save' })` | No; this creates a Locator |
| Find by label | `page.getByLabel('Email')` | No; this creates a Locator |
| Find by text | `page.getByText('Continue')` | No; this creates a Locator |
| Click a Locator | `await page.getByRole('button', { name: 'Save' }).click()` | Yes |
| Fill a field | `await page.getByLabel('Email').fill('a@example.com')` | Yes |
| Press a key | `await page.getByLabel('Search').press('Enter')` | Yes |
| Check a checkbox | `await page.getByLabel('Accept terms').check()` | Yes |
| Read the title | `await page.title()` | Yes |
| Read the current URL | `page.url()` | No; returns a string |
| Count matching elements | `await page.getByRole('listitem').count()` | Yes |

Locators such as `getByRole()` and `getByLabel()` are created synchronously. Actions on those locators, such as `click()` and `fill()`, are asynchronous.

## Assertions

Playwright's web-first assertions retry until they pass or time out. Await them:

```js
await expect(page).toHaveURL(/example\.com/);
await expect(page).toHaveTitle('Example Domain');
await expect(page.getByRole('heading', { name: 'Example Domain' })).toBeVisible();
await expect(page.getByRole('button', { name: 'Save' })).toBeEnabled();
await expect(page.getByLabel('Email')).toHaveValue('a@example.com');
```

Prefer these assertions over checking a one-time snapshot when you need to verify that the UI eventually reaches a state.

## Example: navigate, interact, and verify

```js
test('submits a search', async ({ page }) => {
  await page.goto('https://example.com');

  const search = page.getByRole('textbox', { name: 'Search' });
  await search.fill('Playwright');
  await search.press('Enter');

  await expect(page).toHaveURL(/search/);
});
```

## Common mistakes

### Forgetting `await`

```js
page.goto('https://example.com'); // The test does not wait for navigation here.
```

Use:

```js
await page.goto('https://example.com');
```

### Awaiting a Locator unnecessarily

```js
const button = await page.getByRole('button', { name: 'Save' });
```

`getByRole()` returns a Locator immediately. Await the action instead:

```js
const button = page.getByRole('button', { name: 'Save' });
await button.click();
```

### Using fixed delays

Avoid `page.waitForTimeout(...)` as a general synchronization strategy. Prefer waiting for the actual outcome:

```js
await expect(page.getByText('Saved')).toBeVisible();
```

## Notes about `isVisible()`

`await locator.isVisible()` returns a boolean immediately when it checks the current state; it does not retry until the element becomes visible. For a test assertion that should wait, prefer:

```js
await expect(locator).toBeVisible();
```
