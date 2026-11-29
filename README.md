# Formation Playwright BDD

Projet d'automatisation de tests web et API avec **Playwright**, **Cucumber.js** et **TypeScript**. Les scénarios sont écrits en Gherkin et exécutés contre le site Automation Exercise.

## Fonctionnalités couvertes

- **Interface web** : inscription valide et rejet d'e-mails invalides, connexion valide et invalide, consultation et recherche de produits, panier et parcours de commande.
- **API** : scénarios de création, lecture, mise à jour et suppression de comptes.
- **Rapports** : rapports Cucumber au format HTML et JSON, ainsi que résultats Allure. En cas d'échec UI, les hooks peuvent joindre une capture d'écran et une vidéo au scénario.

## Prérequis

- Node.js et npm
- Chromium installé pour Playwright
- Allure Commandline, uniquement pour générer et ouvrir les rapports Allure
- Un compte de test valide sur le site cible pour les scénarios UI concernés

## Installation

À la racine du projet, installer les dépendances et le navigateur Playwright :

```bash
npm ci
npx playwright install chromium
```

Créer un fichier `.env` à la racine avec les paramètres utilisés par les tests de connexion :

```dotenv
BASE_URL=https://automationexercise.com
EMAIL=adresse-du-compte-de-test
PASSWORD=mot-de-passe-du-compte-de-test
```

Les données de paiement sont lues depuis `config/config.yaml`. Utiliser uniquement des données de test adaptées à l'environnement ciblé et ne pas enregistrer de vrais identifiants, mots de passe ou données de carte dans le dépôt.

## Exécution des tests

```bash
# Suite sélectionnée par défaut dans cucumber.config.js (tag @apiCompte)
npm test

# Vérifier la découverte des scénarios et des steps sans exécuter les actions
npm run test:dry

# Exécuter les scénarios UI par tag
npx cucumber-js --config cucumber.config.js --tags "@connexion"
npx cucumber-js --config cucumber.config.js --tags "@produit"
npx cucumber-js --config cucumber.config.js --tags "@panier"
npx cucumber-js --config cucumber.config.js --tags "@checkOut"
```

Le tag par défaut de `cucumber.config.js` est `@apiCompte`, donc `npm test` sélectionne actuellement les scénarios API. Les scénarios UI utilisent les tags indiqués dans leurs fichiers `.feature`.

## Rapports

Chaque exécution Cucumber configurée produit notamment :

- `rapports/cucumber-report.html`
- `rapports/cucumber-report.json`
- les résultats Allure dans `allure-results/`

Pour générer puis ouvrir un rapport Allure horodaté :

```bash
npm run report
```

Cette commande nécessite que `allure` soit disponible dans le terminal. Pour supprimer les fichiers de résultats et rapports Allure :

```bash
npm run clean
```

## Organisation du projet

```text
config/                 Configuration YAML et chargeur TypeScript
scripts/                Script de génération des rapports Allure
src/
  api/                  Client API des comptes
  features/
    api/                Scénarios Gherkin API
    ui/                 Scénarios Gherkin de l'interface
  hooks/                Initialisation et nettoyage Cucumber/Playwright
  pages/                Page Objects et interactions avec l'interface
  steps/
    api/                Définitions des steps API
    ui/                 Définitions des steps UI
  support/              Fixtures partagées entre les steps
rapports/               Rapports Cucumber, captures d'écran et vidéos
```

Les hooks de `src/hooks/hooks.ts` lancent Chromium avant la suite et créent une page/context Playwright par scénario UI. Les définitions de steps relient les phrases Gherkin aux Page Objects dans `src/pages/` ou au client API dans `src/api/`.

## Configuration et sécurité

- `BASE_URL`, `EMAIL` et `PASSWORD` sont lus depuis `.env` par `src/pages/connexionPage.ts`.
- Les paramètres de paiement sont chargés depuis `config/config.yaml` par `config/confiLoader.ts`.
- Le scénario d'inscription crée un compte de test avec une adresse e-mail générée à chaque exécution.
- Ne pas committer `.env` ni de secrets ou de données de paiement réelles. Préférer des variables d'environnement et des comptes dédiés aux tests.
- Le navigateur est lancé avec interface visible (`headless: false`) dans les hooks UI.
