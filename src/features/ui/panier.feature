@panier
Feature: Gestion du panier
En tant q'utilisatuer je veux pouvoir ajouté des produits a mon panier

  Background:
    Given je suis sur la page de connexion
    When je saisis l'email
    And je saisis le mot de passe
    And je clique sur le button de connexion
    Then je devrais etre connecté avec succès et voir mon nom "Logged in as"
    When je clique sur le button products

  @ajouterPanier
  Scenario: ajouter un produit depuis la liste
    When je survole le premier produit
    And je clique sur le button Add to card du premier produit
    Then un prop-up de confirmation d'ajout devrait s'afficher
    Then je clique sur  sur le lien View card
    Then je vérifie la page panier
    And mon panier devrait contenir 1 produit
    And je devrais voir le produit dans le panier
    And le panier devarit afficher un prix valide

  @ajouterfromDetails
  Scenario: Ajouter un produit depuis la page détails
    When je clique sur le premeir produit
    Then je devaris voir le nom du produit
    Then je devaris voir le prix de produit
    Then je devaris voir la description de produit


    And je clique sur Add to cards
    Then un prop-up de confirmation d'ajout devrait s'afficher
    Then je clique sur  sur le lien View card
    Then je vérifie la page panier
    And mon panier devrait contenir 1 produit
    And je devrais voir le produit dans le panier
    And le panier devarit afficher un prix conforme


  @changerLaQuantitéAPartirdeLaPageDetails
  Scenario: Ajouter un produit depuis la page détails avec quantité
    When je clique sur le premeir produit
    Then je devaris voir le nom du produit
    Then je devaris voir le prix de produit
    Then je devaris voir la description de produit

When je definie la quantité a ajouté 4
    And je clique sur Add to cards
    Then un prop-up de confirmation d'ajout devrait s'afficher
    Then je clique sur  sur le lien View card
    Then je vérifie la page panier
    And mon panier devrait contenir 1 produit
    And je devrais voir le produit dans le panier
    And le panier devarit afficher un prix conforme
    And le prix totale devarit correspondre au prix unitaire multiplié par 4 