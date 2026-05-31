import { test, expect } from '@playwright/test';

test('login page loads and shows elements', async ({ page }) => {
  await page.goto('http://localhost:5173/login');

  // Check if title is visible
  await expect(page.getByText('Connexion', { exact: true })).toBeVisible();

  // Check if login fields are present
  await expect(page.getByLabel('Email')).toBeVisible();
  await expect(page.getByLabel('Mot de passe')).toBeVisible();

  // Check for guest button
  await expect(page.getByRole('button', { name: 'Utiliser sans compte' })).toBeVisible();
});
