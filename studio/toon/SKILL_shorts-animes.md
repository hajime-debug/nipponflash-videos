---
name: shorts-animes
description: Fabrique un Short vertical animé de 30 à 45 s, personnages 2D plats dans un monde 3D, calé sur une voix off, entièrement rendu par Claude (three.js dans Remotion). Deux modes au choix - « gratuit » (personnages, décors, musique et bruitages faits en code) et « higgsfield » (mêmes plans, mais personnages, textures, objets 3D, voix, musique et plans vidéo générés via le connecteur Higgsfield). À utiliser quand on demande un short animé, une vidéo « comme les petits bonhommes en 3D », un short d'histoire, d'anecdote ou « comment X te piège », une partie 2 dans le même style, ou une version Higgsfield d'un short existant.
---

# Shorts animés (2D dans un monde 3D)

Un seul moteur, deux façons de remplir la scène :

| | Mode gratuit | Mode higgsfield |
|---|---|---|
| Personnages | dessinés en code (`toon.ts`) | planches de poses générées, détourées, découpées |
| Décor | géométrie et textures peintes en code | textures, façades, fond et objets 3D générés |
| Voix | la tienne, ou Kokoro | ElevenLabs, ou ta voix clonée |
| Musique | synthétisée (`sons.py`) | ElevenLabs Music |
| Plans vidéo | aucun | 1 ou 2 (accroche, gag final) |
| Commun aux deux | script, plans, caméra, lumière, contour à l'encre, flou, sous-titres, bruitages, contrôles, rendu | |

Demande le mode si l'utilisateur ne l'a pas dit. Une même histoire peut se faire dans les deux : même script, mêmes plans, on ne change que les assets.

## Installation, une fois
Copier `projet/` hors du dossier du skill (ex. `~/shorts-animes`), puis `npm install`. Node 20+, ffmpeg, Python 3 avec numpy, scipy, pillow, torch et torchaudio (`pip install numpy scipy pillow torch torchaudio`, pour caler les mots).
Versions figées : react 18.3.1, fiber 8.17.10, three 0.170.0. **Jamais `npm update`** : avec React 19 ou fiber 9, l'image sort vide sans erreur.
Test : `node scripts/images.mjs Exemple out/e_ 20,85,140 0.35`.

## La recette, dans l'ordre
Montre le résultat de chaque étape avant de passer à la suivante. Deux arrêts obligatoires, où l'utilisateur tranche : **le script** (étape 2) et **la voix** (étape 3). Le reste peut s'enchaîner sans lui.

### 1. Sujet et faits
Cinq idées, une phrase d'accroche chacune. Garder celle qui fait dire « attends, c'est possible, ça ? » : faille, piège, système battu, fait absurde qui a une explication. Vérifier chaque fait dans une source primaire avant d'écrire, et noter ce qui est exact, discuté ou mis en scène. Histoire et personnages toujours originaux, aucune marque, aucun personnage connu.

### 2. Script (110 à 135 mots pour 35 à 40 s)
1. **Paradoxe ou question en première phrase**, sans intro.
2. **Escalade** : deux ou trois détails, chacun plus gros.
3. **Bascule** : « En fait… », l'explication commence, la lumière change.
4. **Chute** dans la dernière phrase, courte.
Phrases de moins de 12 mots, un seul fait par phrase. Chaque phrase doit se voir : si on ne sait pas quoi montrer, la réécrire.

### 3. Voix
Gratuit : enregistrer sa voix, ou Kokoro (`npx hyperframes tts`, voix `ff_siwis`). Higgsfield : `elevenlabs_v4`, auditionner 4 à 6 voix sur la même phrase, puis deux prises complètes avec des consignes entre crochets (`[speaking very quickly, amused]`, `[deadpan]`).
**L'accent se contrôle avant tout** : en français, certaines voix de la bibliothèque sortent avec un accent québécois (Kevin et Andre, mesurées le 25/11/2026), et ni Whisper ni un modèle qui écoute ne le signalent. Faire lire à chaque voix la phrase de `scripts/accent.py`, lancer le script dans le dossier des prises : il mesure le souffle après « d » et « t » devant « i » et « u » (0 à 6 ms : français de France ; au-delà de 25 ms : écarter). Le plus sûr : cloner sa propre voix dans Higgsfield (`create_voice`). **Puis faire écouter les prises complètes à l'utilisateur et attendre son choix avant de caler une seule image.**
Si la voix change quand même après coup : garder une copie de l'ancienne version, refaire `serre.py` puis `mots.py`, remplacer toute seconde écrite en dur par un `say(...)`, ajuster `END`, refaire le mix, rendre, et relancer les vérificateurs. C'est pour ça que chaque plan et chaque bruitage se cale sur un mot, jamais sur un temps.
Puis `scripts/serre.py voix.mp3 voix.wav 0.10 5.2:0.35 30.1:0.45` : silences resserrés à 0,10 s partout, sauf les pauses choisies (temps de la prise d'origine, durée voulue). `--liste` affiche les pauses, `--gain=5.1-5.8:6` remonte un mot. La voix n'est jamais étirée. **Laisser respirer** : 0,25 à 0,45 s avant une chute ou après une révélation, sinon on n'entend plus les blagues.
Mots trop faibles : `scripts/niveaux.py voix.wav mots.json` liste ceux à plus de 7 dB sous la médiane (souvent la chute) ; le même script les remonte sans rien décaler.
Mots minutés : `scripts/mots.py voix.wav script.txt src/shorts/<id>-words.json`. Alignement forcé du script connu, à 0,1 s près (Whisper seul place les mots 0,15 à 0,8 s trop tôt). **Relire l'orthographe** : ce sont les sous-titres.

### 4. Plan des plans
Un plan par idée, 1 à 3 s, calé avec `say("mot")`. Écrire la liste avant de coder : temps, ce qu'on voit, mouvement, gag sur quel mot. Règles :
- la première image bouge déjà ; jamais de plan fixe, chaque plan avance un peu ;
- entre deux plans du même lieu, la caméra **glisse** (`glide` 10 à 18 images) ; coupe franche seulement pour changer de lieu ;
- le gag tombe 0 à 3 images avant son mot ; secousse (`kicks`) sur les deux ou trois chocs, pas plus ;
- lumière chaude pour raconter, bleu nuit pour la bascule et le complot, rouge pour l'interdit ;
- sous-titres à 69 % de la hauteur : garder le visage au-dessus, ou descendre ce plan avec `capY` (1500 à 1600) ;
- un personnage à l'écran en permanence, ou presque : un décor vide plus de 2 s fait décrocher.

### 5a. Mode gratuit
Décor dans `build()` avec `box`, `cyl`, `rod`, `instances`, textures `ctex`. Personnages avec `api.person` : tenue (`Outfit`), expression, bras (`handle`, `hips`, `up`, `rub`, `cheeks`, `point`). Symboles plats avec `api.card`. Exemple complet : `exemples/supermarche.tsx` et `objets.ts`.

### 5b. Mode higgsfield
Connecteur Higgsfield actif obligatoire. Chiffrer avant de générer, noter chaque dépense. Modèles de demandes : `references/demandes-higgsfield.md`.
1. Personnage de face, jugé avant d'aller plus loin. 2. Planches : expressions (2×3) et poses (4 par planche), **toujours avec le personnage en référence**, sur un fond vert ou rose vif qui n'existe pas dans le personnage (sur gris, le détourage mange les cheveux gris et les badges). 3. `remove_background`, puis `scripts/decoupe.py planche.png dossier nom1,nom2,...` et recolorer les bords (sinon frange claire). 4. Textures, façades, fond, deux à quatre objets 3D. 5. Musique. 6. Une ou deux images 9:16 puis image → vidéo pour l'accroche ou le gag.
Mise en scène avec `api.img` (pose, respiration, écrasement) ; tête interchangeable par-dessus le corps de face. Exemple complet : `exemples/prison.tsx`.

### 6. Images fixes, puis brouillon
`node scripts/images.mjs <Comp> out/x_ 10,40,75,... 0.4` puis `scripts/plans.py` : une image par plan, plus une de chaque côté des glissés. Regarder vraiment la planche : sujet coupé, caméra dans un mur, visage sous le sous-titre, texte hors cadre. Corriger, recommencer. Brouillon : `npx remotion render src/index.ts <Comp> out/v1.mp4 --scale 0.5 --gl angle`.

### 7. Son
Importer `scripts/sons.py` : `Short(...)`, `say`, `bruit(t, choc())`, `mixe()`. Un bruitage par geste fort, calé sur l'image, pas un par mot. Voix nette devant, musique 11 à 13 dB dessous, −14 LUFS. Couper la musique (`coupe_musique`) sur la bascule et avant la chute ; aucun choc sur un mot important, il tombe juste après ; les sifflets et sirènes se posent dans les pauses.

### 8. Deux vérificateurs indépendants
Lancer deux agents qui n'ont pas vu le travail : un pour l'image, un pour le son, le récit et les faits. Leur donner la vidéo et le script, **jamais tes conclusions**. Corriger ce qui est « à corriger », relancer si le fond a changé. Compter deux ou trois tours : sur les deux exemples, les deux premières versions ont été refusées. **Ils ne jugent ni l'accent ni le naturel de la voix** (ils ont accepté une voix à l'accent québécois) : ça, c'est l'oreille de l'utilisateur. Un souffle ou un choc posé à moins de 0,15 s d'un mot peut en manger la première consonne (« tout nu » entendu « chou nu ») : l'avancer ou le baisser.

### 9. Rendu final
`npx remotion render src/index.ts <Comp> out/final.mp4 --codec h264 --crf 14 --gl angle` (1080x1920). Publier en cochant « contenu modifié ou synthétique » quand la plateforme le demande.

## Pièges déjà payés
- `say("prison")` prend la **première** occurrence : donner le rang (`say("prison", 2)`).
- Un plan `path` doit rendre `fov` et `roll`, sinon caméra NaN et image vide.
- Ne jamais démonter le canvas pour un plan vidéo : poser la vidéo par-dessus.
- `--scale` doit donner des dimensions entières (0.5, 1, 1.5, 2).
- Contour qui disparaît quelques images : la caméra traverse un objet (étal, plafond, panneau). Reculer ou masquer l'objet. Pour le trouver : mesurer la part de pixels sombres image par image.
- Caméra portrait : à 40° de champ, on voit seulement 1,6 m de large à 4 m. Reculer ou resserrer la scène.
- Le détourage automatique efface ce qui a la couleur du fond (cheveux gris, badge) : reprendre ces trous depuis l'image d'origine.
- Cartes « au-dessus de tout » : le contour des barreaux se dessine quand même dessus. Préférer une vraie position devant.
- Plusieurs agents : un fichier par agent, jamais deux sur le même.
- Fruits et légumes : jamais une primitive nue. Un cône fait une flèche, un tore fait une moustache, une boule lisse fait un nuage. Carotte en profil tourné avec ses fanes, banane en tube effilé à cinq pans et en régime, salade avec bords de feuilles et nervures en texture (`objets.ts`). Les fanes et les bouts bruns sont un deuxième jeu d'instances sur les mêmes matrices : le faire bouger avec la pile.
- Flou d'arrière-plan : 4 au plus quand les objets du décor sont le sujet du plan (« des pommes, des tomates »). Au-delà, les formes deviennent illisibles.

## Crédits
Contour, flou, étalonnage, éclairage et dessin des personnages dérivent du skill gratuit de Mr omi (licence MIT, `LICENCE-mr-omi-MIT.txt`). Moteur, caméra, mise en scène, sons et mode higgsfield : Maxence Tison. Ne jamais ajouter d'images, de textes ou de personnages de chaînes tierces.
