import test, { Locator, Page } from "@playwright/test";
import { BasePage } from "./basePage";
import 'dotenv/config';

export class LoginPage extends BasePage {

    

    //declarer les locators (elements web)  

    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly loggedInText: Locator;
    readonly erreurMsg: Locator;

    constructor(page: Page) {

         super (page)
       
        this.emailInput = this.page.locator('[data-qa="login-email"]');
        this.passwordInput = this.page.locator('[data-qa="login-password"]');
        this.loginButton = this.page.locator('[data-qa="login-button"]');
        this.loggedInText = this.page.locator('li').filter({ hasText: 'Logged in as' });
        this.erreurMsg = this.page.locator("//p[normalize-space()='Your email or password is incorrect!']");


    }

    //definition des methodes
    async navigate(): Promise<void> {
        await this.page.goto(process.env.BASE_URL || "");
        await this.accepteCokkies();

    }

    async fillEmail(): Promise<void> {

        await this.emailInput.fill(process.env.EMAIL || "");

    }

    async fillEmailInvalide(email:string): Promise<void> {

        await this.emailInput.fill(email);

    }

    async fillPassword(): Promise<void> {


        await this.passwordInput.fill(process.env.PASSWORD ||"");
    }

     async fillPasswordInvalide(pwd:string): Promise<void> {


        await this.passwordInput.fill(pwd);
    }

    async clickLoginButton(): Promise<void> {


        await this.loginButton.click();
    }

    async getLoggedIn(): Promise<string> {

        const textObtenu = await this.loggedInText.textContent() ?? '';

        return textObtenu.trim();
    }
async  getValidedMsg(){

    return await this.emailInput.evaluate(el=>
        
        {return (el as HTMLInputElement).validationMessage;



        })
}

}