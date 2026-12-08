"""Voix dynamique : narratrice + personnages (pitch différents), par ligne.
usage: python3 tts2.py story.json builddir
Scène : {"text": "...", "voice": "narr"} ou {"lines": [{"text": "...", "voice": "deep", "who": "Chef"}], "min": 2.0}
"""
import json, sys, os, subprocess, tempfile, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

story = json.load(open(sys.argv[1], encoding="utf-8"))
out = sys.argv[2]
os.makedirs(out, exist_ok=True)
k = Kokoro("models/kokoro.onnx", "models/voices.bin")
SR = 24000
# voix : (vitesse kokoro, pitch rubberband, filtre en plus)
VOICES = {
    "narr": (1.07, 1.04, ""),
    "excited": (1.2, 1.08, ""),
    "whisper": (1.05, 1.0, ",volume=0.8,highpass=f=300"),
    "deep": (1.02, 0.72, ",equalizer=f=180:t=q:w=1:g=3"),
    "mid": (1.08, 0.88, ""),
    "old": (0.93, 0.78, ",equalizer=f=1500:t=q:w=1:g=2"),
    "kid": (1.14, 1.24, ""),
    "high": (1.12, 1.12, ""),
    "robot": (1.0, 0.95, ",aecho=0.8:0.6:12:0.5"),
}
CHAIN = "highpass=f=85,equalizer=f=3200:t=q:w=1.2:g=3.5,equalizer=f=250:t=q:w=1:g=-2,acompressor=threshold=-20dB:ratio=3.5:attack=4:release=60:makeup=2"

def trim(s, thr=0.012):
    idx = np.where(np.abs(s) > thr)[0]
    if len(idx) == 0: return s
    a = max(0, idx[0] - int(0.02 * SR)); b = min(len(s), idx[-1] + int(0.06 * SR))
    return s[a:b]

def synth(text, voice):
    speed, pitch, extra = VOICES.get(voice, VOICES["narr"])
    s, sr = k.create(text, voice="ff_siwis", speed=speed, lang="fr-fr")
    s = trim(s.astype(np.float32))
    with tempfile.TemporaryDirectory() as d:
        a, b = f"{d}/a.wav", f"{d}/b.wav"
        sf.write(a, s, sr)
        af = f"rubberband=pitch={pitch}:transients=smooth{extra},{CHAIN},aresample={SR}"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", a, "-af", af, "-ac", "1", b], check=True)
        y, _ = sf.read(b, dtype="float32")
    return y

chunks, timings, t = [], [], 0.0
GAP, PAD, LEAD = 0.12, 0.2, 0.12
for i, sc in enumerate(story["scenes"]):
    lines = sc.get("lines") or ([{"text": sc["text"], "say": sc.get("say", sc["text"]), "voice": sc.get("voice", "narr")}] if sc.get("text") else [])
    seg = [np.zeros(int((LEAD if i == 0 else 0.0) * SR), np.float32)]
    cur = len(seg[0]) / SR
    lt = []
    if sc.get("delay"):
        seg.append(np.zeros(int(sc["delay"] * SR), np.float32)); cur += sc["delay"]
    for j, ln in enumerate(lines):
        y = synth(ln.get("say", ln["text"]), ln.get("voice", "narr"))
        lt.append({"t": t + cur, "d": len(y) / SR, "text": ln["text"], "voice": ln.get("voice", "narr"), "who": ln.get("who")})
        seg.append(y); cur += len(y) / SR
        if j < len(lines) - 1:
            seg.append(np.zeros(int(GAP * SR), np.float32)); cur += GAP
    tail = max(PAD, sc.get("min", 0) - cur, sc.get("hold", 0))
    seg.append(np.zeros(int(tail * SR), np.float32)); cur += tail
    timings.append({"start": t, "dur": cur, "lines": lt,
                    "speech_start": lt[0]["t"] if lt else t, "speech_dur": sum(x["d"] for x in lt)})
    chunks.append(np.concatenate(seg)); t += cur
    print(f"{i:02d} {cur:5.2f}s  {(lines[0]['text'][:50] if lines else '-')}")
sf.write(f"{out}/voice.wav", np.concatenate(chunks), SR)
json.dump(timings, open(f"{out}/timings.json", "w"), indent=1, ensure_ascii=False)
print("TOTAL", round(t, 2))
