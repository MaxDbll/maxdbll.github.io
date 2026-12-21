/** role : intitulé affiché devant le lien sur la page projet (par défaut « site » ou « code »)
 *  accueil : false pour ne pas afficher le lien dans la liste de l'accueil (seulement sur la page projet) */
export type Lien = { label: string; url: string; role?: string; accueil?: boolean };

/** capture d'écran : fichier dans src/assets/projets/<slug>/ + légende (texte alternatif et zoom)
 *  court : légende courte affichée sous une capture de téléphone
 *  format : portrait (téléphone, par défaut), carre (image seule, largeur limitée), paysage (pleine largeur) */
export type Capture = { fichier: string; legende: string; court?: string; format?: 'portrait' | 'carre' | 'paysage' };

export type Projet = {
  /** identifiant, sert aussi d'URL pour la future page projet */
  slug: string;
  nom: string;
  /** une phrase, affichée dans la liste de l'accueil */
  resume: string;
  /** technos, affichées avec leur logo sur l'accueil et la page projet */
  tags: string[];
  /** où on peut l'utiliser, affiché seulement sur la page projet */
  plateformes: string[];
  liens: Lien[];
  /** mention affichée à la place d'un lien (ex. « bientôt sur les stores ») */
  statut?: string;
  /** détails pour la page projet */
  points: string[];
  stack: string[];
  /** extrait de code affiché sur la page projet, sous l'en-tête
   *  apercu : capture affichée à côté du code (son rendu), retirée des captures du bas */
  code?: { fichier: string; langage: string; contenu: string; legende: string; apercu?: Capture };
  /** captures d'écran affichées sur la page projet */
  captures?: Capture[];
  /** affiche les captures de téléphone dans un cadre de smartphone ; valeur = couleur de fond de l'app,
   *  utilisée pour la marge de l'écran, ou 'degrade' pour que la marge prolonge les bords de chaque capture */
  mockup?: string;
  /** contributeurs, affichés dans « open liens » sur la page projet */
  contributeurs?: { nom: string; url?: string }[];
  /** affiche les captures paysage côte à côte, deux par ligne, au lieu d'une par ligne */
  webCoteACote?: boolean;
};

export const projets: Projet[] = [
  {
    slug: 'cuppy',
    nom: 'cuppy',
    webCoteACote: true,
    mockup: '#1e1e20',
    resume:
      'Application mobile de cupping pour le café de spécialité : formulaires SCA, dégustation à l’aveugle, radar d’arômes et dashboard web pour comparer à plusieurs.',
    tags: ['flutter', 'firebase', 'react', 'cloudflare'],
    plateformes: ['android', 'ios', 'web'],
    liens: [
      { label: 'cuppy.coffee', url: 'https://cuppy.coffee/' },
      { label: 'session partagée', url: 'https://share.cuppy.coffee/kw2mn76TQs', role: 'démo', accueil: false },
      { label: 'instagram', url: 'https://www.instagram.com/cuppy.coffee.app', role: 'instagram' },
    ],
    points: [
      'Cupping à l’aveugle : les échantillons sont mélangés automatiquement',
      'Formulaires SCA complets et simplifiés, notation par demi-point',
      'Plus de 200 descripteurs aromatiques classés par familles',
      'Graphiques radar, export PDF et partage de session par QR code',
      'Résumés de dégustation générés par IA (Gemini via Firebase AI)',
      'Application web de partage : chacun note la session depuis son téléphone et compare les résultats',
      'Disponible en français, anglais et espagnol, mode sombre, fonctions premium',
    ],
    stack: [
      'Flutter · Riverpod · Sembast',
      'Firebase (AI, Firestore, Crashlytics, App Check)',
      'React · TypeScript · TanStack Query · Recharts',
      'Cloudflare Workers (Hono) · Cloudflare Pages',
    ],
    captures: [
      { fichier: '01-accueil.png', legende: 'Accueil : sessions de cupping en cours et terminées', court: 'accueil' },
      { fichier: '02-formulaire.png', legende: 'Formulaire SCA : notation, intensité et notes de dégustation', court: 'formulaire SCA' },
      { fichier: '03-aromes.png', legende: 'Sélection des arômes, classés par familles', court: 'arômes' },
      { fichier: '04-analyse.png', legende: 'Analyse : radar d’arômes comparant trois cafés et scores sur 100', court: 'analyse' },
      {
        fichier: '05-export.png',
        legende: 'Image exportée depuis l’application : profil radar d’un café',
        format: 'carre',
      },
      {
        fichier: '10-dashboard-session.png',
        legende: 'Dashboard web : la session partagée, ses cafés et ses participants',
        format: 'paysage',
      },
      {
        fichier: '11-dashboard-classement.png',
        legende: 'Dashboard web : classement des cafés et radars de comparaison',
        format: 'paysage',
      },
    ],
  },
  {
    slug: 'brewlang',
    nom: 'brewlang',
    resume:
      'Un langage texte open source pour écrire ses recettes de café, avec un playground web et un plugin Obsidian.',
    tags: ['typescript', 'dsl', 'cli', 'obsidian'],
    plateformes: ['web', 'obsidian'],
    liens: [
      { label: 'brewlang.github.io', url: 'https://brewlang.github.io' },
      { label: 'github', url: 'https://github.com/brewlang' },
    ],
    points: [
      'Lexer, parser, vérificateur, formateur, conversion d’unités et sortie JSON, sans dépendance',
      'CLI brewlang et cartes de recette HTML (@brewlang/render)',
      'Playground : diagnostics en direct, autocomplétion, mise à l’échelle, partage par lien ou image',
      'Plugin Obsidian : les blocs ```brew deviennent des cartes de recette',
      'Documentation testée contre le langage, llms.txt pour les assistants IA',
    ],
    stack: ['TypeScript · npm workspaces', 'Astro · Starlight', 'Obsidian API', 'GitHub Pages'],
    code: {
      fichier: 'recette.brew',
      langage: 'brew',
      legende: 'Une recette V60 écrite en brewlang',
      contenu: `---
title: Ma V60 du matin
filter: paper
---

@V60 15g 250g 94°C
grind medium-fine

/rinse
0:00 50g  ~10s bloom center
0:45 150g ~15s spiral
1:30 250g ~20s center

target 3:00`,
      apercu: { fichier: '02-fiche.png', legende: 'La même recette rendue en fiche, exportée en image depuis le playground' },
    },
    captures: [
      { fichier: '03-playground.png', legende: 'Playground : l’éditeur et la recette mise en forme côte à côte', format: 'paysage' },
      { fichier: '04-diagnostics.png', legende: 'Diagnostics en direct : l’erreur est soulignée et expliquée', format: 'paysage' },
    ],
  },
  {
    slug: 'elementalia',
    nom: 'elementalia',
    contributeurs: [{ nom: 'Léo Kling', url: 'https://leok.dev' }],
    mockup: 'degrade',
    resume:
      'Jeu de cartes mobile au tour par tour inspiré de Régicide : sorts élémentaires, combats de boss et mode infini. Traduit en 6 langues.',
    tags: ['flutter', 'dart'],
    plateformes: ['android', 'ios'],
    liens: [
      { label: 'google play', url: 'https://play.google.com/store/apps/details?id=com.elementalia.game', role: 'android' },
      { label: 'app store', url: 'https://apps.apple.com/fr/app/elementalia/id6736719493', role: 'ios' },
    ],
    points: [
      'Moteur de jeu : combos, défense, potions, boss élémentaires, mode infini, sauvegardes',
      'Interface adaptée à 11 tailles d’écran, plusieurs langues et tailles de texte',
      'Accessibilité : contrastes 4.5:1, cibles tactiles, réduction des animations',
      'Effets sonores générés par script, musique CC0',
    ],
    stack: ['Flutter · Dart · Provider', 'Firebase Crashlytics', 'mise (outillage reproductible)'],
    captures: [
      { fichier: '01-menu.png', legende: 'Menu principal', court: 'menu' },
      { fichier: '02-difficulte.png', legende: 'Choix de la difficulté : facile, normal ou mode infini', court: 'difficulté' },
      { fichier: '03-attaque.png', legende: 'Phase d’attaque : un sort Foudre visé sur le Valet de Feu, aperçu des dégâts', court: 'attaque' },
      { fichier: '04-defense.png', legende: 'Phase de défense : deux sorts joués pour encaisser l’attaque du boss', court: 'défense' },
    ],
  },
  {
    slug: 'bally',
    nom: 'bally',
    contributeurs: [{ nom: 'Maryline Baudrouet', url: 'https://maryline.me' }],
    mockup: '#0d0a27',
    resume:
      'Jeu de soirée multijoueur, chacun sur son téléphone : on répond par oui ou non, puis on devine combien de joueurs ont dit oui.',
    tags: ['flutter', 'supabase'],
    plateformes: ['android', 'ios'],
    liens: [],
    statut: 'en développement',
    points: [
      'Parties de 10 tours : le joueur actif choisit une question parmi 3, tout le monde vote et estime le nombre de oui',
      'Salons privés rejoints avec un code, sans création de compte',
      'Joueurs synchronisés en temps réel avec Supabase Realtime',
      'Logique de jeu côté serveur : Edge Functions, et un trigger Postgres qui calcule les résultats à chaque vote',
      'Packs de questions et achats intégrés',
    ],
    stack: [
      'Flutter · Signals · GetIt · go_router',
      'Supabase (Realtime, Postgres, Edge Functions, auth anonyme)',
      'RevenueCat · Firebase Crashlytics',
    ],
    captures: [
      { fichier: '01-salon.png', legende: 'Salon : le code de la partie et les joueurs connectés en temps réel', court: 'salon' },
      { fichier: '02-question.png', legende: 'Le joueur actif choisit la question parmi trois', court: 'question' },
      { fichier: '03-vote.png', legende: 'Chacun répond oui ou non et estime combien diront oui', court: 'vote' },
      { fichier: '04-resultat.png', legende: 'Résultat de la manche, points gagnés et réactions des joueurs', court: 'résultat' },
    ],
  },
];
