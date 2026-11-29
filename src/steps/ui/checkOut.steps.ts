import { Then, When } from "@cucumber/cucumber";
import { pageFixture } from "../../support/pageFixture";



When('je clique sur le button Proceed To Checkout', async function () {
pageFixture.checkOutPage.ClickBtnProcced();
});

Then('je devrais voir le recap de ma commande', async function () {
  //pageFixture.checkOutPage.verficationDetailsCmd();
});

Then('je devrais voir le totale de la commande finale', async function () {
 // pageFixture.checkOutPage.verifierTotalPrix();
});

When('je saisis le commantaire {string}', async function (string) {
pageFixture.checkOutPage.enterCommentaire();
});

When('je clique sur le button place order', async function () {
    pageFixture.checkOutPage.clickPlaceOrder();

});

Then('je devrais etre sur la page de paiement', async function () {

});

When('je saisis mes informations de ma carte bancaire', async function () {
  pageFixture.checkOutPage.fillInformationPaiement()
});

When('je confirme le paiement', async function () {

});

Then('je devrais voir la confirmation de commande', async function () {
  
});

Then('le message de confiration devrais avoir {string}', async function (string) {

});