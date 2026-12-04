# Projective — Lanceur

Page d'accueil fond vert qui regroupe les raccourcis des apps Projective et de leurs modules.

- **Clic** sur une vignette : ouvre l'app dans un nouvel onglet.
- **Appui long 15 s** (barre de progression visible à partir de 3 s) : modifier le titre, le lien et l'image.
- **+** sous un groupe : ajouter un module.
- Exporter / Importer / Réinitialiser : en bas à gauche.

## Hébergement
Site statique, sans build : `index.html` + `img/`.
Cloudflare Pages → Connect to Git → ce dépôt → Framework preset : *None*, Build command : vide, Output directory : `/`.

## Partage de la config (Supabase, optionnel)
1. Exécuter `supabase.sql` dans le projet Supabase.
2. Renseigner `SB_URL` et `SB_KEY` (clé publique) en haut du script de `index.html`.
Sans ça, les modifications restent dans le navigateur.
