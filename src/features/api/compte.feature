
@apiCompte

Feature: gestion d'un compte utilisateur via apiCompte
 en tant que testeur automaticien je veux valider les operations CRUD via api
Background: 
Given  : l'API automation est disponible
 And un eamil unique est generer par testeur 
@create
 Scenario: créer un vouveau compte utilisateur 
 
 When je cree un compte avec avec les donnees generes
 Then le code de reponse devrait etre 201
 And le message de reponse devrait contenir "User created!"
 


 @read
 Scenario: recuperer les details d'un compte existant
 Given je cree un compte avec avec les donnees generes
 When je recupere les details d'un compte par eamil
 Then le code de reponse devrait etre 200
 And les details devraient contenir le nom de l'utilisateur

 @update
 Scenario: 
 When je cree un compte avec avec les donnees generes
 Then le code de reponse devrait etre 201
 And le message de reponse devrait contenir "User created!"
When je mets a jour les donnes du compte avec "update name"
Then le code de reponse devrait etre 200
Then le message de reponse devrait contenir "User updated!"


@delete
Scenario: supprimer un compte existant
When je cree un compte avec avec les donnees generes
 Then le code de reponse devrait etre 201
 And le message de reponse devrait contenir "User created!"
 When je supprime le compte
 Then le code de reponse devrait etre 200
Then le message de reponse devrait contenir "Account deleted!"