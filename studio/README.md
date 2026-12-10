Studio NipponFlash : moteur 3D (three.js + Playwright), ./make.sh <nom> produit out/NipponFlash_<nom>.mp4
Dépendances : npm i three ; pip install --break-system-packages kokoro-onnx soundfile numpy pillow ; ffmpeg.
Voix par défaut = VOIX C « Estelle » (Kyutai Pocket TTS, CC-BY 4.0) : python3 -m venv /home/claude/ptts && /home/claude/ptts/bin/pip install pocket-tts soundfile faster-whisper librosa
  -> tts4.py ; chaque réplique est retranscrite et régénérée si elle s'écarte du texte (mettre "nocheck": true sur une réplique en japonais).
  Pour un mot japonais, écrire une prononciation française dans "say" (ex. « Gotchisoussama déchita »).
Voix ElevenLabs (1 vidéo par semaine) : NF_TTS=vidiq ; vidiq_voiceover_generate (voix Victoria O31r762Gb3WFygrEOGh0, scriptLines = une ligne par scène,
  narration seule, < 1000 caractères = 28 crédits) ; enregistrer la liste `lines` dans build_<nom>/vidiq/lines.json puis python3 tts_vidiq.py (domaine assets.vidiq.com).
Ancienne voix Chatterbox (NF_TTS=chatterbox) : python3 -m venv /home/claude/cbx && /home/claude/cbx/bin/pip install chatterbox-tts "setuptools<80" faster-whisper
  -> tts3.py (Chatterbox Multilingual, MIT, français). Modèle téléchargé depuis huggingface.co (domaine à autoriser).
  Extraits de voix à cloner : voices/<voix>.wav (narr, deep, mid, old, kid…), 5-15 s d'une vraie personne.
  faster-whisper retranscrit chaque réplique et coupe les répétitions de fin (défaut connu de Chatterbox).
  Rendu CPU : ~10 min de voix pour une vidéo de 60 s.
  Si Chatterbox échoue, make.sh repasse automatiquement sur Kokoro (tts2.py) et affiche « VOIX: kokoro (repli) ».
Les vidéos finies vont dans videos/<nom>.mp4 (importées par vidIQ via raw.githubusercontent.com).

FORMATS (alternance) :
- Jours impairs du cycle = HISTOIRE classique (« Dans ce lieu, tout le monde… sauf moi », 2 essais ratés, FAIT RÉEL), en variant les accroches
  et les thèmes (manières, nourriture, objets/inventions, prix, transports, saisons/fêtes, lieux insolites, langue/gestes…).
- 1 jour sur 2 = épisode INTERACTIF de la série « Yuki au Japon : c'est toi qui décides ! » (inspiré des séries « Jour X » où les commentaires
  décident de la suite) : badge ÉPISODE N, rappel du vote précédent (vrai commentaire affiché, jamais inventé), aventure + FAIT RÉEL,
  quiz « devine avant Yuki » avec compte à rebours, et dilemme final 1/2/3 « réponds en commentaire ».
Champs de scène interactifs (subs2.py) :
  "badge": "ÉPISODE 3"                     -> étiquette en haut à gauche
  "comment": {"user": "Un abonné", "text": "…"}, "comment_at": 0.05   -> bulle de commentaire (texte RÉEL d'un spectateur uniquement)
  "choices": ["…", "…", "Autre idée ?"], "choices_at": 0.2, "choices_cta": "RÉPONDS 1, 2 OU 3 !"  -> panneaux de choix
  "countdown": 3                           -> compte à rebours dans les dernières secondes de la scène
  "hold": 3                                -> secondes de silence ajoutées après la voix (pour laisser répondre / le compte à rebours)

MOTEUR 2D (validé par Hajime le 2026-12-08 pour la série interactive de 12h) : 2d/engine2d.html + 2d/render2d.js (Playwright, 1080x1920).
  Une histoire avec "engine": "2d" est rendue automatiquement en 2D par ./make.sh (voix, musique, sous-titres et panneaux identiques).
  Décors ("set") : street (time: day|dusk|night), train (intérieur ; flicker, stopped, trainSign), platform (quai de nuit ; signJp, signRo, flicker),
    train_side (portes : doors = open|closed|opening|closing), forest (nuit), room (time: day|night). Ajoute des décors dans engine2d.html (defSet).
  Personnages ("style") : yuki, yuki_coat, oldman, oldwoman, man, woman, boy, girl, ken, mika, conductor, police, shadow (silhouette aux yeux rouges).
  Acteur : {"id", "style", "x" (0-1080), "y" (sol, défaut 1650), "scale", "flip", "act", "act2", "act2At", "face", "face2", "faceAt", "to": [x, y], "move": [a, b], "prop"}.
    act : idle talk walk run run_scared wave beckon point shock scared cower think cheer sleep phone hold fall cry nod sit, et "sit+<act>" (assis).
    face : happy laugh neutral surprised shock scared sad cry angry determined sleep think.  prop : phone flashlight key ticket umbrella bag.
    La bouche bouge toute seule : narration ("text") = Yuki (ou "speaker"), réplique ("lines") = acteur "by".
  Caméra : "cam": {"x": [a, b], "y": [a, b], "z": [a, b]} (point visé et zoom, interpolés sur la scène).  "fadeIn": secondes.
  fx : vignette, red (pulsation rouge), dark, flash, lightning, blackout, rain, shake, confetti, zzz, sweat, question, exclaim, eyes ; {"type": ..., "at": 0.3, "target": id}.
  Musiques : suspense, action (+ upbeat, school, island, disco, ninja). Voix : narr, whisper, high, excited, kid, deep, mid, old, oldman, creepy.
  Sons : heartbeat thunder boom creak door static bell_far (+ les anciens).

SÉRIE INTERACTIVE DE 12H (tous les jours, demande de Hajime du 2026-12-08) : histoires qui accrochent (survie, mystère, légendes, dilemmes,
  catastrophes, évasion…) en arcs de 2 à 6 épisodes, 50-60 s, voix, 3 choix à la fin ; le choix le plus voté en commentaire décide de l'épisode suivant.
  Depuis le 2026-12-10 (demande de Hajime) : épisodes de 1 min 30 à 2 min (~20 scènes, rappel « Précédemment »), et PLUS de bulle "comment" à l'écran
  (on annonce juste le choix gagnant). Décors 2D ajoutés : tunnel (light, flicker) et phone (caller, status, bars, call, ended, glitch).
  État dans videos/planning.json, bloc "serie12". Pas de gore, pas de suicide ni d'automutilation, pas de vraies personnes : accessible dès 13 ans.

VOIX OMNIVOICE (DÉFAUT depuis le 2026-12-08, NF_TTS=omni ; NF_TTS=pocket pour revenir à Estelle) : OmniVoice (k2-fsa, moteur par défaut de VoiceStudio), testé le 2026-12-08 à la demande de Hajime.
  Installation : python3 -m venv /home/claude/omni && /home/claude/omni/bin/pip install omnivoice faster-whisper (modèle k2-fsa/OmniVoice depuis huggingface.co).
  tts5.py clone les extraits voices/narr_ref.wav et voices/deep_ref.wav (textes dans voices/refs.json), 16 étapes ; ~1 min de calcul par réplique sur 2 CPU (~12-15 min par vidéo).
  LICENCE : poids CC-BY-NC = usage NON commercial. OK tant que la chaîne n'est pas monétisée (Hajime, 2026-12-08) ; à abandonner si elle le devient.
  Voix choisies par Hajime (2026-12-08) : fille / Yuki = "narr" (voices/fille_ref.wav, voix créée OmniVoice) ; méchant = "mechant" (voices/mechant_ref.wav) ;
  vieil homme = "oldman" (Pocket « charles », via pocket_line.py) ; autres hommes = "deep"/"mid" (deep_ref.wav). Repli automatique sur Estelle si OmniVoice échoue.
  1 vidéo de 18h par semaine garde la voix ElevenLabs de vidIQ (NF_TTS=vidiq, 28 crédits), si le solde le permet.

DÉCOR street, nouveaux toggles (2026-12-10, vidéo vraioufaux) : "escalator": true (escalator de gare au milieu de la rue, monte de z=2 à z=-14, marche à y=(2-z)/2,
  voies x=-1.3 gauche / x=+1.3 droite ; pour un passager : "y" et "yTo" avec "pos"/"to"), "escCity": "tokyo" | "osaka" (panneau 東京駅 / 大阪駅),
  "koban": true (poste de police 交番 à gauche, façade x=-6.15, z=-8). Nouveau style "police", nouvel accessoire "wallet".
FORMAT VRAI OU FAUX : scène question avec "choices": ["VRAI", "FAUX"], "countdown": 3, "hold": 3.2, puis scène réponse ("overlay": "VRAI !" + overlay_green, ou "FAUX !" + overlay_red).
