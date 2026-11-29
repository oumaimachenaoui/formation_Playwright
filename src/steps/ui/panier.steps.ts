import { Then, When } from "@cucumber/cucumber";
import { PanierPage } from "../../pages/panierPage";
import { pageFixture } from "../../support/pageFixture";
import { expect, Locator } from "@playwright/test";
import { ProduitPage } from "../../pages/produitPage";
let produitPage: ProduitPage;
let panierPage: PanierPage;


When('je survole le premier produit', async function () {
  
  pageFixture.panierPage = new PanierPage(pageFixture.page);
  await pageFixture.panierPage.SurvolerUnProduit();
});

When('je clique sur le button Add to card du premier produit', async function () {
     this.prixInitial = await pageFixture.panierPage.getPrixProduit();
  await pageFixture.panierPage.clickAddToCard();
});

Then('un prop-up de confirmation d\'ajout devrait s\'afficher', async function () {
  await expect(pageFixture.panierPage.popUp).toBeVisible();
});

Then('je clique sur  sur le lien View card', async function () {
  
  await pageFixture.panierPage.clickViewCard();
});

Then('je vérifie la page panier', async function () {
  await expect(pageFixture.page).toHaveURL(/view_cart/);

  await expect(pageFixture.panierPage.panierTable).toBeVisible();
});

Then('mon panier devrait contenir {int} produit', async function (nombre) {
  await expect(pageFixture.panierPage.panierProduit).toHaveCount(nombre);
  console.log(nombre);
});


Then('je devrais voir le produit dans le panier', async function () {
   const idProduit = await pageFixture.panierPage.getIdProduit();

    expect(idProduit).toBe('product-1');
});

Then('le panier devarit afficher un prix valide', async function () {
 expect ( await pageFixture.panierPage.getPrixPanier()).toContain(this.prixInitial);
});
 //scenario 2 
 Then('je clique sur Add to cards', async function () {
 this.prixInitial2 = await pageFixture.panierPage.getPrixProduit2();

 await pageFixture.panierPage.clickAddToCard2();
  
    
});
Then('le panier devarit afficher un prix conforme', async function () {
  expect ( await pageFixture.panierPage.getPrixPanier()).toContain(this.prixInitial2);
});

When('je definie la quantité a ajouté {int}', async function (quantite : number) {
   expect(await pageFixture.panierPage.definirQuantite(quantite)).toContain(quantite.toString());
});

Then('le prix totale devarit correspondre au prix unitaire multiplié par {int}', async function (quantite) {
const prixUnitaireText = await pageFixture.panierPage.getPrixPanier();
    const prixTotalText = await pageFixture.panierPage.getPrixTotal();

    const  extractPrice = (text:string) =>{


      return Number (text.replace('RS.', '').trim());
    }
const prixUnitaire = extractPrice(prixUnitaireText);
    const prixTotal = extractPrice(prixTotalText);
expect (prixTotal).toBe(prixUnitaire *quantite )

});

