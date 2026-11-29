@produit
Feature: gestion des produits
en tant que 'utilisatuer je veux pouvoir consulter la liste des produits afin de trouver un article à acheter 

  Background:
    Given je suis sur la page de connexion
    When je saisis l'email
    And je saisis le mot de passe
    And je clique sur le button de connexion
    Then je devrais etre connecté avec succès et voir mon nom "Logged in as"
    When je clique sur le button products

  @afficherListe
  Scenario: Afficher la liste des produits
    Then je devaris voir la liste des produits
    Then le nombre des produits affichés devrait étre supérieur à 0

  @recherchePtoduit
  Scenario Outline: recherche d'un produit par nom
    When je recherche le produit "<nomProduit>"
    Then je devrais voir sur ma recherche
    And chaque resultat devrait contenir le mot "<nomProduit>"

    Examples:
      | nomProduit |
      | Blue       |

@afficherProduit
Scenario: afficher details d'un produit 
When je clique sur le premeir produit
Then je devaris voir le nom du produit 
Then je devaris voir le prix de produit 
Then je devaris voir la description de produit 
