# GLaDOS Chat — Mini-projet 1 : Chat IA

Application mobile React Native (Expo) à écran unique, qui permet de discuter avec une IA.
L'assistant incarne **GLaDOS**, l'IA sarcastique et passive-agressive du jeu vidéo Portal, et répond en français.
Les réponses viennent de l'API **Gemini** de Google, ou d'un **mode mock** pour tester l'application sans clé d'API.

## Captures d'écran

| Conversation | Réponse en cours | Erreur et « Retry » |
|---|---|---|
| ![Conversation avec GLaDOS](docs/screenshots/chat.png) | ![Indicateur de chargement](docs/screenshots/typing.png) | ![Bandeau d'erreur](docs/screenshots/error.png) |

## Installation et lancement

### Prérequis

- **Node.js** en version LTS (testé avec Node 24) et **npm**
- L'application **Expo Go** sur un téléphone Android ou iOS, ou un navigateur web
- *(Facultatif)* une clé d'API Gemini, à créer gratuitement sur [Google AI Studio](https://aistudio.google.com)

### Étapes

```bash
git clone https://github.com/GeraldineRouy/react-native-project1-ai-chat.git
cd react-native-project1-ai-chat
npm install
cp .env.example .env
npx expo start
```

Le fichier `.env.example` active le **mode mock** par défaut (`EXPO_PUBLIC_USE_MOCK=true`) : l'application fonctionne tout de suite, **sans clé d'API**.

Ensuite :
- **sur téléphone** : scanner le QR code affiché dans le terminal avec Expo Go ;
- **dans le navigateur** : appuyer sur `w` dans le terminal.

> ⚠️ **Réseau :** certains Wi-Fi (école, entreprise) empêchent le téléphone de joindre l'ordinateur, et Expo Go affiche alors « Something went wrong ». Dans ce cas, connecter l'ordinateur au partage de connexion du téléphone, ou lancer `npx expo start --tunnel`.

### Variables d'environnement

| Variable | Rôle | Valeur par défaut |
|---|---|---|
| `EXPO_PUBLIC_AI_API_KEY` | clé d'API Gemini | *(vide)* |
| `EXPO_PUBLIC_AI_MODEL` | modèle Gemini utilisé | `gemini-3.5-flash-lite` |
| `EXPO_PUBLIC_USE_MOCK` | `true` = réponses simulées, `false` = vraie IA | `true` |

⚠️ Le fichier `.env` n'est lu **qu'au démarrage** : après une modification, arrêter Expo (`Ctrl+C`) et relancer `npx expo start`.

## Mode mock

Avec `EXPO_PUBLIC_USE_MOCK=true`, les appels à Gemini sont remplacés par des **réponses pré-écrites**, dans le ton de GLaDOS (`src/services/mockAi.ts`) :

- un délai de 1,2 seconde simule le temps de réponse (l'indicateur « typing… » s'affiche) ;
- **pour tester les erreurs**, envoyer un message contenant le mot **`error`** : le premier essai échoue et affiche le bandeau d'erreur, puis le bouton **« Retry »** réussit.

Le reste de l'application est identique : seule la source de la réponse change (`src/services/ai.ts`).

**Pour utiliser la vraie IA :** renseigner `EXPO_PUBLIC_AI_API_KEY` dans `.env`, passer `EXPO_PUBLIC_USE_MOCK=false`, puis relancer Expo.

## Fournisseur et modèle d'IA

**Gemini**, modèle `gemini-3.5-flash-lite`, de Google. Pourquoi ce choix :

- **gratuit** : le modèle est disponible dans l'offre gratuite de Google AI Studio ;
- **multimodal** : il accepte aussi les images, ce qui permettra de réutiliser le même fournisseur pour le projet 3 (caméra + IA) ;
- **simple à appeler** : une API REST, appelée directement avec `fetch`, sans SDK ;
- **stable** : le modèle porte le badge « Stable » dans la documentation, contrairement aux modèles plus récents encore sans badge.

## Fonctionnalités

### Checklist fonctionnelle

- [x] Écran de chat avec bulles utilisateur / IA visuellement différentes
- [x] Champ de saisie + bouton « Send », désactivé si le champ est vide (ou ne contient que des espaces)
- [x] Appel à l'IA dans des fichiers séparés (`src/services/ai.ts`, `gemini.ts`, `mockAi.ts`)
- [x] Prompt système : personnalité de GLaDOS (`src/services/prompts.ts`)
- [x] Indicateur de chargement pendant la réponse
- [x] Gestion d'erreur visible (pas de réseau, clé invalide, quota dépassé, délai dépassé, réponse vide ou bloquée) avec bouton « Retry »
- [x] Le clavier ne masque pas le champ de saisie (`KeyboardAvoidingView`)
- [x] Défilement automatique vers le dernier message
- [x] Mode mock fonctionnel, avec un cas d'erreur déclenchable

### Checklist qualité

- [x] Code découpé en composants (`MessageBubble`, `ChatInput`, `TypingIndicator`, `ErrorBanner`)
- [x] Aucune clé d'API dans le dépôt (`.env` ignoré par Git, `.env.example` versionné)
- [x] Code typé en TypeScript

### Bonus

- [x] Historique envoyé au modèle pour garder le contexte de la conversation
- [ ] Bouton « Nouvelle conversation »
- [ ] Réponse affichée en streaming

## Organisation du code

```
src/
├── app/
│   ├── _layout.tsx         # racine : SafeAreaProvider + navigation (titre « GLaDOS »)
│   └── index.tsx           # écran de chat : state des messages, chargement, erreur
├── components/
│   ├── ChatInput.tsx       # champ de saisie + bouton Send
│   ├── ErrorBanner.tsx     # bandeau d'erreur + bouton Retry
│   ├── MessageBubble.tsx   # bulle de message, style selon l'auteur
│   └── TypingIndicator.tsx # « The assistant is typing… »
├── services/
│   ├── ai.ts               # point d'entrée unique : mock ou Gemini
│   ├── gemini.ts           # appel REST à Gemini + gestion des erreurs
│   ├── mockAi.ts           # réponses simulées
│   └── prompts.ts          # prompt système (personnalité)
├── types/
│   └── message.ts          # type Message (id, content, role)
└── utils/
    └── createId.ts         # identifiants uniques des messages
```

## Limites connues

- **Clé d'API embarquée dans l'application :** les variables `EXPO_PUBLIC_*` sont incluses dans le bundle. C'est acceptable pour un exercice, mais en production, la clé devrait rester sur un serveur intermédiaire (proxy).
- **Coût de l'historique :** toute la conversation est renvoyée à chaque message (l'API est sans état). Plus la discussion est longue, plus chaque requête consomme de tokens et de temps. Piste : ne garder que les derniers messages, ou résumer les anciens.
- **Pas de persistance :** la conversation est perdue quand on ferme l'application.
- **Données et offre gratuite :** sur l'offre gratuite, Google peut utiliser les messages envoyés pour améliorer ses produits. Il ne faut donc pas y écrire d'informations personnelles.
- **Fiabilité du modèle :** malgré le prompt système, l'IA peut se tromper ou sortir du personnage.
- **Langues mélangées :** l'interface (« Send », « Retry », messages d'erreur) est en anglais, alors que GLaDOS répond en français.
- **Réseau :** voir la remarque sur les Wi-Fi d'école dans la partie Installation.

## Utilisation de l'IA pour développer

Voir [AI_LOG.md](AI_LOG.md).

## Autrice

**Géraldine Rouy** — Master 1 Architecture des logiciels, ESGI — module React Native.
