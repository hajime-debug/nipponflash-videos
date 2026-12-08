#!/bin/bash
# usage: ./make.sh name   (stories/name.json -> out/NipponFlash_name.mp4)
set -e
cd /home/claude/studio
curl -s -o /dev/null http://localhost:8765/scene2.html || { nohup python3 -m http.server 8765 >/dev/null 2>&1 & sleep 1.5; }
N=$1; S=stories/$N.json; B=build_$N
mkdir -p $B out
# Voix (NF_TTS) : omni = OmniVoice (DÉFAUT depuis le 2026-12-08, venv /home/claude/omni, non commercial) | pocket = voix C Estelle (venv /home/claude/ptts) | vidiq = voix ElevenLabs déjà
# téléchargée dans $B/vidiq/ (voir tts_vidiq.py) | chatterbox | kokoro. Repli automatique vers Kokoro.
PTTS=${PTTS:-/home/claude/ptts/bin/python}; OMNI=${OMNI:-/home/claude/omni/bin/python}; CBX=${CBX:-/home/claude/cbx/bin/python}; MODE=${NF_TTS:-omni}
if [ "$MODE" = pocket ] && [ ! -x "$PTTS" ]; then  # installe la voix C si absente
  python3 -m venv /home/claude/ptts && /home/claude/ptts/bin/pip install -q pocket-tts soundfile faster-whisper librosa || true
fi
if [ "$MODE" = omni ] && [ ! -x "$OMNI" ]; then  # installe OmniVoice si absent
  python3 -m venv /home/claude/omni && /home/claude/omni/bin/pip install -q omnivoice faster-whisper || true
fi
if [ "$MODE" = omni ] && [ ! -x "$PTTS" ]; then  # Pocket sert pour le vieil homme et en repli
  python3 -m venv /home/claude/ptts && /home/claude/ptts/bin/pip install -q pocket-tts soundfile faster-whisper librosa || true
fi
if [ ! -f $B/timings.json ]; then
  if [ "$MODE" = vidiq ] && python3 tts_vidiq.py $S $B; then echo "VOIX: vidiq (ElevenLabs)"
  elif [ "$MODE" = omni ] && [ -x "$OMNI" ] && "$OMNI" tts5.py $S $B; then echo "VOIX: omnivoice"
  elif [ "$MODE" = omni ] && [ -x "$PTTS" ] && "$PTTS" tts4.py $S $B; then echo "VOIX: pocket (Estelle, repli : OmniVoice indisponible)"
  elif [ "$MODE" = pocket ] && [ -x "$PTTS" ] && "$PTTS" tts4.py $S $B; then echo "VOIX: pocket (Estelle)"
  elif [ "$MODE" = chatterbox ] && [ -x "$CBX" ] && "$CBX" tts3.py $S $B; then echo "VOIX: chatterbox"
  else echo "VOIX: kokoro (repli)"; python3 tts2.py $S $B; fi
fi
python3 audio2.py $S $B
python3 subs2.py $S $B
if grep -q '"engine": "2d"' $S; then node 2d/render2d.js $S $B full; else node render2.js $S $B full 2>&1 | grep -v "GL Driver\|GPU stall"; fi
ffmpeg -y -loglevel error -i $B/frames.mp4 -i $B/voice.wav -i $B/music.wav -i $B/sfx.wav -filter_complex "[1:a]aresample=44100,volume=1.5,asplit=2[vo][vsc];[2:a]volume=0.25[mu0];[mu0][vsc]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=350[mu];[3:a]volume=0.9[fx];[vo][mu][fx]amix=inputs=3:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a];[0:v]scale=1080:1920:flags=lanczos,ass=$B/subs.ass[v]" -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -crf 22 -maxrate 3.6M -bufsize 7M -pix_fmt yuv420p -c:a aac -b:a 160k -ar 44100 -movflags +faststart out/NipponFlash_$N.mp4
ls -la out/NipponFlash_$N.mp4
echo FINISHED $N
