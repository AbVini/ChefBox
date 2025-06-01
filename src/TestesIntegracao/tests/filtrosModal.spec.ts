import { expect, test } from '@playwright/test';

test.describe('Modal de Filtros', () => {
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

    // Aguardar o login ser concluído e navegar para página inicial
    await page.waitForLoadState('networkidle');
    await page.getByRole('tab', { name: '󰋜 󰚡 Início' }).click();
  });

  test.afterEach(async ({ page }) => {
    // Fechar modal se estiver aberto e limpar filtros
    const closeButton = page.locator('[data-testid="close-filter-modal"], button:has-text("×"), button:has-text("close")');
    if (await closeButton.isVisible()) {
      await closeButton.click();
    }
  });

  test('abrir e fechar modal de filtros', async ({ page }) => {
    // Clicar no botão de filtros
    await page.getByText('Filtros').click();
    
    // Verificar se o modal abriu
    await expect(page.getByText('Filtros', { exact: true })).toBeVisible();
    await expect(page.getByText('Nome do Chef')).toBeVisible();
    await expect(page.getByText('Cidade')).toBeVisible();
    await expect(page.getByText('Tipo de Comida')).toBeVisible();
    
    // Verificar botões do modal
    await expect(page.getByRole('button', { name: 'Limpar' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Aplicar' })).toBeVisible();
    
    // Fechar modal clicando no X
    await page.locator('button:has-text("×"), [data-testid="close-button"]').first().click();
    
    // Verificar se o modal fechou
    await expect(page.getByText('Nome do Chef')).not.toBeVisible();
  });

  test('filtrar chefs por nome', async ({ page }) => {
    // Abrir modal de filtros
    await page.getByText('Filtros').click();
    
    // Preencher filtro de nome
    await page.getByPlaceholder('Digite o nome do chef').fill('Leonardo');
    
    // Aplicar filtros
    await page.getByRole('button', { name: 'Aplicar' }).click();
    
    // Verificar se apenas Leonardo Cardoso aparece
    await expect(page.getByText('Leonardo Cardoso')).toBeVisible();
    await expect(page.getByText('Mariana Santos')).not.toBeVisible();
    await expect(page.getByText('Jorge Cavalcanti')).not.toBeVisible();
    await expect(page.getByText('Fernanda Silva')).not.toBeVisible();
    await expect(page.getByText('Carlos Yamamoto')).not.toBeVisible();
    
    // Verificar badge de filtro ativo
    await expect(page.getByText('1')).toBeVisible(); // Badge com número de filtros ativos
  });

  test('filtrar chefs por cidade', async ({ page }) => {
    // Abrir modal de filtros
    await page.getByText('Filtros').click();
    
    // Preencher filtro de cidade
    await page.getByPlaceholder('Digite a cidade').fill('CONTAGEM');
    
    // Aplicar filtros
    await page.getByRole('button', { name: 'Aplicar' }).click();
    
    // Verificar se apenas Jorge Cavalcanti aparece (único de Contagem)
    await expect(page.getByText('Jorge Cavalcanti')).toBeVisible();
    await expect(page.getByText('Leonardo Cardoso')).not.toBeVisible();
    await expect(page.getByText('Mariana Santos')).not.toBeVisible();
    await expect(page.getByText('Fernanda Silva')).not.toBeVisible();
    await expect(page.getByText('Carlos Yamamoto')).not.toBeVisible();
  });

  test('filtrar chefs por tipo de comida', async ({ page }) => {
    // Abrir modal de filtros
    await page.getByText('Filtros').click();
    
    // Preencher filtro de tipo de comida
    await page.getByPlaceholder('Ex: Brasileira, Italiana, Saudável').fill('Italiana');
    
    // Aplicar filtros
    await page.getByRole('button', { name: 'Aplicar' }).click();
    
    // Verificar se apenas Jorge Cavalcanti aparece (especialidade italiana)
    await expect(page.getByText('Jorge Cavalcanti')).toBeVisible();
    await expect(page.getByText('Italiana')).toBeVisible();
    await expect(page.getByText('Leonardo Cardoso')).not.toBeVisible();
  });

  test('aplicar múltiplos filtros simultaneamente', async ({ page }) => {
    // Abrir modal de filtros
    await page.getByText('Filtros').click();
    
    // Preencher múltiplos filtros
    await page.getByPlaceholder('Digite o nome do chef').fill('Mariana');
    await page.getByPlaceholder('Digite a cidade').fill('BELO HORIZONTE');
    await page.getByPlaceholder('Ex: Brasileira, Italiana, Saudável').fill('Saudável');
    
    // Aplicar filtros
    await page.getByRole('button', { name: 'Aplicar' }).click();
    
    // Verificar se apenas Mariana Santos aparece
    await expect(page.getByText('Mariana Santos')).toBeVisible();
    await expect(page.getByText('Saudável')).toBeVisible();
    
    // Verificar badge com 3 filtros ativos
    await expect(page.getByText('3')).toBeVisible();
    
    // Verificar que outros chefs não aparecem
    await expect(page.getByText('Leonardo Cardoso')).not.toBeVisible();
    await expect(page.getByText('Jorge Cavalcanti')).not.toBeVisible();
  });

  test('limpar todos os filtros', async ({ page }) => {
    // Primeiro aplicar alguns filtros
    await page.getByText('Filtros').click();
    await page.getByPlaceholder('Digite o nome do chef').fill('Leonardo');
    await page.getByPlaceholder('Digite a cidade').fill('BELO HORIZONTE');
    await page.getByRole('button', { name: 'Aplicar' }).click();
    
    // Verificar que filtros foram aplicados
    await expect(page.getByText('2')).toBeVisible(); // Badge com 2 filtros
    
    // Abrir modal novamente e limpar filtros
    await page.getByText('Filtros').click();
    await page.getByRole('button', { name: 'Limpar' }).click();
    
    // Verificar se todos os chefs voltaram a aparecer
    await expect(page.getByText('Leonardo Cardoso')).toBeVisible();
    await expect(page.getByText('Mariana Santos')).toBeVisible();
    await expect(page.getByText('Jorge Cavalcanti')).toBeVisible();
    await expect(page.getByText('Fernanda Silva')).toBeVisible();
    await expect(page.getByText('Carlos Yamamoto')).toBeVisible();
    
    // Verificar que badge de filtro não aparece mais
    await expect(page.getByText('2')).not.toBeVisible();
  });

  test('fechar modal clicando fora dele', async ({ page }) => {
    // Abrir modal de filtros
    await page.getByText('Filtros').click();
    
    // Verificar que modal está aberto
    await expect(page.getByText('Nome do Chef')).toBeVisible();
    
    // Clicar fora do modal (no overlay)
    await page.locator('body').click({ position: { x: 50, y: 50 } });
    
    // Verificar que modal fechou
    await expect(page.getByText('Nome do Chef')).not.toBeVisible();
  });

  test('verificar placeholder dos campos de input', async ({ page }) => {
    // Abrir modal de filtros
    await page.getByText('Filtros').click();
    
    // Verificar placeholders
    await expect(page.getByPlaceholder('Digite o nome do chef')).toBeVisible();
    await expect(page.getByPlaceholder('Digite a cidade')).toBeVisible();
    await expect(page.getByPlaceholder('Ex: Brasileira, Italiana, Saudável')).toBeVisible();
  });

  test('filtro case insensitive', async ({ page }) => {
    // Abrir modal de filtros
    await page.getByText('Filtros').click();
    
    // Preencher com texto em minúsculo
    await page.getByPlaceholder('Digite o nome do chef').fill('leonardo');
    await page.getByRole('button', { name: 'Aplicar' }).click();
    
    // Verificar se ainda encontra o chef (case insensitive)
    await expect(page.getByText('Leonardo Cardoso')).toBeVisible();
    
    // Testar com cidade em minúsculo
    await page.getByText('Filtros').click();
    await page.getByPlaceholder('Digite o nome do chef').clear();
    await page.getByPlaceholder('Digite a cidade').fill('belo horizonte');
    await page.getByRole('button', { name: 'Aplicar' }).click();
    
    // Verificar se encontra chefs de Belo Horizonte
    await expect(page.getByText('Leonardo Cardoso')).toBeVisible();
    await expect(page.getByText('Mariana Santos')).toBeVisible();
  });

  test('exibir estado vazio quando filtro não retorna resultados', async ({ page }) => {
    // Abrir modal e aplicar filtro que não retorna resultados
    await page.getByText('Filtros').click();
    await page.getByPlaceholder('Digite o nome do chef').fill('ChefInexistente');
    await page.getByRole('button', { name: 'Aplicar' }).click();
    
    // Verificar estado vazio
    await expect(page.getByText('Nenhum chef encontrado')).toBeVisible();
    await expect(page.getByText('Tente ajustar os filtros para encontrar mais resultados')).toBeVisible();
    
    // Verificar que nenhum chef aparece
    await expect(page.getByText('Leonardo Cardoso')).not.toBeVisible();
    await expect(page.getByText('Mariana Santos')).not.toBeVisible();
  });

  test('manter filtros ao reabrir modal', async ({ page }) => {
    // Aplicar filtros
    await page.getByText('Filtros').click();
    await page.getByPlaceholder('Digite o nome do chef').fill('Leonardo');
    await page.getByPlaceholder('Digite a cidade').fill('BELO HORIZONTE');
    await page.getByRole('button', { name: 'Aplicar' }).click();
    
    // Reabrir modal
    await page.getByText('Filtros').click();
    
    // Verificar se os filtros estão mantidos
    await expect(page.getByPlaceholder('Digite o nome do chef')).toHaveValue('Leonardo');
    await expect(page.getByPlaceholder('Digite a cidade')).toHaveValue('BELO HORIZONTE');
  });
});
