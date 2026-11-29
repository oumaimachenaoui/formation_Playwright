import { Locator, Page } from "@playwright/test";
import { BasePage } from "./basePage";
import { promises } from "dns";

export class ProduitPage extends BasePage{
readonly btnPorduct : Locator;
readonly productList: Locator;
readonly productItem :Locator;
readonly searchInput: Locator;
readonly searchButton: Locator;


readonly productDetailsButton: Locator;
readonly porductName: Locator;
readonly productPrice: Locator; 
readonly productDesc: Locator;


 constructor(page: Page) {

         super (page)
       
        this.btnPorduct = this.page.locator('a[href="/products"]');
        this.productList = this.page.locator('.features_items');
        this.productItem = this.page.locator('.features_items.col-sm-4');
        this.searchInput = this.page.locator('#search_product');
        this.searchButton = this.page.locator('#submit_search');
        this.productDetailsButton = this.page.locator('a[href="/product_details/1"]');
        this.porductName = this.page.locator('.product-information h2');
        this.productPrice = this.page.locator('.product-information span span');
        this.productDesc = this.page.locator('.product-information p').nth(1);

 }

 async clickBtnProduct():Promise<void>{

    await this.btnPorduct.click();

 }


 async getProductCount(): Promise<number>{


    return this.productList.count();
 }

async searchProduct (nomProduit : string): Promise<void>{

   await this.searchInput.fill(nomProduit);
   await this.searchButton.click();

}


async getSreachResultText() : Promise<string[]>{

const count = await this.productItem.count();
const nomProduits: string [] = []

for (let i=0 ; i<count;i++ ){
const text = await this.productItem.nth(0).locator('.productinfo p').textContent()??''
nomProduits.push(text.toLowerCase().trim());

}

return nomProduits;

}

async clickFistProductDetails(): Promise<void> {
  

    await this.productDetailsButton.click();
}



async getProductName(): Promise<string> {
   return await this.porductName.textContent() ?? '';
}

async getPrice(): Promise<string> {
   return await this.productPrice.textContent() ?? '';
}

async getProductDescription(): Promise<string> {
   return await this.productDesc.textContent() ?? '';
}

}
