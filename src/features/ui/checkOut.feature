@checkOut
Feature: Process de commande
En tant q'utilisatuer je veux pouvoir ajouté des produits a mon panier
#authentification

  Background:
    Given je suis sur la page de connexion
    When je saisis l'email
    And je saisis le mot de passe
    And je clique sur le button de connexion
    Then je devrais etre connecté avec succès et voir mon nom "Logged in as"
    When je clique sur le button products
# ajout produit au panier
    When je survole le premier produit
    And je clique sur le button Add to card du premier produit
    Then un prop-up de confirmation d'ajout devrait s'afficher
    Then je clique sur  sur le lien View card
    Then je vérifie la page panier
    And mon panier devrait contenir 1 produit
    And je devrais voir le produit dans le panier
    And le panier devarit afficher un prix valide
    #checkoUT 

  @paiement
  Scenario: parcours de checkOut
    When je clique sur le button Proceed To Checkout
    #adress details
    Then je devrais voir le recap de ma commande
    Then je devrais voir le totale de la commande finale
    #place Order
    When je saisis le commantaire "commande de test"
    And je clique sur le button place order
    #Paiement
    Then je devrais etre sur la page de paiement
    When je saisis mes informations de ma carte bancaire
    And je confirme le paiement
    #confirmation de paiement
    Then je devrais voir la confirmation de commande
    And le message de confiration devrais avoir "Congratulations"
