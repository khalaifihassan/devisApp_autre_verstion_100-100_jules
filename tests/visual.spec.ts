import { test, expect } from '@playwright/test';

test('capture editor screenshot', async ({ page }) => {
  // On va sur la page de login
  await page.goto('http://localhost:5173/login');

  // On utilise le mode invité
  await page.click('text=Utiliser sans compte');

  // On attend que l'éditeur charge
  await page.waitForURL('**/editor/new');

  // On remplit quelques infos pour voir le rendu
  await page.fill('label:has-text("Prénom")', 'Jean');
  await page.fill('label:has-text("Nom")', 'Dupont');
  await page.fill('label:has-text("Intitulé du poste")', 'Développeur Fullstack');

  // On attend un peu pour que Framer Motion ou React finisse le rendu
  await page.waitForTimeout(2000);

  // On prend un screenshot de la page entière
  await page.screenshot({ path: 'editor-preview.png', fullPage: true });
});
