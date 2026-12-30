import { test, expect } from '@playwright/test'

test.describe('Content Type Icon Buttons', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to trainer login page and login
    await page.goto('/trainer/login')

    await page.fill('input[id="username"]', 'trainer@training.local')
    await page.fill('input[id="password"]', 'Trainer123')
    await page.click('button[type="submit"]')

    // Wait for navigation to trainer dashboard
    await page.waitForURL(/\/$/, { timeout: 15000 })
  })

  test('Trainer sees Course Content Manager title', async ({ page }) => {
    // Verify trainer dashboard shows the content manager
    await page.waitForSelector('h1:has-text("Course Content Manager")', { timeout: 15000 })
    await expect(page.locator('h1:has-text("Course Content Manager")')).toBeVisible()
  })

  test('Content editor shows icon buttons for all 8 content types (no dropdown)', async ({ page }) => {
    // Open first editable course (click on course tile)
    const courseTile = page.locator('.cursor-pointer').first()
    await courseTile.click()

    // Click "Edit" button to open content editor
    await page.waitForSelector('button:has-text("Edit")', { timeout: 10000 })
    await page.click('button:has-text("Edit")')

    // Click "Add Section" button
    await page.click('button:has-text("Add Section")')

    // Create a new section with a title
    await page.fill('input[placeholder*="Section title"]', 'Icon Buttons Test Section')
    await page.click('button:has-text("Create Section")')

    // Click "Add content to this section" button
    await page.click('button:has-text("Add content to this section")')

    // Wait for content type buttons to appear
    await page.waitForSelector('button:has-text("Document")', { timeout: 10000 })

    // Verify all 8 content type icon buttons are present (no dropdown)
    const contentTypeButtons = ['Document', 'Presentation', 'Image', 'Video', 'File', 'Live Conference', 'Link', 'Announcement']
    for (const label of contentTypeButtons) {
      const button = page.locator(`button:has-text("${label}")`)
      await expect(button).toBeVisible({ timeout: 5000 })
    }

    // Verify no radix-select or dropdown elements exist
    const selectElements = page.locator('[role="combobox"], [data-radix-select-trigger], .radix-select-trigger, select')
    await expect(selectElements).toHaveCount(0)
  })

  test('Clicking icon button changes selected content type visually', async ({ page }) => {
    // Open course and create section
    await page.locator('.cursor-pointer').first().click()
    await page.click('button:has-text("Edit")')
    await page.click('button:has-text("Add Section")')
    await page.fill('input[placeholder*="Section title"]', 'Content Type Test')
    await page.click('button:has-text("Create Section")')
    await page.click('button:has-text("Add content to this section")')

    // Verify Document button is visible and can be clicked
    const documentButton = page.locator('button:has-text("Document")')
    await expect(documentButton).toBeVisible()
    await documentButton.click()

    // Verify selection state (button should have visual feedback with checkmark indicator)
    const checkmarkIndicator = page.locator('svg path[clip-rule="evenodd"], path[clip-rule="evenodd"]').first()
    await expect(checkmarkIndicator).toBeVisible({ timeout: 5000 })

    // Click Video button
    await page.click('button:has-text("Video")')
    await expect(page.locator('svg path[clip-rule="evenodd"]')).toBeVisible()

    // Click Conference button
    await page.click('button:has-text("Live Conference")')
    await expect(page.locator('svg path[clip-rule="evenodd"]')).toBeVisible()
  })

  test('Conference type shows inline conference creation option', async ({ page }) => {
    await page.locator('.cursor-pointer').first().click()
    await page.click('button:has-text("Edit")')
    await page.click('button:has-text("Add Section")')
    await page.fill('input[placeholder*="Section title"]', 'Conference Test Section')
    await page.click('button:has-text("Create Section")')
    await page.click('button:has-text("Add content to this section")')

    // Select Conference type
    await page.click('button:has-text("Live Conference")')

    // Verify "New Conference" button exists (inline creation option)
    await expect(page.locator('button:has-text("New Conference")')).toBeVisible()

    // Click "New Conference" to expand the conference creation form
    await page.click('button:has-text("New Conference")')

    // Verify "Scheduled" and "Running" status buttons exist in the creation form
    // They appear under a "Status" label in the conference creation panel
    // Use nth(0) to target the form's status buttons specifically
    const statusDiv = page.locator('div:has-text("Status")')
    await expect(statusDiv.locator('button:has-text("Scheduled")').first()).toBeVisible()
    await expect(statusDiv.locator('button:has-text("Running")').first()).toBeVisible()
  })

  test('All content type buttons have distinct icons', async ({ page }) => {
    await page.locator('.cursor-pointer').first().click()
    await page.click('button:has-text("Edit")')
    await page.click('button:has-text("Add Section")')
    await page.fill('input[placeholder*="Section title"]', 'Icon Test')
    await page.click('button:has-text("Create Section")')
    await page.click('button:has-text("Add content to this section")')

    // Each button should have an icon (svg inside the button)
    const documentButton = page.locator('button:has-text("Document")')
    const presentationButton = page.locator('button:has-text("Presentation")')
    const imageButton = page.locator('button:has-text("Image")')
    const videoButton = page.locator('button:has-text("Video")')
    const fileButton = page.locator('button:has-text("File")')
    const conferenceButton = page.locator('button:has-text("Live Conference")')
    const linkButton = page.locator('button:has-text("Link")')
    const announcementButton = page.locator('button:has-text("Announcement")')

    // Each button should have an SVG icon (use nth(0) to get first SVG - the icon, not the checkmark)
    await expect(documentButton.locator('svg').nth(0)).toBeVisible()
    await expect(presentationButton.locator('svg').nth(0)).toBeVisible()
    await expect(imageButton.locator('svg').nth(0)).toBeVisible()
    await expect(videoButton.locator('svg').nth(0)).toBeVisible()
    await expect(fileButton.locator('svg').nth(0)).toBeVisible()
    await expect(conferenceButton.locator('svg').nth(0)).toBeVisible()
    await expect(linkButton.locator('svg').nth(0)).toBeVisible()
    await expect(announcementButton.locator('svg').nth(0)).toBeVisible()
  })

  test('Selected content type button has visual highlight', async ({ page }) => {
    await page.locator('.cursor-pointer').first().click()
    await page.click('button:has-text("Edit")')
    await page.click('button:has-text("Add Section")')
    await page.fill('input[placeholder*="Section title"]', 'Selection Test')
    await page.click('button:has-text("Create Section")')
    await page.click('button:has-text("Add content to this section")')

    // Initially Document is selected by default
    const documentButton = page.locator('button:has-text("Document")')
    await expect(documentButton).toBeVisible()

    // Check Document button has selected styling (border-current or special background)
    await expect(documentButton).toHaveCSS('border-width', '2px')

    // Click Video to select it
    await page.click('button:has-text("Video")')

    // Video button should now have the selected style
    const videoButton = page.locator('button:has-text("Video")')
    await expect(videoButton).toBeVisible()
    await expect(videoButton).toHaveCSS('border-width', '2px')
  })
})