import { test, expect } from '@playwright/test';

test('modal close via backdrop click should close modal', async ({ page }) => {
  // Login as admin
  await page.goto('http://localhost:3000');
  await page.fill('input[name="username"], #username', 'admin');
  await page.fill('input[name="password"], #password', 'Admin123');
  await page.click('button[type="submit"]');

  // Wait for dashboard
  await page.waitForLoadState('networkidle');

  // Navigate to students
  await page.goto('http://localhost:3000/students');
  await page.waitForLoadState('networkidle');

  // Click Add Student button
  await page.click('button:has-text("Add Student")');

  // Wait for modal and check it's open
  await page.waitForSelector('[role="dialog"]');

  const dialog = await page.$('[role="dialog"]');
  expect(dialog).not.toBeNull();

  // Click on the backdrop (outside the dialog content)
  // Use mouse click at top-left corner of the page (on backdrop, not content)
  await page.mouse.click(10, 10, { clickCount: 1, delay: 10 });

  // Wait for animation
  await page.waitForTimeout(1000);

  // Check if modal is closed
  const isOpen = await page.$('[role="dialog"]');
  expect(isOpen).toBeNull();
  console.log('✓ Modal closed successfully via backdrop click');
});

test('modal close via X button should close modal', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await page.fill('input[name="username"], #username', 'admin');
  await page.fill('input[name="password"], #password', 'Admin123');
  await page.click('button[type="submit"]');

  await page.waitForLoadState('networkidle');

  await page.goto('http://localhost:3000/students');
  await page.waitForLoadState('networkidle');

  await page.click('button:has-text("Add Student")');

  await page.waitForSelector('[role="dialog"]');

  await page.click('button[aria-label="Close dialog"]');
  await page.waitForTimeout(1000);

  const isOpen = await page.$('[role="dialog"]');
  expect(isOpen).toBeNull();
  console.log('✓ Modal closed successfully via X button');
});

test('modal Escape key should close modal', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await page.fill('input[name="username"], #username', 'admin');
  await page.fill('input[name="password"], #password', 'Admin123');
  await page.click('button[type="submit"]');

  await page.waitForLoadState('networkidle');

  await page.goto('http://localhost:3000/students');
  await page.waitForLoadState('networkidle');

  await page.click('button:has-text("Add Student")');

  await page.waitForSelector('[role="dialog"]');

  await page.keyboard.press('Escape');
  await page.waitForTimeout(1000);

  const isOpen = await page.$('[role="dialog"]');
  expect(isOpen).toBeNull();
  console.log('✓ Modal closed successfully via Escape key');
});