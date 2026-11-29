import * as fs from 'fs';
import * as path from 'path';
import * as yaml from 'js-yaml'


interface paymentConfig {
    cardName: string;
    cardNumber: string;
    CVC: string
    expiryMonth: string
    expiryYear: string;

}

export interface appConfig {
    payment: paymentConfig;
    //fonction de chargement 
}
function loadConfig(): appConfig {

    //construre le chemin vres config.yaml
    const configPath = path.resolve(__dirname, 'config.yaml');

    //lire le fichier yaml 
    const fileContent = fs.readFileSync(configPath, 'utf-8');

    //parser le fichier yaml en objet javaScript
    const yamlData = yaml.load(fileContent) as any;
    return { payment: yamlData.payment }
}

export const config = loadConfig();

