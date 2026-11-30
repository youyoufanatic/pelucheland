# Backend : origine et modifications

Ce dossier est une **copie** du backend écrit par l'équipe backend du projet :
<https://github.com/rryyyymmmmmmmm/OnlineShopAssignementBackend>

Il est copié ici pour que tout le projet (front + back + infrastructure) puisse être cloné et testé
d'un seul coup. Seules les modifications ci-dessous ont été faites ; elles sont aussi à reporter
dans le dépôt d'origine.

## 1. Correctif : aucune commande ne pouvait être passée

`Repositories/OrderRepository.cs`, dans `CreateOrderAsync` :

```csharp
// AVANT : erreur MySqlException "Parameter '@Id' must be defined" → HTTP 500 à chaque commande
new { item.ProductId },
// APRÈS
new { Id = item.ProductId },
```

La requête SQL `SELECT * FROM Products WHERE Id = @Id FOR UPDATE` attend un paramètre `@Id`,
mais recevait un paramètre nommé `ProductId`. La transaction était annulée : aucune donnée
abîmée, mais aucune commande possible.

## 2. Robustesse : création du compte admin au démarrage

`Program.cs` : la création du compte `admin` est faite **en arrière-plan** et **réessayée pendant
~2 minutes**. Avant, si la base n'était pas encore prête (ou en lecture seule pendant une bascule)
au démarrage du serveur, le compte admin n'était jamais créé et la connexion `admin / admin`
échouait.

## 3. Déploiement

Installation sur les serveurs d'application Proxmox (app1, app2, app3) :
voir [`../infra/app/install-backend.sh`](../infra/app/install-backend.sh).
