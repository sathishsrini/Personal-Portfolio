import { test, expect } from '@playwright/test';

const viewports = [
	{ name: 'desktop-xl', width: 1920, height: 1080 },
	{ name: 'desktop-lg', width: 1440, height: 900 },
	{ name: 'laptop', width: 1280, height: 720 },
	{ name: 'tablet', width: 768, height: 1024 },
	{ name: 'mobile', width: 390, height: 844 },
	{ name: 'mobile-sm', width: 375, height: 667 },
	{ name: 'mobile-xs', width: 320, height: 568 },
];

for (const vp of viewports) {
	test(`UI flexibility @ ${vp.name} (${vp.width}x${vp.height})`, async ({
		page,
	}) => {
		await page.setViewportSize({ width: vp.width, height: vp.height });
		await page.goto('/');
		await page.waitForLoadState('networkidle');

		// 1. No horizontal overflow
		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth - document.documentElement.clientWidth
		);
		expect(overflow, 'page overflows horizontally').toBeLessThanOrEqual(1);

		// 2. Hero portrait fully covers its circular container (after reveal settles)
		const heroImg = page.locator('#home img');
		await heroImg.scrollIntoViewIfNeeded();
		await page.waitForTimeout(900);
		const hero = await page.evaluate(() => {
			const img = document.querySelector('#home img');
			if (!img) return null;
			const container = img.closest('div.overflow-hidden');
			const ir = img.getBoundingClientRect();
			const cr = container.getBoundingClientRect();
			return {
				img: { w: ir.width, h: ir.height, top: ir.top, bottom: ir.bottom },
				container: { w: cr.width, h: cr.height, top: cr.top, bottom: cr.bottom },
			};
		});
		expect(hero).not.toBeNull();
		expect(hero.img.w).toBeGreaterThanOrEqual(hero.container.w - 1);
		expect(hero.img.h).toBeGreaterThanOrEqual(hero.container.h - 1);
		expect(hero.img.top).toBeLessThanOrEqual(hero.container.top + 1);
		expect(hero.img.bottom).toBeGreaterThanOrEqual(hero.container.bottom - 1);

		// 3. All sections present and in view
		for (const id of ['home', 'about', 'technologies', 'projects', 'courses', 'contact']) {
			const section = page.locator(`#${id}`);
			await expect(section).toBeVisible();
		}

		// 4. Hero image visible and not pushed out of viewport
		await expect(heroImg).toBeVisible();
		const box = await heroImg.boundingBox();
		expect(box).not.toBeNull();
		expect(box.x).toBeGreaterThanOrEqual(0);
		expect(box.x + box.width).toBeLessThanOrEqual(vp.width + 1);

		await page.screenshot({
			path: `tests/screenshots/${vp.name}.png`,
			fullPage: true,
		});
	});
}
