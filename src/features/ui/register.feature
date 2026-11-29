@register
Feature: Inscription utilisateur
  En tant que nouvel utilisateur, je veux accéder au formulaire de création de compte

  Scenario: Créer un compte utilisateur
    Given je suis sur la page d'inscription
    When je saisis mon nom et une adresse email unique
    And je valide le formulaire d'inscription
    Then le formulaire des informations du compte est affiché
    When je complète le formulaire des informations du compte
    And je crée le compte
    Then la confirmation de création du compte est affichée

  Scenario Outline: Refuser une inscription avec un email invalide
    Given je suis sur la page d'inscription
    When je saisis le nom "Utilisateur test" et l'email "<email>"
    And je valide le formulaire d'inscription
    Then l'email d'inscription est invalide
    And je reste sur la page d'inscription

    Examples:
      | email           |
      | adresse-invalide |
      | utilisateur@     |
