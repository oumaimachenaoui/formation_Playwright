import { Page } from "@playwright/test";

export class BasePage {


readonly page: Page;

constructor(page:Page){


    this.page=page
}
//une methode pour acceper les Cookies si elle est presente 

async accepteCokkies(): Promise<void>{

   try {
            await this.page.locator('button[aria-label="Autoriser"').click();
        } catch {
            console.log("popUp n'existe pas");
        }



}


}