# Projective — Lanceur

Page d'accueil fond vert qui regroupe les raccourcis des apps Projective et de leurs modules.

- **Clic** sur une vignette : ouvre l'app dans un nouvel onglet.
- **Clé à molette** (en bas à gauche, code PIN) : mode édition. Clic sur un médaillon = le modifier.
- **+** sous un groupe (en mode édition) : ajouter un module.
- Exporter / Importer / Réinitialiser : en mode édition, à côté de la clé.

## Hébergement
Site statique, sans build : `index.html` + `img/`.
Cloudflare Pages → Connect to Git → ce dépôt → Framework preset : *None*, Build command : vide, Output directory : `/`.

## Partage de la config (Supabase)
Branché sur le projet Supabase « Projective » (`ghwmleyulgkfeyyubisj`), table `lanceur_config` (voir `supabase.sql`).
Les modifications sont partagées entre tous les appareils ; au chargement, la page attend la version partagée (1,5 s max) avant de s'afficher.
Pour changer de projet : modifier `SB_URL` et `SB_KEY` (clé publique) en haut du script de `index.html`.

## Icônes et aperçus
- Favicon, icône PWA, raccourci bureau / écran d'accueil : visuel Stacking (`icons/`, `favicon.ico`, `manifest.webmanifest`).
- Aperçu WhatsApp / réseaux sociaux : `icons/og-image.png` (1200×630).
  L'adresse du site (`https://apps.projective.dev`) est écrite en dur dans les balises d'aperçu de `index.html` : WhatsApp exige une adresse complète.
