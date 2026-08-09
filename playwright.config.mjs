import { defineConfig } from '@playwright/test';

export default defineConfig({
	testDir: './tests',
	fullyParallel: true,
	timeout: 30000,
	retries: 0,
	use: {
		baseURL: 'http://localhost:3000',
		headless: false,
		viewport: null,
		trace: 'retain-on-failure',
	},
	webServer: {
		command: 'npm run dev',
		url: 'http://localhost:3000',
		reuseExistingServer: true,
		timeout: 120000,
	},
});
