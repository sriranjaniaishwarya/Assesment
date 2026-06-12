import { spawnSync } from 'child_process';
import dotenv from 'dotenv';

dotenv.config();

const LT_USERNAME = process.env.LT_USERNAME || '';
const LT_ACCESS_KEY = process.env.LT_ACCESS_KEY || '';
const FORCE_LT = (process.env.USE_LT || '').toLowerCase() === 'true';

function looksLikePlaceholder(value) {
  if (!value) return true;
  const normalized = value.trim().toLowerCase();
  return normalized === 'your_lambdatest_username' || normalized === 'your_lambdatest_access_key' || normalized.startsWith('your');
}

const credsPresent = !looksLikePlaceholder(LT_USERNAME) && !looksLikePlaceholder(LT_ACCESS_KEY);
const cmd = 'npx';
let args = ['playwright', 'test'];

if (FORCE_LT && credsPresent) {
  console.log('Running tests on LambdaTest cloud via playwright.config.js');
  args.push('--config=playwright.config.js');
} else {
  if (FORCE_LT) {
    console.warn('USE_LT=true was set but LambdaTest credentials are missing or invalid. Falling back to local execution.');
  } else {
    console.log('Running local tests by default. Set USE_LT=true with valid LambdaTest credentials to run on cloud.');
  }
  args.push('--config=playwright.local.config.js');
}

let result;
if (FORCE_LT && credsPresent) {
  const maxRetries = Number(process.env.LT_RETRIES || 2);
  const retryDelay = Number(process.env.LT_RETRY_DELAY || 5000);
  let attempt = 0;
  while (attempt <= maxRetries) {
    attempt += 1;
    console.log(`\nLambdaTest cloud attempt ${attempt}/${maxRetries + 1}`);
    result = spawnSync(cmd, args, { stdio: 'inherit' });
    if ((result.status ?? 1) === 0) break;
    if (attempt > maxRetries) break;
    console.warn(`LambdaTest run failed on attempt ${attempt}. Retrying in ${retryDelay}ms...`);
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, retryDelay);
  }
  if ((result.status ?? 1) !== 0) {
    console.error('LambdaTest cloud execution failed after retries. Falling back to local tests.');
    args = ['playwright', 'test', '--config=playwright.local.config.js'];
    result = spawnSync(cmd, args, { stdio: 'inherit' });
  }
} else {
  result = spawnSync(cmd, args, { stdio: 'inherit' });
}

process.exit(result.status ?? 1);
