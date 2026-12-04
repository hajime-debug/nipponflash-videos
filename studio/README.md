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
