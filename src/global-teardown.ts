import { TestLogger } from './utils/logger';

async function main(): Promise<void> {
  TestLogger.info('Global teardown started');
  TestLogger.info('Global teardown completed');
}

export default main;
