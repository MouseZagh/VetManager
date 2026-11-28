const {test,expect}=require('@playwright/test');
test.beforeEach(async ({page,request})=>{const r=await request.get('/api/animais');for(const a of await r.json()) await request.delete('/api/animais/'+a.id);for(const t of await (await request.get('/api/tutores')).json()) await request.delete('/api/tutores/'+t.id); for(const [nome,cpf] of [['Carlos','00000000001'],['Ana','00000000002']]) expect((await request.post('/api/tutores',{data:{nome,cpf}})).status()).toBe(201);await page.goto('/animais.html');});
async function cadastrar(page,nome='Rex',tutor='Carlos') {
    await page.locator('#btnNovo').click();
    await page.locator('#nome').fill(nome);
    await page.locator('#especie').selectOption('Cachorro');
    await page.locator('#tutor').selectOption({label:tutor});
    await page.locator('#btnSalvar').click();
    await expect(page.locator('#modalAnimal')).toBeHidden();
}
test('cadastro e persistência',async ({page})=>{await cadastrar(page);await expect(page.locator('#tabelaAnimais')).toContainText('Rex');await page.reload();await expect(page.locator('#tabelaAnimais')).toContainText('Rex');});
test('edição',async ({page})=>{await cadastrar(page);await page.getByRole('button',{name:'Editar',exact:true}).click();await page.locator('#nome').fill('Max');await page.locator('#btnSalvar').click();await expect(page.locator('#tabelaAnimais')).toContainText('Max');});
test('exclusão',async ({page})=>{await cadastrar(page);page.once('dialog',d=>d.accept());await page.getByRole('button',{name:'Excluir',exact:true}).click();await expect(page.locator('#tabelaAnimais')).not.toContainText('Rex');});
test('pesquisa',async ({page})=>{await cadastrar(page);await cadastrar(page,'Luna','Ana');await page.locator('#pesquisa').fill('Ana');await expect(page.locator('#tabelaAnimais')).toContainText('Luna');await expect(page.locator('#tabelaAnimais')).not.toContainText('Rex');});
test('contador do dashboard',async ({page})=>{await cadastrar(page);await page.goto('/index.html');await expect(page.locator('#totalAnimais')).toHaveText('1');});
test('cancelamento',async ({page})=>{await page.locator('#btnNovo').click();await page.locator('#nome').fill('Rex');await page.getByRole('button',{name:'Cancelar',exact:true}).click();await expect(page.locator('#modalAnimal')).toBeHidden();await expect(page.locator('#tabelaAnimais')).not.toContainText('Rex');});
test('nome obrigatório',async ({page})=>{await page.locator('#btnNovo').click();await page.locator('#tutor').selectOption({label:'Carlos'});await page.locator('#btnSalvar').click();expect(await page.locator('#nome').evaluate(e=>e.validity.valueMissing)).toBe(true);await expect(page.locator('#modalAnimal')).toBeVisible();});
