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
3. Ajoute le token de couleur de mode (`$mode-xxx`) **et** une entrée dans la map `$tones` de `_variables.scss`. Ajoute ensuite le ton aux validateurs et styles d'`AppHeader`, `AppButton` (validateur) et `GameRecap`, et d'`OptionSelector` si le mode a un sélecteur. Ajoute l'entrée dans `gameModes.js`, les routes (`hideNav`) et toutes les intégrations des modes comparables : `statsModes.js`, onglet Stats, `StatsSessionDetail`, `recentResults.js`, `HomeView` (chargement, `activityModes`, `mockSessions`), `fetchProfileStats` et `fetchActivity` dans `dbStore.js`. Les badges de nombre de sessions passent par `badgeStore.checkSessionBadges`.
4. N'invente pas d'icône : n'utilise que celles de `AppIconDefs.vue`. Si la maquette en demande une qui n'existe pas, signale-le à l'utilisateur.
5. Nouvelle table : ajoute le SQL dans `supabase_schema.sql` avec RLS sur `auth.uid()`. Pour l'appliquer, essaie le serveur MCP Supabase (`list_projects`, vérifie que le projet correspond à `VITE_SUPABASE_URL` du `.env` et que la table n'existe pas avec `list_tables`, puis `apply_migration`). S'il n'est pas disponible, donne le SQL à l'utilisateur.
6. Référence chaque nouvelle vue dans `src/views/DevView.vue` (lien, aperçu plein écran avec données fictives, bouton « Fermer » `dev__close-preview`).
7. Écris les règles et barèmes dans `src/data/<mode>.js` et la logique dans un composable `src/composables/use<Mode>.js`. Il n'y a pas de runner de tests : vérifie le calcul avec un script Node jetable (hors repo) qui importe le composable, avec les cas du plan et les bornes.

## Phase 4 : vérification
1. Build et lint, sans import ni variable inutilisés.
2. Compare chaque écran à sa maquette avec le navigateur Playwright préinstallé. Les routes sont protégées : lance `vite` avec une config jetable (hors repo, par exemple dans le scratchpad) qui fusionne `vite.config.js` et neutralise le garde du routeur (`if (to.meta.dev) return;` devient `return;`). Navigue ensuite vers `/dev`, lance la partie via son bouton, joue toute la routine et capture mobile (390 × 844) et desktop (1440 × 900), états intermédiaires compris. Regarde en pleine taille : une planche réduite cache des défauts. Cherche en particulier les lignes d'état qui passent sur deux lignes à 390 px, les blocs qui débordent de leur colonne et les composants partagés qui s'affichent sans style (import manquant). Corrige aussi les défauts préexistants des composants partagés que le mode révèle, et signale-les.
3. Résume ce qui est fait, ce qui reste à faire côté utilisateur (SQL, déploiement) et les écarts avec les maquettes.

## Phase 5 : mise à jour des docs
1. **`CLAUDE.md`** : mets-le à jour s'il a changé quelque chose (nouveau store ou composable, nouvelle règle de layout, nouvelle table, nouveau composant partagé, liste des modes ou des onglets). Ne touche à rien si aucun changement n'est nécessaire.
2. **Skill `dart-trainer-reglages`** : mets-le à jour toi-même, sans demander (l'utilisateur te l'a délégué). Le fichier est dans `/root/.claude/skills/synced/*/dart-trainer-reglages/SKILL.md`. Ajoute :
   - la couleur du mode dans la table « Couleur de mode » (et le token `$mode-*`) ;
   - la fiche du mode au même format que les autres (principe, sections, valeurs par défaut, options, bouton, desktop) ;
   - tout nouveau composant ou règle de réglages introduit, et un point dans la checklist finale si besoin.
   Cette copie est un cache du compte : dis à l'utilisateur de vérifier que la modification est bien synchronisée avec son compte, et donne-lui le texte ajouté s'il faut le recoller.
3. **Ce skill (`nouveau-mode`)** : corrige-le toi-même dès que le déroulé a révélé une étape manquante, un écran de référence plus pertinent ou un piège. Applique le changement à la fois dans `.claude/skills/nouveau-mode/SKILL.md` du repo et dans la copie `/root/.claude/skills/synced/*/nouveau-mode/SKILL.md`.
4. Ne commit, ne push et ne crée de PR que si l'utilisateur le demande.

## Règles générales
- Réutilise toujours l'existant avant de créer quoi que ce soit.
- Tout écart avec une maquette validée passe d'abord par l'utilisateur.
- Si une information manque, demande-la ou isole un défaut dans un seul fichier de constantes.
- Ne revérifie pas les maquettes dans un navigateur, sauf demande.
