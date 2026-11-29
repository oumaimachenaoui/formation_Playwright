import { Locator, Page } from "@playwright/test";
import "dotenv/config";

export interface RegisterAccountDetails {
    title: "Mr." | "Mrs.";
    name: string;
    password: string;
    birthDay: string;
    birthMonth: string;
    birthYear: string;
    newsletter: boolean;
    specialOffers: boolean;
    firstName: string;
    lastName: string;
    company?: string;
    address: string;
    address2?: string;
    country: string;
    state: string;
    city: string;
    zipcode: string;
    mobileNumber: string;
}

export class RegisterPage {
    private readonly page: Page;
    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly signupButton: Locator;
    readonly cookieConsentButton: Locator;
    readonly accountInformationHeading: Locator;
    readonly accountNameInput: Locator;
    readonly accountEmailInput: Locator;
    readonly passwordInput: Locator;
    readonly mrRadio: Locator;
    readonly mrsRadio: Locator;
    readonly birthDaySelect: Locator;
    readonly birthMonthSelect: Locator;
    readonly birthYearSelect: Locator;
    readonly newsletterCheckbox: Locator;
    readonly specialOffersCheckbox: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly companyInput: Locator;
    readonly addressInput: Locator;
    readonly address2Input: Locator;
    readonly countrySelect: Locator;
    readonly stateInput: Locator;
    readonly cityInput: Locator;
    readonly zipcodeInput: Locator;
    readonly mobileNumberInput: Locator;
    readonly createAccountButton: Locator;
    readonly accountCreatedHeading: Locator;

    constructor(page: Page) {
        this.page = page;
        this.nameInput = this.page.locator('[data-qa="signup-name"]');
        this.emailInput = this.page.locator('[data-qa="signup-email"]');
        this.signupButton = this.page.locator('[data-qa="signup-button"]');
        this.cookieConsentButton = this.page.getByRole("button", {
            name: "Consent",
            exact: true
        });
        this.accountInformationHeading = this.page.getByRole("heading", {
            name: "Enter Account Information",
            exact: true
        });
        this.accountNameInput = this.page.locator('[data-qa="name"]');
        this.accountEmailInput = this.page.locator('[data-qa="email"]');
        this.passwordInput = this.page.locator('[data-qa="password"]');
        this.mrRadio = this.page.locator("#id_gender1");
        this.mrsRadio = this.page.locator("#id_gender2");
        this.birthDaySelect = this.page.locator('[data-qa="days"]');
        this.birthMonthSelect = this.page.locator('[data-qa="months"]');
        this.birthYearSelect = this.page.locator('[data-qa="years"]');
        this.newsletterCheckbox = this.page.locator("#newsletter");
        this.specialOffersCheckbox = this.page.locator("#optin");
        this.firstNameInput = this.page.locator('[data-qa="first_name"]');
        this.lastNameInput = this.page.locator('[data-qa="last_name"]');
        this.companyInput = this.page.locator('[data-qa="company"]');
        this.addressInput = this.page.locator('[data-qa="address"]');
        this.address2Input = this.page.locator('[data-qa="address2"]');
        this.countrySelect = this.page.locator('[data-qa="country"]');
        this.stateInput = this.page.locator('[data-qa="state"]');
        this.cityInput = this.page.locator('[data-qa="city"]');
        this.zipcodeInput = this.page.locator('[data-qa="zipcode"]');
        this.mobileNumberInput = this.page.locator('[data-qa="mobile_number"]');
        this.createAccountButton = this.page.locator('[data-qa="create-account"]');
        this.accountCreatedHeading = this.page.getByRole("heading", {
            name: "Account Created!",
            exact: true
        });
    }

    // Ouvrir la page de connexion et attendre l'affichage du formulaire d'inscription.
    async navigate(): Promise<void> {
        const baseUrl = process.env.BASE_URL || "https://automationexercise.com";
        await this.page.goto(new URL("/login", baseUrl).toString());
        await this.acceptCookiePopup();
        await this.nameInput.waitFor({ state: "visible" });
    }

    // Renseigner le nom du nouvel utilisateur.
    async fillName(name: string): Promise<void> {
        await this.nameInput.fill(name);
    }

    // Renseigner l'adresse e-mail du nouvel utilisateur.
    async fillEmail(email: string): Promise<void> {
        await this.emailInput.fill(email);
    }

    // Vérifier la validité native du format de l'adresse e-mail.
    async isSignupEmailInvalid(): Promise<boolean> {
        return this.emailInput.evaluate(
            (input) => (input as HTMLInputElement).validity.typeMismatch
        );
    }

    // Envoyer le formulaire initial d'inscription.
    async clickSignup(): Promise<void> {
        await this.signupButton.click();
    }

    // Renseigner les champs du formulaire des informations du compte.
    async fillAccountDetails(details: RegisterAccountDetails): Promise<void> {
        await (details.title === "Mr." ? this.mrRadio : this.mrsRadio).check();
        await this.accountNameInput.fill(details.name);
        await this.passwordInput.fill(details.password);
        await this.birthDaySelect.selectOption(details.birthDay);
        await this.birthMonthSelect.selectOption(details.birthMonth);
        await this.birthYearSelect.selectOption(details.birthYear);
        await this.newsletterCheckbox.setChecked(details.newsletter);
        await this.specialOffersCheckbox.setChecked(details.specialOffers);
        await this.firstNameInput.fill(details.firstName);
        await this.lastNameInput.fill(details.lastName);

        if (details.company !== undefined) {
            await this.companyInput.fill(details.company);
        }

        await this.addressInput.fill(details.address);

        if (details.address2 !== undefined) {
            await this.address2Input.fill(details.address2);
        }

        await this.countrySelect.selectOption(details.country);
        await this.stateInput.fill(details.state);
        await this.cityInput.fill(details.city);
        await this.zipcodeInput.fill(details.zipcode);
        await this.mobileNumberInput.fill(details.mobileNumber);
    }

    // Envoyer le formulaire complet de création du compte.
    async clickCreateAccount(): Promise<void> {
        await this.createAccountButton.click();
    }

    // Accepter la fenêtre de consentement si elle est affichée.
    async acceptCookiePopup(): Promise<void> {
        if (await this.cookieConsentButton.isVisible()) {
            await this.cookieConsentButton.click();
        }
    }
}
