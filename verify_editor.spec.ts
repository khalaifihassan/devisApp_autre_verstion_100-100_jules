import { test, expect } from '@playwright/test';

test('verify editor page rendering', async ({ page }) => {
  // Aller à la page de l'éditeur en mode invité
  await page.goto('http://localhost:5173/editor/guest');

  // Attendre que le titre soit visible
  await expect(page.getByText('Édition : Mon CV')).toBeVisible();

  // Vérifier la présence des sections du formulaire
  await expect(page.getByText('Informations Personnelles')).toBeVisible();
  await expect(page.getByText('Expérience Professionnelle')).toBeVisible();
  await expect(page.getByText('Formation')).toBeVisible();
  await expect(page.getByText('Compétences')).toBeVisible();

  // Remplir quelques champs
  await page.getByLabel('Prénom', { exact: true }).fill('Jules');
  await page.getByLabel('Nom', { exact: true }).fill('Engineer');

  // Faire une capture d'écran
  await page.screenshot({ path: 'editor-screenshot.png', fullPage: true });
});
