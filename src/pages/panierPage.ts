
import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "./basePage";
import { ProduitPage } from "./produitPage";
let panierPage: PanierPage;
let prixInitial: string;
export class PanierPage extends BasePage {
    readonly firstProduit: Locator;
    readonly addToCards: Locator;
    readonly popUp: Locator;
    readonly viewIteamBtn: Locator;
    readonly panierTable: Locator;
    readonly panierProduit: Locator;
    readonly nomProduit: Locator;

    readonly prixPanier: Locator;
    readonly prixProduit: Locator;


    readonly addToCartButton2: Locator;
    readonly prixProduit2: Locator;

    readonly quantityInput: Locator;
    readonly prixUnitaire: Locator;
     readonly prixTotal: Locator; 

    constructor(page: Page) {
        super(page);
        this.firstProduit = this.page.locator('.features_items .col-sm-4').first();
        this.addToCards = this.firstProduit.first().locator('a.add-to-cart').first();
        this.popUp = this.page.locator('#cartModal');
        this.viewIteamBtn = this.page.locator('#cartModal a[href="/view_cart"]');
        this.panierTable = this.page.locator("#cart_info_table");
        this.panierProduit = this.page.locator('#cart_info_table tbody tr[id^="product-"]');
        this.nomProduit = this.page.locator('#product-1 .cart_description');

        this.prixProduit = this.firstProduit.locator('.product-overlay h2');
        this.prixPanier = this.page.locator('#product-1 .cart_price p');


        this.addToCartButton2 = this.page.locator('button.btn.cart');
        this.prixProduit2 = this.page.locator('.product-information span span');


        this.quantityInput= this.page.locator('#quantity');
        this.prixUnitaire = this.page.locator('#product-1 .cart_price p');
this.prixTotal = this.page.locator('#product-1 .cart_total_price');



    }

    async SurvolerUnProduit(): Promise<void> {
        await this.firstProduit.hover();

    }

    async clickAddToCard(): Promise<void> {

        await this.addToCards.click();


    }

    async clickViewCard(): Promise<void> {

        await this.viewIteamBtn.click();
    }


    async getIdProduit(): Promise<string | null> {
        return await this.panierProduit.getAttribute('id');
    }

    async getPrixProduit(): Promise<string> {
        return await this.prixProduit.textContent() ?? '';
    }

    async getPrixPanier(): Promise<string> {
        return await this.prixPanier.textContent() ?? '';
    }

    async clickAddToCard2(): Promise<void> {

        await this.addToCartButton2.click();



    }
    async getPrixProduit2(): Promise<string> {
        return await this.prixProduit2.textContent() ?? '';
    }


    async definirQuantite(quantite: number): Promise<string> {
    await this.quantityInput.fill(quantite.toString());

    return this.quantityInput.inputValue();
}

async getPrixTotal(): Promise<string> {
    return await this.prixTotal.textContent() ?? '';
}


}
