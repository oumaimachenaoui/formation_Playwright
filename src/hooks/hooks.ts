
import { After, AfterAll, Before, BeforeAll, setDefaultTimeout, Status } from "@cucumber/cucumber";
import { Browser, BrowserContext, chromium } from "@playwright/test";
import * as fs from "fs";

import { pageFixture } from "../support/pageFixture";
import { ProduitPage } from "../pages/produitPage";
import { PanierPage } from "../pages/panierPage";
import { checkOutPage } from "../pages/checkOutPage";
import { RegisterPage } from "../pages/registerPage";

// Instances partagées pendant toute la durée de la suite Cucumber.
let browser: Browser;
let context: BrowserContext;

// Définir le délai d'attente maximal par défaut pour les étapes Cucumber.
setDefaultTimeout(60000);

BeforeAll(async function () {
    // Ouvrir une seule fois l'instance Chromium avant tous les scénarios.
    browser = await chromium.launch({ headless: false });
    console.log('navigateur lancé');
});

Before(async function () {
    // Créer un contexte isolé pour chaque scénario avec enregistrement vidéo.
    context = await browser.newContext({
        recordVideo: {
            dir: './rapports/videos/',
            size: { width: 1280, height: 720 }
        }
    });

    // Ouvrir une nouvelle page et l'exposer aux étapes Cucumber.
    pageFixture.page = await context.newPage();
    pageFixture.page.setDefaultNavigationTimeout(30000);

    // Initialiser les objets Page utilisés par les étapes du scénario.
    pageFixture.produitPage = new ProduitPage(pageFixture.page);
    pageFixture.panierPage = new PanierPage(pageFixture.page);
    pageFixture.checkOutPage = new checkOutPage(pageFixture.page);
    pageFixture.registerPage = new RegisterPage(pageFixture.page);
});

After(async function ({ pickle, result }) {
    // Générer une capture d'écran si le scénario échoue.
    if (result?.status === Status.FAILED) {
        const image = await pageFixture.page.screenshot({
            path: `./rapports/screenshots/${pickle.name}.png`,
            type: 'png'
        });

        // Joindre la capture d'écran au rapport Cucumber.
        await this.attach(image, 'image/png');
    }

    // Récupérer l'objet vidéo avant la fermeture de la page.
    const video = pageFixture.page.video();

    // Fermer la page puis son contexte associé.
    await pageFixture.page.close();
    await context.close();

    // Lire et joindre la vidéo au rapport uniquement si le scénario échoue.
    if (result?.status === Status.FAILED && video) {
        const videoPath = await video.path();
        const videoBuffer = fs.readFileSync(videoPath);
        await this.attach(videoBuffer, 'video/webm');
    }
});

AfterAll(async function () {
    // Fermer Chromium après l'exécution de tous les scénarios.
    await browser.close();
});
