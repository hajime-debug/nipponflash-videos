#!/bin/bash
# Vidéos NipponFlash au moteur toon (skill shorts-animes, mode gratuit), depuis /home/claude/studio (lien vers studio/ du dépôt).
#   ./toon/make_toon.sh voix  <nom> [pause]   stories/<nom>.json -> build_<nom>/voice.wav (OmniVoice, repli Pocket/Kokoro),
#                                               pauses, mots minutés toon/src/shorts/<nom>-words.json, musique
#   ./toon/make_toon.sh rendu <nom>           mixage (toon/sons/<nom>.py) puis rendu Remotion -> out/NipponFlash_<nom>.mp4
#   ./toon/make_toon.sh estime <nom>          mots estimés pour écrire/tester le .tsx pendant que la voix calcule (gain de temps)
#   ./toon/make_toon.sh images <nom> f1,f2,.. [échelle]   images fixes de contrôle -> toon/out/<nom>_XXXX.jpg
# Le .tsx (toon/src/shorts/<nom>.tsx) s'écrit APRÈS l'étape voix (il se cale sur les mots) et s'ajoute dans toon/src/Root.tsx.
set -e
cd /home/claude/studio
STEP=$1; N=$2; B=build_$N
OMNI=${OMNI:-/home/claude/omni/bin/python}; PTTS=${PTTS:-/home/claude/ptts/bin/python}
CH=${NF_CHROME:-$(ls /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell 2>/dev/null | head -1)}
comp() { python3 -c "import sys;n=sys.argv[1];print(n[:1].upper()+n[1:])" "$N"; }   # id de la Composition = nom avec majuscule
if [ ! -d toon/node_modules ]; then (cd toon && npm ci --no-audit --no-fund); fi
case "$STEP" in
voix)
  mkdir -p $B
  if [ ! -x "$OMNI" ]; then python3 -m venv /home/claude/omni && /home/claude/omni/bin/pip install -q omnivoice faster-whisper librosa || true; fi
  if [ ! -x "$PTTS" ]; then python3 -m venv /home/claude/ptts && /home/claude/ptts/bin/pip install -q pocket-tts soundfile faster-whisper librosa || true; fi
  if [ ! -f $B/timings_brut.json ] && [ ! -f $B/timings.json ]; then
    # rapide (demande de Hajime du 2026-12-10) : 10 étapes au lieu de 16 (même retranscription au test), 2 essais max par phrase
    if [ -x "$OMNI" ] && NF_OMNI_STEPS=${NF_OMNI_STEPS:-10} NF_OMNI_TRIES=${NF_OMNI_TRIES:-2} "$OMNI" tts5.py stories/$N.json $B; then echo "VOIX: omnivoice"
    elif [ -x "$PTTS" ] && "$PTTS" tts4.py stories/$N.json $B; then echo "VOIX: pocket (Estelle, repli : OmniVoice indisponible)"
    else echo "VOIX: kokoro (repli)"; python3 tts2.py stories/$N.json $B; fi
  fi
  python3 toon/scripts/pauses_nf.py $B ${3:-0.32}
  "$OMNI" toon/scripts/mots_nf.py $B toon/src/shorts/$N-words.json
  python3 audio2.py stories/$N.json $B   # musique procédurale (music.wav) selon story["music"]
  mkdir -p toon/public/$N && cp $B/voice.wav toon/public/$N/voix.wav
  echo "VOIX PRÊTE $N"
  ;;
rendu)
  mkdir -p toon/public/$N && cp $B/voice.wav toon/public/$N/voix.wav
  python3 toon/sons/$N.py
  cd toon
  npx remotion render src/index.ts $(comp) ../out/NipponFlash_$N.mp4 --codec h264 --crf 18 --gl swangle --browser-executable "$CH" --concurrency 2 --log=info 2>&1 | grep -v "GL Driver\|memory\|Memory\|docker\|lower amount" | grep --line-buffered -E "Rendered [0-9]*0/|Encoded|rror|✓|out/" || true
  cd ..
  ls -la out/NipponFlash_$N.mp4
  echo "FINISHED $N"
  ;;
estime)  # mots minutés ESTIMÉS (sans voix) pour écrire et tester le .tsx PENDANT le calcul de la voix ; l'étape voix les remplace
  python3 - "$N" <<'PY'
import json, re, sys
n = sys.argv[1]; st = json.load(open(f"stories/{n}.json", encoding="utf-8")); t = 0.12; out = []
for sc in st["scenes"]:
    for w in [w for w in re.sub(r" ([!?:;])", "\u00a0\\1", sc["text"]).split(" ") if w]:
        d = 0.1 + 0.05 * len(w); out.append({"w": w, "a": round(t, 3), "b": round(t + d, 3)}); t += d + 0.03
    t += 0.45
json.dump(out, open(f"toon/src/shorts/{n}-words.json", "w", encoding="utf-8"), ensure_ascii=False); print("estimé", round(t, 1), "s")
PY
  ;;
images)
  cd toon && NF_CHROME="$CH" node scripts/images.mjs $(comp) out/${N}_ $3 ${4:-0.35} 2>&1 | grep -E "^image|erreur" || true
  ;;
*) echo "usage: make_toon.sh voix|rendu|images <nom>"; exit 1;;
esac
