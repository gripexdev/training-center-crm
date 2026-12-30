import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  test('Admin login returns correct email in response', async ({ request }) => {
    // Test via API to verify token contains correct email
    const response = await request.post('http://localhost:8080/api/auth/login', {
      data: { username: 'admin', password: 'Admin123' },
      headers: { 'Content-Type': 'application/json' }
    });

    const data = await response.json();
    console.log('Admin login response:', JSON.stringify(data, null, 2));

    expect(data.role).toBe('ADMIN');
    expect(data.email).toBe('admin@training.local');
    expect(data.token).toBeDefined();
  });

  test('Student login returns correct role and email', async ({ request }) => {
    const response = await request.post('http://localhost:8080/api/auth/login', {
      data: { username: 'mohamed.alami', password: 'student123' },
      headers: { 'Content-Type': 'application/json' }
    });

    const data = await response.json();
    console.log('Student login response:', JSON.stringify(data, null, 2));

    expect(data.role).toBe('STUDENT');
    expect(data.email).toBe('mohamed.alami@email.com');
    expect(data.token).toBeDefined();
  });

  test('Login with email instead of username works for admin', async ({ request }) => {
    const response = await request.post('http://localhost:8080/api/auth/login', {
      data: { username: 'admin@training.local', password: 'Admin123' },
      headers: { 'Content-Type': 'application/json' }
    });

    const data = await response.json();

    expect(data.role).toBe('ADMIN');
    expect(data.email).toBe('admin@training.local');
    expect(data.token).toBeDefined();
  });

  test('Login with email instead of username works for student', async ({ request }) => {
    const response = await request.post('http://localhost:8080/api/auth/login', {
      data: { username: 'mohamed.alami@email.com', password: 'student123' },
      headers: { 'Content-Type': 'application/json' }
    });

    const data = await response.json();

    expect(data.role).toBe('STUDENT');
    expect(data.email).toBe('mohamed.alami@email.com');
    expect(data.token).toBeDefined();
  });

  test('Invalid credentials returns error', async ({ request }) => {
    const response = await request.post('http://localhost:8080/api/auth/login', {
      data: { username: 'admin', password: 'wrongpassword' },
      headers: { 'Content-Type': 'application/json' }
    });

    const data = await response.json();

    expect(response.status()).toBe(401);
    expect(data.error).toContain('Invalid credentials');
  });
});

test.describe('User Endpoint Verification', () => {
  test('GET /api/auth/me returns correct user info for admin', async ({ request }) => {
    // Login first
    const loginResponse = await request.post('http://localhost:8080/api/auth/login', {
      data: { username: 'admin', password: 'Admin123' },
      headers: { 'Content-Type': 'application/json' }
    });

    const loginData = await loginResponse.json();
    const token = loginData.token;

    // Get user info
    const meResponse = await request.get('http://localhost:8080/api/auth/me', {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    const meData = await meResponse.json();
    console.log('User info from /me:', JSON.stringify(meData, null, 2));

    expect(meData.username).toBe('admin');
    expect(meData.email).toBe('admin@training.local');
    expect(meData.role).toBe('ADMIN');
  });

  test('GET /api/auth/me returns correct user info for student', async ({ request }) => {
    // Login first
    const loginResponse = await request.post('http://localhost:8080/api/auth/login', {
      data: { username: 'mohamed.alami', password: 'student123' },
      headers: { 'Content-Type': 'application/json' }
    });

    const loginData = await loginResponse.json();
    const token = loginData.token;

    // Get user info
    const meResponse = await request.get('http://localhost:8080/api/auth/me', {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    const meData = await meResponse.json();
    console.log('Student user info from /me:', JSON.stringify(meData, null, 2));

    expect(meData.username).toBe('mohamed.alami');
    expect(meData.email).toBe('mohamed.alami@email.com');
    expect(meData.role).toBe('STUDENT');
  });
});

// Web UI Tests
test.describe('Web UI Authentication Flow', () => {
  test('Admin can login via web UI and sees dashboard', async ({ page }) => {
    // Navigate to login page
    await page.goto('http://localhost:80/login');

    // Fill in credentials
    await page.fill('input[id="username"]', 'admin');
    await page.fill('input[id="password"]', 'Admin123');

    // Submit login form
    await page.click('button[type="submit"]');

    // Wait for navigation to dashboard
    await page.waitForURL('http://localhost:80/', { timeout: 10000 });

    // Verify admin badge is visible in header
    const roleBadge = await page.locator('[data-role-badge="ADMIN"]');
    await expect(roleBadge).toBeVisible();

    // Verify dashboard title is visible
    const title = await page.locator('h1:has-text("Executive Overview")');
    await expect(title).toBeVisible();
  });

  test('Student can login via web UI and sees student dashboard', async ({ page }) => {
    // Navigate to login page
    await page.goto('http://localhost:80/login');

    // Fill in credentials
    await page.fill('input[id="username"]', 'mohamed.alami');
    await page.fill('input[id="password"]', 'student123');

    // Submit login form
    await page.click('button[type="submit"]');

    // Wait for navigation to student dashboard - wait for either student page or loading to complete
    await page.waitForURL(/\/(student|$)/, { timeout: 15000 });

    // Verify student role badge is visible in header
    const roleBadge = await page.locator('[data-role-badge="STUDENT"]');
    await expect(roleBadge).toBeVisible();

    // Verify student dashboard title is visible (should show after loading)
    const title = await page.locator('h1:has-text("Welcome, Mohamed")');
    await expect(title).toBeVisible({ timeout: 15000 });
  });

  test('Invalid credentials show error message', async ({ page }) => {
    // Navigate to login page
    await page.goto('http://localhost:80/login');

    // Fill in wrong credentials
    await page.fill('input[id="username"]', 'admin');
    await page.fill('input[id="password"]', 'wrongpassword');

    // Submit login form
    await page.click('button[type="submit"]');

    // Wait for error message to appear
    const errorMessage = await page.locator('text="Invalid credentials"');
    await expect(errorMessage).toBeVisible({ timeout: 10000 });
  });

  test('Admin login with email works via web UI', async ({ page }) => {
    // Navigate to login page
    await page.goto('http://localhost:80/login');

    // Fill in credentials with email instead of username
    await page.fill('input[id="username"]', 'admin@training.local');
    await page.fill('input[id="password"]', 'Admin123');

    // Submit login form
    await page.click('button[type="submit"]');

    // Wait for navigation to dashboard
    await page.waitForURL('http://localhost:80/', { timeout: 10000 });

    // Verify admin badge is visible
    const roleBadge = await page.locator('[data-role-badge="ADMIN"]');
    await expect(roleBadge).toBeVisible();
  });

  test('Trainer login returns correct role and can access admin layout', async ({ request }) => {
    const response = await request.post('http://localhost:8080/api/auth/login', {
      data: { username: 'trainer@training.local', password: 'Trainer123' },
      headers: { 'Content-Type': 'application/json' }
    });

    const data = await response.json();
    console.log('Trainer login response:', JSON.stringify(data, null, 2));

    expect(data.role).toBe('TRAINER');
    expect(data.email).toBe('trainer@training.local');
    expect(data.token).toBeDefined();
  });

  test('Trainer can login via web UI and sees student dashboard with management', async ({ page }) => {
    // Navigate to login page
    await page.goto('http://localhost:80/login');

    // Fill in credentials
    await page.fill('input[id="username"]', 'trainer@training.local');
    await page.fill('input[id="password"]', 'Trainer123');

    // Submit login form
    await page.click('button[type="submit"]');

    // Trainer should be routed to root (student layout with management capabilities)
    await page.waitForURL(/\/$/, { timeout: 15000 });

    // Verify trainer role badge is visible in header
    const roleBadge = await page.locator('[data-role-badge="TRAINER"]');
    await expect(roleBadge).toBeVisible();

    // Verify course content manager title is visible for trainer
    const title = await page.locator('h1:has-text("Course Content Manager")');
    await expect(title).toBeVisible({ timeout: 15000 });
  });

  test('Student login with email works via web UI', async ({ page }) => {
    // Navigate to login page
    await page.goto('http://localhost:80/login');

    // Fill in credentials with email instead of username
    await page.fill('input[id="username"]', 'mohamed.alami@email.com');
    await page.fill('input[id="password"]', 'student123');

    // Submit login form
    await page.click('button[type="submit"]');

    // Wait for navigation to student dashboard
    await page.waitForURL(/\/(student|$)/, { timeout: 15000 });

    // Verify student role badge is visible
    const roleBadge = await page.locator('[data-role-badge="STUDENT"]');
    await expect(roleBadge).toBeVisible();
  });
});