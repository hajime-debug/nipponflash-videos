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
