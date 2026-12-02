# AIRVOLT — site vitrine

Site statique (HTML/CSS/JS, sans framework) conforme au cahier des charges de refonte.

## Pages

| Page | Fichier |
|---|---|
| Accueil (avec la section Urgence) | `index.html` |
| Climatisation (offre monosplit + forfaits d'entretien) | `climatisation.html` |
| Électricité générale | `electricite.html` |
| Pompes à chaleur | `pompes-a-chaleur.html` |
| Photovoltaïque | `photovoltaique.html` |
| Professionnels | `professionnels.html` |
| Contact / Demande de devis | `contact.html` |

## Structure

- `assets/css/style.css` : feuille de style unique (couleurs, typographie, boutons, cartes)
- `assets/js/main.js` : menu mobile + envoi du formulaire de devis via EmailJS
- `assets/img/` : photos optimisées (WebP)
- `_headers` / `_redirects` : en-têtes et redirections des anciennes adresses (Netlify / Cloudflare Pages)

Les boutons « Demander un devis » peuvent pré-remplir la prestation : `contact.html?prestation=climatisation#devis`
(clés : `climatisation`, `entretien-climatisation`, `electricite`, `pompe-a-chaleur`, `photovoltaique`, `professionnel`).

## Cache

Les pages HTML, le CSS et le JS ne sont pas mis en cache longtemps (voir `_headers`).
Après une modification de `style.css` ou `main.js`, augmenter le numéro `?v=` dans les 7 pages HTML.

## Règles de contenu à respecter

- Le mot « dépannage » n'apparaît que dans la section Urgence de l'accueil.
- Chaque prix est accompagné de ses conditions.
- Aucune certification, aide financière ou avis client présenté sans vérification.

## Lancer en local

```bash
python -m http.server 8000
```
