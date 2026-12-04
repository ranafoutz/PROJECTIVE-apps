# Projective — Lanceur

Page d'accueil fond vert qui regroupe les raccourcis des apps Projective et de leurs modules.

- **Clic** sur une vignette : ouvre l'app dans un nouvel onglet.
- **Clé à molette** (en bas à gauche, code PIN) : mode édition. Clic sur un médaillon = le modifier.
- **+** sous un groupe (en mode édition) : ajouter un module.
- Exporter / Importer / Réinitialiser : en mode édition, à côté de la clé.

## Hébergement
Site statique, sans build : `index.html` + `img/`.
Cloudflare Pages → Connect to Git → ce dépôt → Framework preset : *None*, Build command : vide, Output directory : `/`.

## Partage de la config (Supabase, optionnel)
1. Exécuter `supabase.sql` dans le projet Supabase.
2. Renseigner `SB_URL` et `SB_KEY` (clé publique) en haut du script de `index.html`.
Sans ça, les modifications restent dans le navigateur.

## Icônes et aperçus
- Favicon, icône PWA, raccourci bureau / écran d'accueil : visuel Stacking (`icons/`, `favicon.ico`, `manifest.webmanifest`).
- Aperçu WhatsApp / réseaux sociaux : `icons/og-image.png` (1200×630).
  ⚠️ Dans `index.html`, remplacer `OG_URL` par l'adresse définitive du site (ex. `https://apps.mondomaine.fr`) : WhatsApp exige une adresse complète.
