import { Before, Given, Then, When } from "@cucumber/cucumber";
import { APIRequestContext, APIResponse, expect, request } from "@playwright/test";
import { CompteAPI } from "../../api/compteAPI";




let apiContext: APIRequestContext;
let compteAPI: CompteAPI;
let reponse: APIResponse;
let testEmail: string;
let testPassword: string = '1234';
let testData: {
    name: string;
    email: string;
    password: string;
    title: string;
    birth_date: string;
    birth_month: string;
    birth_year: string;
    firstname: string;
    lastname: string;
    company: string;
    address1: string;
    country: string;
    zipcode: string;
    state: string;
    city: string;
    mobile_number: string;


}
//before : inistataion avant chaque scenario
Before(async function () {
    apiContext = await request.newContext()
    compteAPI = new CompteAPI(apiContext);
})


Given(': l\'API automation est disponible', async function () {

    const reponse = await apiContext.get("https://automationexercise.com/api")

    expect(reponse.status()).toBe(200);
});

Given('un eamil unique est generer par testeur', async function () {

    testEmail = `test.${Date.now()}@gmail.com`

    testData = {
        name: 'oumayma',
        email: testEmail,
        password: testPassword,
        title: 'Miss',
        birth_date: '19',
        birth_month: 'juillet',
        birth_year: '2019',
        firstname: 'oumayma',
        lastname: 'chennaoui',
        company: 'test',
        address1: 'tunis',
        country: 'India',
        zipcode: '123',
        state: 'tunis',
        city: 'tunis',
        mobile_number: '123456789',


    }
    console.log('email généré ' + testEmail)
});

When('je cree un compte avec avec les donnees generes', async function () {
    reponse = await compteAPI.createAccount(testData);
    console.log(reponse.status())
    console.log(reponse)
});

Then('le code de reponse devrait etre {int}', async function (expectedCode) {
    const BODY = await compteAPI.parseResponse(reponse)
    console.log(BODY)
    expect(BODY.codeResponse).toBe(expectedCode)
});

Then('le message de reponse devrait contenir {string}', async function (expectedMessage) {
    const BODY = await compteAPI.parseResponse(reponse)
    expect(BODY.messageResponse).toBe(expectedMessage)
    console.log(expectedMessage)
});


When('je recupere les details d\'un compte par eamil', async function () {
    reponse = await compteAPI.getUserByEmail(testEmail, testPassword)
    console.log(reponse.status())
});

Then('les details devraient contenir le nom de l\'utilisateur', async function () {
    const BODY = await compteAPI.parseResponse(reponse)

});

When('je mets a jour les donnes du compte avec {string}', async function (newName) {
const updateData = {
    ...testData,
    name: newName,
    firstname: newName
};


 reponse = await compteAPI.updateAccount(updateData);
});
//ttest coomentaire
When('je supprime le compte', async function () {
  reponse = await compteAPI.deleteAccount(testEmail,testPassword);
});

