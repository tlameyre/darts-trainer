---
name: nouveau-mode
description: Ajouter un nouveau mode de jeu à Darts Trainer en 5 phases (cadrage, maquettes validées dans Claude Design, implémentation, vérification, mise à jour des docs), en réutilisant toujours l'existant. À utiliser dès que l'utilisateur veut intégrer un nouveau mode, une routine ou un exercice d'entraînement (ex. « j'ai trouvé un mode sur la Scolia », « ajoute le mode X »).
---

# Nouveau mode de jeu

Argument attendu : le nom du mode et la source des règles (URL, photo ou texte collé). Si la source est inaccessible depuis la session (réseau bloqué), demande le texte à l'utilisateur au lieu d'inventer les règles.

Travaille en 5 phases. **Ne passe jamais à la phase suivante sans validation explicite de l'utilisateur.** Ne modifie aucun fichier du repo avant la phase 3.

## Phase 1 : cadrage (plan mode, lecture seule)
1. Lis `CLAUDE.md` et le skill `dart-trainer-reglages`.
2. Récupère les règles exactes. Liste ce que la source ne définit pas et propose une valeur par défaut pour chaque point.
3. Repère le mode existant le plus proche (code et maquettes) et liste précisément ce que tu en reprends.
4. Écris un plan court dans le fichier de plan :
   - règles du mode, points indéfinis et défauts proposés ;
   - fichiers à créer ou modifier, en réutilisant l'existant (`SettingsLayout`, `GameLayout`, `DartPad`, `GameRecap`, `dbStore`, `badgeStore`, etc.) ;
   - étape de maquettes, implémentation, vérification, mise à jour des docs.
5. Pose les questions bloquantes en une seule fois, puis attends la validation.

## Phase 2 : maquettes dans Claude Design (avant tout code)
Artefact Design « Darts Trainer — Écrans » (retrouve-le avec `Artifact` action `list`, `type: "Design"`), page « Ecrans finaux » (`page-sknywb`).

1. Lis `project/canvas.json`, puis les écrans finaux du mode le plus proche comme modèles de structure :
   - réglages : `TacticsSetMobileDA`, `TacticsSetMobileDAInfo`, `TacticsSetTiersDesktop` ;
   - jeu : `WarmGameASaisie` (mobile) et `WarmGameADesktop-1amz-t3ow` (desktop) ;
   - fin de partie : `WarmEndHeroZoneColor` (mobile) et `WarmEndZonesTilesDesktop` (desktop).
2. Reprends à l'identique les gabarits, tokens, polices et icônes (réutilise les chemins SVG des fichiers existants). Une seule couleur de mode, proposée parmi celles qui ne sont pas déjà prises.
3. Crée un jeu d'écrans complet : réglages mobile (principe derrière l'info) + principe ouvert + desktop « tiers » ; jeu mobile et desktop pour chaque variante d'écran ; fin de partie mobile et desktop. Si le mode n'a aucun réglage, garde la structure des écrans de réglages avec les parties et les niveaux ou règles.
4. Place les nouveaux cadres dans une rangée libre de la page, sans recouvrir d'autres cadres. N'envoie `canvas.json` qu'en ajoutant tes entrées, tout le reste tel que lu.
5. Vérifie à la main qu'aucun bloc ne dépasse la largeur de sa colonne (score + badge, rangées de pastilles, grilles de stats), mobile et desktop.
6. Donne le lien et liste ce que tu as choisi à la place de l'utilisateur. **Arrête-toi et attends ses retours.** Itère jusqu'à validation. Pour répondre à un commentaire du canvas, réponds dans son fil avec l'outil de commentaires.

## Phase 3 : implémentation (après validation des maquettes)
1. Reprends exactement la structure des maquettes validées et le code des modes existants. Ne recrée aucun composant qui existe déjà : étends-le (prop, variante, tone) si nécessaire.
2. Respecte `CLAUDE.md` : Vue 3 `<script setup>`, Pinia en setup syntax, SCSS uniquement via variables et mixins de typographie, BEM, `AppButton` / `IconButton` / `AppIcon`, imports relatifs, requêtes Supabase dans `dbStore.js`, aucun code mort.
3. Ajoute le token de couleur de mode, l'entrée dans `gameModes.js`, les routes (`hideNav`), et toutes les intégrations des modes comparables (stats, accueil, activité, badges de sessions, profil).
4. Nouvelle table : ajoute le SQL dans `supabase_schema.sql` avec RLS sur `auth.uid()` et donne à l'utilisateur le SQL à exécuter.
5. Référence chaque nouvelle vue dans `src/views/DevView.vue` (lien, aperçu plein écran avec données fictives, bouton « Fermer » `dev__close-preview`).
6. Écris la logique de calcul dans un composable avec tests unitaires si un runner existe.

## Phase 4 : vérification
1. Build et lint, sans import ni variable inutilisés.
2. Parcours le mode complet sur `/dev`, mobile et desktop, et compare chaque écran à sa maquette.
3. Résume ce qui est fait, ce qui reste à faire côté utilisateur (SQL, déploiement) et les écarts avec les maquettes.

## Phase 5 : mise à jour des docs
1. **`CLAUDE.md`** : mets-le à jour s'il a changé quelque chose (nouveau store ou composable, nouvelle règle de layout, nouvelle table, nouveau composant partagé, liste des modes ou des onglets). Ne touche à rien si aucun changement n'est nécessaire.
2. **Skill `dart-trainer-reglages`** : il vit hors du repo (compte de l'utilisateur). Prépare la mise à jour sous forme de texte prêt à coller :
   - la couleur du mode dans la table « Couleur de mode » (et le token `$mode-*`) ;
   - la fiche du mode au même format que les autres (principe, sections, valeurs par défaut, options, bouton, desktop) ;
   - tout nouveau composant ou règle de réglages introduit.
   Si le fichier du skill est modifiable dans la session, applique la mise à jour ; sinon donne le texte à l'utilisateur et dis-lui qu'il reste à le coller.
3. **Ce skill (`nouveau-mode`)** : si le déroulé a révélé une étape manquante, un écran de référence plus pertinent ou un piège (par exemple un débordement récurrent), corrige ce fichier.
4. Ne commit, ne push et ne crée de PR que si l'utilisateur le demande.

## Règles générales
- Réutilise toujours l'existant avant de créer quoi que ce soit.
- Tout écart avec une maquette validée passe d'abord par l'utilisateur.
- Si une information manque, demande-la ou isole un défaut dans un seul fichier de constantes.
- Ne revérifie pas les maquettes dans un navigateur, sauf demande.
