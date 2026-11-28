# issam.yayaoui.com

🌐 https://issam.yayaoui.com

Mon site et mon CV. Tout ce qui est poussé sur `main` est en ligne environ 1 minute plus tard
(Cloudflare Workers Builds).

## Ce qu'il y a dans ce dépôt

| Fichier | Rôle |
|---|---|
| `public/index.html` | La page du site |
| `public/Issam_Yayaoui_CV.pdf` | Le CV téléchargeable depuis le site |
| `cv/cv.html` | La source du CV (c'est elle qu'on modifie, pas la PDF) |
| `scripts/cv-pdf.mjs` | Fabrique la PDF à partir de `cv/cv.html` |
| `public/404.html`, `robots.txt`, `sitemap.xml` | Page « introuvable » et fichiers pour Google |
| `public/_headers`, `wrangler.json` | En-têtes de sécurité et configuration Cloudflare (ne pas toucher) |

## Modifier le site

Sur github.com : ouvrir `public/index.html`, cliquer sur le crayon ✏️, changer le texte voulu
(Ctrl+F pour le trouver), puis « Commit changes ». Ne modifier que le texte entre les balises,
par exemple ce qui est entre `<li>` et `</li>`.

Pour ajouter un stage : dans la section `Parcours`, copier un bloc `<li> … </li>` entier, le
coller au-dessus des autres et changer les dates, le titre, l'entreprise et les lignes.

On peut aussi demander à un assistant (Copilot dans GitHub, ou Claude), par exemple :

> Dans public/index.html et cv/cv.html, ajoute mon stage de janvier 2027 chez X : « … ».
> Garde le même style.

## Mettre à jour le CV PDF

1. Modifier `cv/cv.html` (même principe que le site).
2. Sur un ordinateur avec Node.js et Chrome : `npm run cv:pdf`. La PDF de `public/` est refaite.
3. Vérifier qu'elle tient toujours sur **une page**, puis l'envoyer avec le reste.

La version avec mon téléphone et mon e-mail personnel se fabrique en même temps si le fichier
`cv/prive.json` existe (`{ "contact": "06 … · adresse@… · Béziers" }`). Ce fichier et le dossier
`cv/prive/` ne sont jamais envoyés sur GitHub : cette version, je la donne seulement directement
aux entreprises.

## Règles

- **Rien d'inventé** : chaque ligne doit pouvoir être expliquée en entretien, exemple à l'appui.
- **Pas de téléphone, d'adresse ni d'e-mail personnel** sur le site ou dans ce dépôt (il est
  public) : seulement `issam@yayaoui.com`.
- CV lisible par les logiciels de recrutement : une colonne, pas de tableau, pas de photo, une page.

## En cas d'erreur

Sur github.com, onglet « Commits » : ouvrir le dernier commit qui fonctionnait et cliquer
« Revert », ou demander à Namoussi.
