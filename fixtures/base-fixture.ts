import { test as base, expect } from '@playwright/test';
import { ConfigReader } from '../config/ConfigReader';

export const test = base;

test.beforeEach(async ({ page }) => {
    await page.goto(ConfigReader.baseUrl);
});

export { expect };
