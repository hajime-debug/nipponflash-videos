"""Voix ElevenLabs via vidIQ (vidiq_voiceover_generate avec scriptLines = une ligne par scène).
usage: python3 tts_vidiq.py story.json builddir
Attend builddir/vidiq/lines.json : la liste `lines` renvoyée par vidIQ ([{index, audioUrl, durationSeconds}, ...]).
Télécharge chaque audioUrl (domaine assets.vidiq.com à autoriser) dans builddir/vidiq/line_XX.mp3 si absent,
puis écrit voice.wav + timings.json (même format que tts2.py). Une seule voix : l'histoire doit être en narration
seule (une ligne de texte par scène) et faire moins de 1000 caractères au total (= 28 crédits vidIQ).
Avec --timings-only, écrit seulement timings.json à partir des durées annoncées (pour rendre les images avant l'audio).
"""
import json, sys, os, subprocess, urllib.request, numpy as np, soundfile as sf

story = json.load(open(sys.argv[1], encoding="utf-8"))
out = sys.argv[2]
only_t = "--timings-only" in sys.argv
V = os.path.join(out, "vidiq")
lines = sorted(json.load(open(os.path.join(V, "lines.json"))), key=lambda l: l["index"])
scenes = story["scenes"]
assert len(lines) == len(scenes), f"{len(lines)} lignes vidIQ pour {len(scenes)} scènes"
SR = 24000


def load(i, url, dur):
    mp3 = os.path.join(V, f"line_{i:02d}.mp3")
    if not os.path.exists(mp3):
        urllib.request.urlretrieve(url, mp3)
    wav = os.path.join(V, f"line_{i:02d}.wav")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", mp3, "-ac", "1", "-ar", str(SR), wav], check=True)
    y, _ = sf.read(wav, dtype="float32")
    n = int(round(dur * SR))  # longueur forcée à la durée annoncée : timings identiques avec ou sans audio
    return np.pad(y, (0, max(0, n - len(y))))[:n]


chunks, timings, t = [], [], 0.0
PAD, LEAD = 0.25, 0.12
for i, (sc, ln) in enumerate(zip(scenes, lines)):
    y = None if only_t else load(i, ln["audioUrl"], ln["durationSeconds"])
    d = ln["durationSeconds"]
    lead = LEAD if i == 0 else 0.0
    cur = lead + d
    tail = max(PAD, sc.get("min", 0) - cur, sc.get("hold", 0)); cur += tail
    timings.append({"start": t, "dur": cur, "lines": [{"t": t + lead, "d": d, "text": sc["text"], "voice": "narr", "who": None}],
                    "speech_start": t + lead, "speech_dur": d})
    if y is not None:
        chunks.append(np.concatenate([np.zeros(int(lead * SR), np.float32), y, np.zeros(int(round(cur * SR)) - int(lead * SR) - len(y), np.float32)]))
    t += cur
    print(f"{i:02d} {cur:5.2f}s  {sc['text'][:50]}")
if chunks:
    sf.write(f"{out}/voice.wav", np.concatenate(chunks), SR)
json.dump(timings, open(f"{out}/timings.json", "w"), indent=1, ensure_ascii=False)
print("TOTAL", round(t, 2), "(timings seulement)" if only_t else "")
