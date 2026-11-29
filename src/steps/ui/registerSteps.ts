import { Given, Then, When } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { pageFixture } from "../../support/pageFixture";
import { RegisterAccountDetails } from "../../pages/registerPage";

Given("je suis sur la page d'inscription", async function () {
    await pageFixture.registerPage.navigate();
});

When("je saisis mon nom et une adresse email unique", async function () {
    const email = `test.${Date.now()}@example.com`;
    await pageFixture.registerPage.fillName("Utilisateur de test");
    await pageFixture.registerPage.fillEmail(email);
});

When("je saisis le nom {string} et l'email {string}", async function (name: string, email: string) {
    await pageFixture.registerPage.fillName(name);
    await pageFixture.registerPage.fillEmail(email);
});

When("je valide le formulaire d'inscription", async function () {
    await pageFixture.registerPage.clickSignup();
});

Then("l'email d'inscription est invalide", async function () {
    expect(await pageFixture.registerPage.isSignupEmailInvalid()).toBe(true);
});

Then("je reste sur la page d'inscription", async function () {
    await expect(pageFixture.page).toHaveURL(/\/login(?:\?.*)?$/);
});

Then("le formulaire des informations du compte est affiché", async function () {
    await expect(pageFixture.registerPage.accountInformationHeading).toBeVisible();
});

When("je complète le formulaire des informations du compte", async function () {
    const details: RegisterAccountDetails = {
        title: "Mrs.",
        name: "Test Automation",
        password: "TestPassword123!",
        birthDay: "15",
        birthMonth: "6",
        birthYear: "1995",
        newsletter: false,
        specialOffers: false,
        firstName: "Test",
        lastName: "Automation",
        company: "Test Company",
        address: "123 Test Street",
        address2: "Unit 1",
        country: "India",
        state: "Test State",
        city: "Test City",
        zipcode: "12345",
        mobileNumber: "1234567890"
    };

    await pageFixture.registerPage.fillAccountDetails(details);
});

When("je crée le compte", async function () {
    await pageFixture.registerPage.clickCreateAccount();
});

Then("la confirmation de création du compte est affichée", async function () {
    await expect(pageFixture.registerPage.accountCreatedHeading).toBeVisible();
});
