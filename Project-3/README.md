# diverPlast — site de démonstration

Site vitrine (une seule page) pour diverPlast, en HTML/CSS/JS pur — aucune installation nécessaire.

## Structure
```
diverplast/
├── index.html          → toute la structure et le texte du site
├── css/style.css        → tout le design (couleurs, polices, mise en page)
├── js/script.js         → menu mobile + formulaire de contact (démo)
└── assets/img/          → logo + photos produits
```

## Ouvrir le site dans VS Code
1. Ouvre le dossier `diverplast` dans VS Code (`Fichier > Ouvrir le dossier...`).
2. Installe l'extension **Live Server** (par Ritwick Dey) depuis l'onglet Extensions.
3. Clique droit sur `index.html` → **Open with Live Server**.
   Le site s'ouvre dans ton navigateur et se recharge automatiquement à chaque modification.

Alternative sans extension : double-clique simplement sur `index.html` pour l'ouvrir dans un navigateur.

## Ce qui est déjà fait
- Page d'accueil complète : hero, produits, savoir-faire, à propos, contact, footer.
- 6 produits pré-remplis à partir des photos fournies (tuyaux d'arrosage, tuyau tressé, tuyau gaz, ficelle agricole, chevilles, colliers de fixation).
- Design responsive (mobile, tablette, desktop).
- Formulaire de contact fonctionnel côté front (affiche une confirmation), **pas encore connecté** à un email ou un backend.

## Prochaines étapes possibles
- **Textes produits** : vérifier/compléter les descriptions, tailles, coloris, conditionnements réels.
- **Contact** : remplacer l'email/téléphone d'exemple par les vraies coordonnées dans `index.html` (section `#contact`).
- **Formulaire** : le connecter à un vrai service (ex. [Formspree](https://formspree.io), EmailJS, ou un petit backend) pour recevoir les demandes par email.
- **Nom de domaine + hébergement** : quand vous serez prêtes, des options simples et gratuites/peu chères existent (Netlify, Vercel, GitHub Pages) pour mettre le site en ligne.
- **Langues** : le site est en français seul pour l'instant ; une version anglaise pourra être ajoutée pour l'export.
- **Images** : les photos actuelles sont des photos "brutes" fournies — des photos produit plus soignées (fond neutre, meilleur éclairage) amélioreront beaucoup le rendu final.

## Modifier un produit
Chaque produit est un bloc `<article class="product-card">` dans `index.html`, dans la section `id="produits"`. Copie-colle un bloc entier pour ajouter un nouveau produit, ou modifie le texte/l'image d'un bloc existant.
