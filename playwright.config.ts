import { defineConfig } from '@playwright/test';
import 'dotenv/config';

export default defineConfig({
    testDir: './tests',
    outputDir: './test-results/miq',
    forbidOnly: !!process.env.CI,
    workers: 1,
    reporter: [['list'], ['html', { open: 'never' }]],
    expect: { timeout: 10_000 },
    use: {
        actionTimeout: 10_000,
        screenshot: 'on',
        trace: 'retain-on-failure',
    },
    projects: [
        {
            name: 'chromium',
            use: {
                channel: 'chrome',
                headless: false,
                viewport: null,
                launchOptions: {
                    args: ['--start-maximized', '--start-fullscreen'],
                },
            },
        },
    ],
});
