# La Hulotte — Site de gîte (Next.js + Tailwind)

MVP prêt à déployer sur **Vercel**. Paiement Stripe et synchro iCal (Airbnb/Booking) seront ajoutés en étape 2.

## Déploiement Vercel (recommandé)
1. Créez un compte sur https://vercel.com (utilisez `lahulotte@gmail.com`).
2. Cliquez sur **Add New… > Project > Import** et glissez-déposez ce dossier (ou uploadez le ZIP).
3. Laissez les options par défaut (framework détecté : Next.js).

## DNS OVH (après déploiement)
- `gîtelahulotte.fr` → A → `76.76.21.21`
- `www.gîtelahulotte.fr` → CNAME → `cname.vercel-dns.com`

Dans Vercel : *Settings > Domains* → ajouter `gîtelahulotte.fr` et `www.gîtelahulotte.fr` puis **Verify**.

## Configuration
- Email de contact : `SITE.email` dans `app/page.js` (actuellement `gitelahulotte82@gmail.com`).
- Tarifs : `SITE.nightlyLow`, `SITE.nightlyHigh`, `SITE.highSeason`, `SITE.depositRate`.
- Textes légaux : `app/mentions-legales/page.js`, `app/cgv/page.js`, `app/confidentialite/page.js`.

## Étape 2 (à venir)
- **Stripe Checkout** (acompte 30%). 
- **Import iCal** (Airbnb/Booking) et export iCal du site.
