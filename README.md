# Playwright 101 Assignment — TestMu AI Selenium Playground

## Project Structure

```
playwright-testmu/
├── tests/
│   ├── scenario1.spec.js   # Simple Form Demo
│   ├── scenario2.spec.js   # Drag & Drop Sliders
│   └── scenario3.spec.js   # Input Form Submit
├── playwright.config.js         # LambdaTest parallel config
├── playwright.local.config.js   # Local run config
├── .env.example                 # Credentials template
└── package.json
```

## Setup

```bash
npm install
npx playwright install
```

## Run Locally (Chromium + Firefox)

```bash
npm run test:local
# or headed (visible browser):
npm run test:headed
```

## Run on LambdaTest (Parallel – Windows Chrome + macOS Firefox)

1. Copy `.env.example` → `.env`
2. Fill in your LambdaTest `LT_USERNAME` and `LT_ACCESS_KEY`
3. Run:

```bash
USE_LT=true npm run test:cloud
```

> Note: cloud execution consumes LambdaTest desktop automation minutes and requires valid credentials.

## View HTML Report

```bash
npm run report
```

## Locator Strategy Used

| Locator Type      | Used In                              |
|-------------------|--------------------------------------|
| `getByRole`       | All 3 scenarios (links, buttons)     |
| `getByPlaceholder`| Scenario 1 – Enter Message input     |
| `getByLabel`      | Scenario 3 – Email field             |
| `locator('#id')`  | Scenario 3 – Name, Phone, City, etc. |
| `locator(xpath)`  | Scenario 2 – Range input inside div  |
| `getByText`       | Scenario 3 – Error & success messages|
| `selectOption`    | Scenario 3 – Country dropdown        |

## LambdaTest Capabilities Enabled

- ✅ Network logs (`network: true`)
- ✅ Video recording (`video: true`)
- ✅ Screenshots (`screenshot: true`)
- ✅ Console logs (`console: true`)
