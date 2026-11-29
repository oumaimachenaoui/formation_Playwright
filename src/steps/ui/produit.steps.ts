import { Then, When } from "@cucumber/cucumber";
import { ProduitPage } from "../../pages/produitPage";
import { pageFixture } from "../../support/pageFixture";
import { expect } from "@playwright/test";

When('je clique sur le button products', async function () {
    pageFixture.produitPage = new ProduitPage(pageFixture.page);
    await pageFixture.produitPage.clickBtnProduct();
});

Then('je devaris voir la liste des produits', async function () {
    await expect(pageFixture.produitPage.productList).toBeVisible();
});

Then('le nombre des produits affichés devrait étre supérieur à {int}', async function (count: number) {
    expect(await pageFixture.produitPage.getProductCount()).toBeGreaterThan(count);
});

When('je recherche le produit {string}', async function (nom) {
await pageFixture.produitPage.searchProduct(nom);
});

Then('je devrais voir sur ma recherche', async function () {

    await expect(pageFixture.produitPage.productItem.first()).toBeVisible();
 
});

Then('chaque resultat devrait contenir le mot {string}', async function (textAttendu) {

    const tabObtenu = await pageFixture.produitPage.getSreachResultText();
for (const textObtenu of tabObtenu){
console.log(textObtenu)
expect (textObtenu).toContain(textAttendu.toLowerCase());


}

}



);
When('je clique sur le premeir produit', async function () {
pageFixture.produitPage.clickFistProductDetails();
});

Then('je devaris voir le nom du produit', async function () {
const name = await pageFixture.produitPage.getProductName();
expect (name.length).toBeGreaterThan(0);
});
Then('je devaris voir le prix de produit', async function () {
 expect (await pageFixture.produitPage.getPrice()).toContain('Rs.');
});

Then('je devaris voir la description de produit', async function () {
expect (await pageFixture.produitPage.getProductDescription()).toContain('Availability:')
});

