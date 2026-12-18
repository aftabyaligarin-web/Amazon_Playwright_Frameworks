import fs from 'fs';
import path from 'path';
import { TestLogger } from './utils/logger';

const RESULTS_DIR = path.resolve(process.env.ALLURE_RESULTS_DIR || path.resolve(process.cwd(), 'allure-results'));

async function main(): Promise<void> {
  TestLogger.info('Global setup started');

  if (!fs.existsSync(RESULTS_DIR)) {
    fs.mkdirSync(RESULTS_DIR, { recursive: true });
  }

  TestLogger.info('Global setup completed');
}

export default main;
