# Guide : Gestion des commandes Landing Page – PrestaShop

## 1. Accéder aux commandes

**Ventes → Commandes → Commandes**

---

## 2. Les statuts Landing Page

Chaque commande LP possède un statut dédié (violet) pour la distinguer des commandes boutique.

| Statut | Couleur | Action |
|---|---|---|
| **Landing Page - En attente** | Violet | Nouvelle commande reçue — à traiter |
| **Landing Page - En cours** | Orange | Confirmée, en préparation ou expédiée |
| **Landing Page - Livré** | Vert | Remise au client avec succès |
| **Landing Page - Annulé** | Rouge | Refus client ou injoignable |

---

## 3. Filtrer les commandes LP

### Méthode 1 — Par statut (recommandée)

Dans le tableau des commandes, colonne **"État"** → sélectionner un statut LP dans le menu déroulant → cliquer **Rechercher**.

> Fonctionne même après livraison : les commandes LP gardent toujours un statut LP.

### Méthode 2 — Recherche rapide

Taper **"Landing Page"** dans la barre de recherche en haut → toutes les commandes LP s'affichent quel que soit leur statut.

---

## 4. Workflow recommandé

```
Commande reçue  →  Landing Page - En attente  (automatique)
Vous confirmez  →  Landing Page - En cours
Colis expédié   →  Landing Page - En cours
Livré           →  Landing Page - Livré
Refus client    →  Landing Page - Annulé
```

**Pour changer le statut :**
1. Ouvrir la commande
2. Section **"État"** → choisir le nouveau statut LP
3. Cliquer **"Mettre à jour l'état"**

---

## 5. Informations client dans chaque commande LP

Le **commentaire privé** contient toutes les infos :

```
🛍 Landing Page · [Offre choisie]
👤 [Nom complet]
📞 [Téléphone]
📍 [Adresse], [Ville]
🎨 [Couleur(s) de lentilles]
```

---

## 6. LP vs commandes boutique

| | Landing Page | Boutique |
|---|---|---|
| Statut | Violet → Orange → Vert LP | Couleurs standards PS |
| Paiement | À la livraison | Variable |
| Client | Créé automatiquement | Compte existant |
| Détails | Dans le commentaire privé | Dans le profil client |
| Filtre | "Landing Page" dans la recherche | Filtres standards PS |
