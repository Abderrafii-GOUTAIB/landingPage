# 🛍️ Liomet Lenses — Guide Commandes Landing Page

> Référence complète pour la configuration PrestaShop, le workflow de traitement et le flux technique.

---

## ⚙️ Configuration PrestaShop

| Paramètre | Valeur |
|-----------|--------|
| 🌐 **URL store** | `http://liometlenses.ma` |
| 🔑 **API Key** | `Z13LB65NLHKYWHXE8R6YF2ERF4ZB1PPF` |
| 📦 **Produit landing page** | ID `162` — *Liomet Lenses* *(visibilité : Nulle part)* |
| 🚚 **Transporteur** | ID `33` — *Livraison* |
| 💳 **Module paiement** | `ps_cashondelivery` |
| 📋 **Statut initial** | ID `12` — *Paiement à distance accepté* |
| 👤 **Client de secours** | `PS_LP_CUSTOMER_ID = 1` |
| 📍 **Adresse de secours** | `PS_LP_ADDRESS_ID = 7` *(Maroc)* |

### 🗝️ Variables d'environnement

> À configurer dans `.env.local` **et** dans les variables Vercel.

```env
PRESTASHOP_URL=http://liometlenses.ma
PRESTASHOP_API_KEY=Z13LB65NLHKYWHXE8R6YF2ERF4ZB1PPF
PS_CURRENCY_ID=1
PS_LANG_ID=1
PS_COUNTRY_ID=110
PS_COD_STATE_ID=12
PS_LP_CUSTOMER_ID=1
PS_LP_ADDRESS_ID=7
```

---

## 🎨 Statuts personnalisés Landing Page

> Créés dans **Paramètres → Statuts des commandes** pour isoler visuellement les commandes landing page.

| Statut | ID | Couleur | Signification |
|--------|----|---------|---------------|
| 🟣 **Landing Page - En attente** | `20` | `#6366f1` | Commande reçue, client pas encore contacté |
| 🟠 **Landing Page - En cours** | `21` | `#FF8C00` | Client confirmé, commande en préparation |
| 🟢 **Landing Page - Livré** | `22` | `#34A853` | Colis remis et reçu par le client ✅ |
| 🔴 **Landing Page - Annulé** | `23` | `#C0392B` | Refus ou client injoignable ❌ |

---

## 🔄 Workflow de traitement

```
📥  Commande créée par l'API
         │
         ▼
🔵  Paiement à distance accepté  (statut automatique — ID 12)
         │  changer manuellement dès réception
         ▼
🟣  Landing Page - En attente    → appeler le client
         │  après confirmation
         ▼
🟠  Landing Page - En cours      → emballer et préparer
         │
         ├──────────────────────────┐
         ▼                          ▼
🟢  Landing Page - Livré    🔴  Landing Page - Annulé
    colis reçu ✅                refus / injoignable ❌
```

---

## 🔍 Reconnaître une commande landing page

Chaque commande contient une **note interne** automatique :

```
🛍 Landing Page · عرض قطعتين — طبية
👤 Fatima Zahra — 0612345678
📍 123 Rue Hassan II, Casablanca
🎨 La Gray  /  Pixie Green
```

### 🔎 Filtrer dans le back-office

**Commandes → Commandes** → utiliser les filtres :

| Filtre | Valeur |
|--------|--------|
| 📦 **Produit** | `Liomet` |
| 📋 **Statut** | `Landing Page - En attente` |

---

## 🎯 Flux technique

```
👩  Client remplit le formulaire
         │
         ▼
📡  POST /api/checkout  (Next.js → Vercel)
         │
         ├─ 1️⃣  Création client PS (vrai nom)
         ├─ 2️⃣  Création panier PS
         │       → produit 162 + couleur choisie
         │       → adresse de secours ID 7
         ├─ 3️⃣  Création commande PS
         │       → module : ps_cashondelivery
         │       → statut : ID 12
         │       → note : 🛍 Landing Page · [détails]
         ├─ 4️⃣  ✅ Client voit le modal succès
         └─ 5️⃣  after() → vraie adresse créée dans PS
```

---

## 🎨 Combinaisons couleurs → IDs PrestaShop

| Couleur | ID | Couleur | ID |
|---------|----|---------|-----|
| Hazel | `452` | La Gray | `457` |
| Blue | `453` | Liomet | `458` |
| Grey | `454` | Morengo | `459` |
| Marron | `455` | Candy Brown | `460` |
| Honey | `456` | Pixie Green | `461` |
| Pixie Bleu | `462` | Spanish Gray | `463` |
| Diva Green | `464` | Nutella | `465` |
| Lemon | `466` | Pale Gray | `467` |

> ⚠️ **Stock de chaque combinaison : `9999`** — ne jamais laisser tomber à 0.

---

## 💰 Prix de référence

| Offre | Type | Prix |
|-------|------|:----:|
| قطعة واحدة — 1 paire | Cosmétique | **349 dh** |
| قطعة واحدة — 1 paire | Médicale (+100) | **449 dh** |
| عرض قطعتين — 2 paires | Cosmétique | **549 dh** |
| عرض قطعتين — 2 paires | Médicale (+100) | **649 dh** |

---

## 🔐 Permissions API Webservice

> **Paramètres avancés → Webservice → votre clé**

| Ressource | GET | POST | PUT |
|-----------|:---:|:----:|:---:|
| `addresses` | ✅ | ✅ | ✅ |
| `carts` | ✅ | ✅ | ✅ |
| `customers` | ✅ | ✅ | ✅ |
| `orders` | ✅ | ✅ | ✅ |
| `order_histories` | ✅ | ✅ | ✅ |
| `order_states` | ✅ | — | — |
| `combinations` | ✅ | — | — |
| `stock_availables` | ✅ | — | ✅ |