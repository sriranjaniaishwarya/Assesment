# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenario1.spec.js >> Scenario 1 – Simple Form Demo >> Enter message and validate it appears in Your Message panel
- Location: tests/scenario1.spec.js:6:3

# Error details

```
Error: browserType.connect: WebSocket error: wss://cdp.lambdatest.com/playwright 500 Internal Server Error
{"status":500,"value":{"message":"LT01KTYGTRGEWYCY7F7K9BN65Z98-78786C67DD-7SF44-AP-SOUTH-1: failed to setup CDP grid: non-200 status code: 500"}}

Call log:
  - <ws connecting> wss://cdp.lambdatest.com/playwright
  - <ws unexpected response> wss://cdp.lambdatest.com/playwright 500 Internal Server Error
{"status":500,"value":{"message":"LT01KTYGTRGEWYCY7F7K9BN65Z98-78786C67DD-7SF44-AP-SOUTH-1: failed to setup CDP grid: non-200 status code: 500"}}
  - <ws error> wss://cdp.lambdatest.com/playwright error WebSocket was closed before the connection was established
  - <ws connect error> wss://cdp.lambdatest.com/playwright WebSocket was closed before the connection was established
  - <ws disconnected> wss://cdp.lambdatest.com/playwright code=1006 reason=

```