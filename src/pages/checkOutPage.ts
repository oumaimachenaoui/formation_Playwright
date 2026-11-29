import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "./basePage";
import { config } from "../../config/confiLoader";


export class checkOutPage extends BasePage {


    readonly proccedBtn: Locator;
    readonly addressDetails: Locator;
    readonly totalPrice: Locator;
    readonly commentaireInput: Locator;
    readonly placeOrderBtn: Locator
    //pay page
    readonly paymentPage: Locator
    //Card info

    readonly nameOnCard: Locator;
    readonly cardNumber: Locator;
    readonly cvc: Locator;
    readonly expirationMonth: Locator;
    readonly expirationYear: Locator;
    readonly payButton: Locator;



    constructor(page: Page) {
        super(page);

        this.proccedBtn = this.page.locator('.btn.btn-default.check_out');
        this.addressDetails = this.page.locator('h2').filter({ hasText: 'Address Details' });
        this.totalPrice = this.page.locator('.cart_total_price');
        this.commentaireInput = this.page.locator('#ordermsg');
        this.placeOrderBtn = this.page.locator('a[href="/payment"]');

        //Paiemment page

        this.paymentPage = this.page.locator('input[name="name_on_card"]');
        //Card Informations
        this.nameOnCard = this.page.locator('input[name="name_on_card"]');
        this.cardNumber = this.page.locator('input[name="card_number"]');
        this.cvc = this.page.locator("input[placeholder=''ex. 311'");
        this.expirationMonth = this.page.locator('');
        this.expirationYear = this.page.locator('');
        this.payButton = this.page.locator('');


    }


    async ClickBtnProcced(): Promise<void> {
        await this.proccedBtn.click();
    }




    async GetTotalePrix(): Promise<string> {
        return await this.totalPrice.textContent() ?? '';
    }


    async enterCommentaire(message: string): Promise<void> {
        return await this.commentaireInput.fill(message);
    }


    async clickPlaceOrder(): Promise<void> {
        await this.placeOrderBtn.click();
    }


    async fillInformationPaiement(): Promise<void> {
        await this.nameOnCard.fill(config.payment.cardName);
        await this.cardNumber.fill(config.payment.cardNumber)
        await this.cvc.fill(config.payment.CVC);
        await this.expirationMonth.fill(config.payment.expiryMonth)
        await this.expirationYear.fill(config.payment.expiryYear)





        /*   await this.nameOnCard.fill(process.env.NAME_CARD||'');
      await this.cardNumber.fill(process.env.CARD_NUMBER||'');
      await this.cvc.fill(process.env.CVC||'');
      await this.expirationMonth.fill(process.env.MONTH||'');
      await this.expirationYear.fill(process.env.YEAR||'');*/



    }

    async confirmationDuPayment(): Promise<void> {
        await this.payButton.click();
    }

}