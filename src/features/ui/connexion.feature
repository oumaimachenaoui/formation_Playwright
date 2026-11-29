@connexion
Feature: authentification utilisateur
en tant qu'utilisateur enregistré je souhaite me connecter sur l'application ck

Background: 
Given je suis sur la page de connexion

  @connexionValide
  Scenario: connexion avec des identifiants valides
    
    When je saisis l'email
    And je saisis le mot de passe
    And je clique sur le button de connexion
    Then je devrais etre connecté avec succès et voir mon nom "Logged in as"

  @connexionInValide
  Scenario: connexion avec des identifiants invalides
    When je saisis l'email invalide "<email>"
    And je saisis le mot de passe invalide "<password>"
    And je clique sur le button de connexion
    Then je devrais voir le message d'erreur "<erreurAttendu>"

    Examples:
      | email                        | password | erreurAttendu                        |
      | oumayma.chenaoui@gmail.com   | P@ssw0rd    | Your email or password is incorrect! |
      | oumayma.chenaoui@gmail.com | Test | Your email or password is incorrect! |
      |                              |          | Veuillez renseigner ce champ.        |
