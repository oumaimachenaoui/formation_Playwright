import { Given, Then, When } from "@cucumber/cucumber";
import { LoginPage } from "../../pages/connexionPage";
import { pageFixture } from "../../support/pageFixture";
import { expect } from "@playwright/test";

//declarer une insatnace de la classe LoginPage  (partager entre toutes les etapes de scenarios)

let loginPage: LoginPage

Given('je suis sur la page de connexion', async function () {
  loginPage = new LoginPage(pageFixture.page)
  await loginPage.navigate();

});

When('je saisis l\'email', async function () {

  await loginPage.fillEmail();

});

When('je saisis le mot de passe', async function () {
  await loginPage.fillPassword();
});

When('je clique sur le button de connexion', async function () {
  await loginPage.clickLoginButton();
});

Then('je devrais etre connecté avec succès et voir mon nom {string}', async function (nomAttendu) {



  expect(await loginPage.getLoggedIn()).toContain(nomAttendu);
});


  When('je saisis l\'email invalide {string}', async function (email) {
    await loginPage.fillEmailInvalide(email);
  });

  When('je saisis le mot de passe invalide {string}', async function (pwd) {
    await loginPage.fillPasswordInvalide(pwd);
  });

Then('je devrais voir le message d\'erreur {string}', async function (erreurAttendu) {
  if (erreurAttendu === 'Veuillez renseigner ce champ.') {
    const validationMsg = await loginPage.getValidedMsg();
    expect(validationMsg).toContain(erreurAttendu);


  } else {


    await expect(loginPage.erreurMsg).toBeVisible();
    await expect(loginPage.erreurMsg).toHaveText(erreurAttendu);

  }


});

When('je clique sur le lien logout', async function () {
  await loginPage.page.locator('text=Logout').click();  
});