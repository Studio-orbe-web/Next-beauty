# Next Beauty — Site vitrine

Site vitrine (statique) pour la marque de soins visage **Next Beauty**.
DA sombre & premium : noir profond, grille subtile, accents rose poudré et or.
Panier fonctionnel côté navigateur.

## Contenu du dossier

```
index.html            Page d'accueil (hero, produits, histoire, newsletter)
boutique.html         La boutique (liste des produits)
coffret.html          Fiche produit — Le Coffret Next Beauty (produit unique)
panier.html           Panier
cgv.html              Conditions Générales de Vente
mentions-legales.html Mentions légales
livraison.html        Politique d'expédition
retours.html          Politique de retour
confidentialite.html  Politique de confidentialité (RGPD)
css/style.css         Design du site
js/cart.js            Panier (ajout / suppression / total, mémorisé dans le navigateur)
images/               Vos visuels + logos (voir images/LISEZ-MOI.txt)
CNAME                 Domaine personnalisé pour GitHub Pages
```

## Mise en ligne sur GitHub Pages

1. Le dépôt GitHub doit être **public** (Pages ne marche pas en privé sur le plan gratuit).
2. Envoyez **tout le contenu de ce dossier** à la racine du dépôt
   (`index.html` directement à la racine, pas dans un sous-dossier).
3. Settings → Pages → branche `main`, dossier `/ (root)` → Save.
4. Le fichier `CNAME` branche automatiquement nxs-rsrch-prte-334.com.
5. Le DNS est déjà configuré chez Namecheap (4 A records + CNAME www).
6. Cochez **Enforce HTTPS** une fois le certificat émis.

Aucune base de données ni serveur particulier n'est nécessaire : c'est un
site 100 % statique.

## À personnaliser avant publication

- **Visuel du coffret** : `images/pack.jpg` (16:9), `images/pack-detail.jpg`, `images/pack-square.jpg`.
- **Infos légales** : la SARL Next Beauty, le SIREN 453 294 258 et la TVA
  FR 16 453 294 258 sont déjà renseignés dans `mentions-legales.html` et `cgv.html`.
- **Prix / nom / description du coffret** : modifiables dans `js/cart.js` (objet `NB_PRODUCTS`) et dans `coffret.html`.
- **Frais de port / seuil de livraison offerte** : en haut de `js/cart.js`
  (`NB_SHIPPING_COST`, `NB_SHIPPING_THRESHOLD`).
- **E-mail de contact** : `contact@nxs-rsrch-prte-334.com` (à créer chez votre
  hébergeur ou remplacer partout par votre adresse).

## Note sur le panier

Le site est une **vitrine** : le panier fonctionne (ajout, quantités, total,
mémorisation) mais il n'y a pas encore de paiement en ligne réel. Le bouton
« Passer la commande » affiche un message. Pour encaisser des paiements, il
faudra brancher une solution (Stripe, PayPal, etc.) — n'hésitez pas à le
demander.
