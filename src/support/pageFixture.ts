import { Page } from "@playwright/test"
import { LoginPage } from "../pages/connexionPage";
import { ProduitPage } from "../pages/produitPage";
import { PanierPage } from "../pages/panierPage";
import { RegisterPage } from "../pages/registerPage";


export const pageFixture = {
  // @ts-ignore
  page: undefined as Page,
  // @ts-ignore
  produitPage: undefined as ProduitPage,
    // @ts-ignore
  panierPage: undefined as PanierPage,
   // @ts-ignore
  checkOutPage: undefined as checkOutPage,
  // @ts-ignore
  registerPage: undefined as RegisterPage,

};