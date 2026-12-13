# AI_LOG — Utilisation de l'IA pour développer ce projet

## 1. Outils d'IA utilisés

- **Claude Code** (modèle Claude Opus 5.5, d'Anthropic), utilisé dans le terminal, en **mode coaching** :
  - au début, l'IA me guidait par questions et indices, et j'écrivais le code moi-même ;
  - à partir des étapes 5 à 7, l'IA a écrit le code des fonctionnalités, puis me l'a expliqué et m'a posé des questions de compréhension.
- **Gemini** (`gemini-3.5-flash-lite`, de Google) : c'est le modèle utilisé **par l'application**, pas pour coder.

---

## 2. Trois prompts significatifs

### 1. Cadrer la façon de travailler

J'ai créé un skill "accompagnement" pour fonctionner avec Claude Code. Je l'ai fait en début de M1 pour m'accompagner autant en entreprise (qui me fournit l'abonnement) qu'en école et que j'enrichis régulièrement, tout au long de mon apprentissage. Il répond à la fois à des critères de compétences techniques (sécurisation des données, bonnes pratiques, workflow selon le contexte de travail) mais aussi des compétences pédagogiques pour que j'apprenne à mon rythme. Selon mon niveau de compréhension du sujet, je peux choisir le mode `coaching` qui me guide de façon précise et n'écrit jamais de code à ma place ou le mode `explication` qui génère le code puis l'explique avant de faire chaque commit.

   > « mode coaching et on commence le projet 1 »

   Puis, plus tard :

   > « Précision importante : même si les supports de cours et l'énoncé des TP le suggèrent, je veux tous les noms de projets, fonctions, variables en anglais. »

   *Pourquoi il est important :* au lieu de demander « fais-moi l'app », j'ai demandé à être guidée pas à pas, pour comprendre chaque ligne, en particulier pour comprendre comment coder avec React Native car je ne connais ni React, ni d'autre techno orientée développement mobile. Et aussi, j'ai imposé une convention de nommage cohérente, en anglais car les IA ont la fâcheuse tendance à mettre des noms de variables en français quand on leur parle en français et aussi car en entreprise nous faisons tout en anglais donc j'ai pris cette habitude.

## 2. Décrire un bug d'interface observé sur le téléphone

   > « Sur mon mobile, quand je clique sur le TextInput, mon écran affiche le clavier qui masque le TextInput, et donc je n'ai pas le retour visuel de ce que je suis en train de taper. »

   *Pourquoi il est important :* en décrivant précisément le symptôme, j'ai obtenu la bonne solution (`KeyboardAvoidingView` avec `behavior="padding"` et la hauteur de l'en-tête), vérifiée dans la documentation officielle d'Expo.

---

## 3. Donner une personnalité à l'assistant

   > « Si on peut choisir un personnage de jeu vidéo, ce serait alors GLaDOS du jeu Portal, en français, c'est possible ? »

   Puis une correction :

   > « GLaDOS n'est pas forcément blessante, mais elle a une personnalité passive-agressive, tout de même. »

   *Pourquoi il est important :* ces prompts ont défini le prompt système de l'application (`src/services/prompts.ts`) et j'avais envie d'une personnalité drôle et pertinente. GLaDOS est une Intelligence Artificielle dans le jeu Portal : on y incarne une humaine dont on ne sait pas grand chose à part qu'elle est le sujet d'une expérience menée par l'entreprise innovante Aperture. La voix de GLaDOS va nous guider au travers de chaque niveau et elle est particulièrement douée pour commenter toute notre évolution de façon très sarcastique. En tant qu'IA, elle est particulièrement méprisante envers les humains qu'elle juge stupides, faibles et incapables de faire preuve d'une bonne logique. À mon premier essai du chat avec elle, j'ai corrigé sa première version, trop gentille par rapport au personnage.

## 3. Erreurs ou limites de l'IA repérées et corrigées

### 1. Affirmation fausse sur Expo Router

   L'IA m'a affirmé qu'Expo Router fournissait déjà le `SafeAreaProvider`. En ajoutant `SafeAreaView`, l'application a affiché l'erreur :

   `No safe area value available. Make sure you are rendering <SafeAreaProvider> at the top of your app.`

   *Correction :* j'ai ajouté `SafeAreaProvider` autour du `<Stack />` dans `src/app/_layout.tsx`.

### 2. Mauvais diagnostic réseau

   Expo Go ne se connectait pas à mon poste. L'IA a d'abord accusé Expo, qui semblait n'écouter que sur `127.0.0.1:8081`. 
   En réalité, ce port était utilisé par un autre service de mon poste, et Expo tournait sur le port 8085. La vraie cause était le Wi-Fi de l'école, qui isole les appareils entre eux.

   *Correction :* j'ai utilisé le partage de connexion de mon téléphone.

### 3. Supposition sur le format de la clé d'API

   L'IA a supposé que les clés Gemini commençaient toujours par `AIza`, et m'a dit que mon `.env` ne semblait pas contenir de clé. Ma clé commence en fait par `AQ`.
### 4. Piège du template Expo (repéré grâce à l'IA)

   Le `.gitignore` généré par Expo n'ignore que `.env*.local`, et **pas** `.env`. Sans vérification, ma clé d'API aurait pu être commitée.

   *Correction :* ajout de la ligne `.env` dans le `.gitignore`, vérifiée avec `git check-ignore -v .env`.

## 4. Ce que j'ai appris

- Les différences entre Angular (que j'ai beaucoup utilisé pendant mon stage en B3) et React Native : props et `@Input()`, fonctions en props et `@Output()`, `useState`, `useRef` et `@ViewChild`, `{condition && ...}` et `*ngIf`.
- Pourquoi une `FlatList` a besoin d'identifiants uniques (`keyExtractor`), et pourquoi TypeScript ne détecte pas un doublon.
- Pourquoi on écrit `setMessages((previous) => [...previous, message])` après un `await`, au lieu de réutiliser la variable `messages`.
- Le rôle de `finally` pour toujours arrêter l'indicateur de chargement.
- Le fonctionnement d'une API d'IA sans état : l'application renvoie tout l'historique pour que le modèle garde le contexte... Et donc au fur et à mesure que la discussion se déroule, **le contexte grossit et devient de plus en plus coûteux en temps de réponse et en tokens.**
- Les pièges propres au mobile : la barre système Android (`SafeAreaView`), le clavier (`KeyboardAvoidingView`), le réseau de l'école.
- Ne jamais faire confiance aveuglément à l'IA : vérifier dans la documentation et tester sur un vrai téléphone.
