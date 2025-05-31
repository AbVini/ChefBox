import { expect, test } from '@playwright/test';

test.describe('Criação de Pedido', () => {
  test.beforeEach(async ({ page }) => {
    await page.locator('body').click();
    await page.goto('http://192.168.15.6:8081/');
    await page.getByRole('textbox', { name: 'E-mail' }).click();
    await page.getByRole('textbox', { name: 'E-mail' }).press('ControlOrMeta+a');
    await page.getByRole('textbox', { name: 'E-mail' }).fill('abraao@chefbox.com.br');
    await page.getByRole('textbox', { name: 'Senha' }).click();
    await page.getByRole('textbox', { name: 'Senha' }).press('ControlOrMeta+a');
    await page.getByRole('textbox', { name: 'Senha' }).fill('12345678');
    await page.getByRole('button', { name: 'Entrar' }).click();

    // Aguardar o login ser concluído
    await page.waitForLoadState('networkidle');
  });

  test.afterEach(async ({ page }) => {
    await page.locator('use').first().click();
    await page.getByRole('tab', { name: '󰋜 󰚡 Início' }).click();
  });

  test('criar pedido - integração com backend', async ({ page }) => {
    await page.getByText('Leonardo Cardoso').nth(1).click();
    await page.locator('div').filter({ hasText: /^Qtde:-0\+R\$ 38,90R\$ 20,00$/ }).getByTestId('button').nth(1).click();
    await page.locator('div').filter({ hasText: /^-1\+$/ }).getByTestId('button').nth(1).dblclick();
    await page.getByRole('button', { name: 'Realizar Pedido' }).click();
    await page.getByRole('button', { name: 'Confirmar' }).click();
    await expect(page.getByText('Sucesso!', { exact: true })).toBeVisible();

  });

  test("erro ao criar pedido vazio", async ({ page }) => {

    await page.getByText('Leonardo Cardoso').nth(1).click();
    await page.getByRole('button', { name: 'Realizar Pedido' }).click();
    await expect(page.getByText('Selecione pelo menos um prato!')).toBeVisible();
    await page.getByRole('button', { name: 'Cancelar' }).click();

  });
});