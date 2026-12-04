Studio NipponFlash : moteur 3D (three.js + Playwright), ./make.sh <nom> produit out/NipponFlash_<nom>.mp4
Dépendances : npm i three ; pip install --break-system-packages kokoro-onnx soundfile numpy pillow ; ffmpeg.
Voix naturelle (prioritaire) : python3 -m venv /home/claude/cbx && /home/claude/cbx/bin/pip install chatterbox-tts "setuptools<80" faster-whisper
  -> tts3.py (Chatterbox Multilingual, MIT, français). Modèle téléchargé depuis huggingface.co (domaine à autoriser).
  Extraits de voix à cloner : voices/<voix>.wav (narr, deep, mid, old, kid…), 5-15 s d'une vraie personne.
  faster-whisper retranscrit chaque réplique et coupe les répétitions de fin (défaut connu de Chatterbox).
  Rendu CPU : ~10 min de voix pour une vidéo de 60 s.
  Si Chatterbox échoue, make.sh repasse automatiquement sur Kokoro (tts2.py) et affiche « VOIX: kokoro (repli) ».
Les vidéos finies vont dans videos/<nom>.mp4 (importées par vidIQ via raw.githubusercontent.com).
