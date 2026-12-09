# Demo Registration Form

Small static web form for **manual QA** and **AutoCase / Selenium / Playwright** practice.

## Features

- Registration form with validation
- Success page after submit
- Stable locators: `id` + `data-testid`
- Clear / Register actions

## Run locally

```bash
# Option A — no install
open index.html

# Option B — local static server
npx --yes serve .
# then open http://localhost:3000
```

## Suggested AutoCase test ideas

| Case | Steps |
|------|--------|
| Happy path | Fill all fields → Register → see success |
| Missing required | Submit empty → field errors |
| Invalid email | `ada@` → email error |
| Invalid phone | `123` → must be 10 digits |
| Terms unchecked | Fill rest, leave terms off → terms error |
| Clear button | Fill fields → Clear → empty form |

## Useful locators

- Form: `#registration-form` / `[data-testid="registration-form"]`
- Submit: `#submitBtn` / `[data-testid="submit-btn"]`
- Clear: `#clearBtn` / `[data-testid="clear-btn"]`
- Success: `[data-testid="success-title"]`

## Stack

HTML + CSS + vanilla JavaScript (no build step).

## Automation repo

Companion tests: https://github.com/jay-gow/demo-registration-form-automation
