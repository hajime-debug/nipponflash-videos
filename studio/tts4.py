"""Voix C (par défaut) : Kyutai Pocket TTS, modèle français 24 couches, voix « estelle ».
Même format d'entrée/sortie que tts2.py (voice.wav + timings.json).
usage: /home/claude/ptts/bin/python tts4.py story.json builddir
Licences : modèle CC-BY 4.0 (Kyutai) ; estelle = enregistrement Kyutai CC0 ; charles, michael, fantine = VCTK CC-BY 4.0 ;
javert = Unmute Voice Donation CC0. (Ne pas utiliser jean, cosette ni les voix ears/expresso : non commerciales.)
"""
import json, sys, os, subprocess, numpy as np, soundfile as sf, torch
from pocket_tts import TTSModel

story = json.load(open(sys.argv[1], encoding="utf-8"))
out = sys.argv[2]
os.makedirs(out, exist_ok=True)
torch.set_num_threads(os.cpu_count() or 2)
model = TTSModel.load_model(language="french_24l")
SR = model.sample_rate

# voix du studio -> (voix Pocket, pitch rubberband, filtre en plus)
VOICES = {
    "narr": ("estelle", 1.0, ""),
    "excited": ("estelle", 1.03, ""),
    "whisper": ("estelle", 1.0, ",volume=0.8,highpass=f=300"),
    "high": ("estelle", 1.06, ""),
    "kid": ("estelle", 1.18, ""),
    "deep": ("charles", 1.0, ""),
    "mid": ("javert", 1.0, ""),
    "old": ("fantine", 0.94, ""),
    "robot": ("javert", 1.0, ",aecho=0.8:0.6:12:0.5"),
    "oldman": ("charles", 0.9, ""),
    "mechant": ("charles", 0.85, ""),
    "creepy": ("charles", 0.85, ",aecho=0.8:0.7:60:0.4"),
}
CHAIN = "highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=5:release=80:makeup=1.5"
_states = {}


def state(name):
    if name not in _states:
        _states[name] = model.get_state_for_audio_prompt(name)
    return _states[name]


def trim(s, thr=0.01):
    idx = np.where(np.abs(s) > thr)[0]
    if len(idx) == 0: return s
    a = max(0, idx[0] - int(0.02 * SR)); b = min(len(s), idx[-1] + int(0.08 * SR))
    return s[a:b]


# Contrôle qualité : chaque réplique est retranscrite (faster-whisper) et régénérée si elle s'écarte du texte.
import re, unicodedata, difflib
try:
    import librosa
    from faster_whisper import WhisperModel
    ASR = WhisperModel("small", device="cpu", compute_type="int8")
except Exception as e:
    print("ASR indisponible, pas de contrôle:", e); ASR = None


def _words(t):
    t = unicodedata.normalize("NFD", t.lower())
    t = "".join(c for c in t if unicodedata.category(c) != "Mn")
    return [w for w in re.split(r"[^a-z0-9]+", t) if w]


def score(s, text):
    if ASR is None: return 1.0
    segs, _ = ASR.transcribe(librosa.resample(s, orig_sr=SR, target_sr=16000), language="fr")
    got = " ".join(sg.text for sg in segs)
    return difflib.SequenceMatcher(None, _words(text), _words(got)).ratio()


def synth(text, voice, check_text=None):
    name, pitch, extra = VOICES.get(voice, VOICES["narr"])
    best = None
    for k in range(3):
        a = model.generate_audio(state(name), text, copy_state=True)
        s = trim(a.numpy().astype(np.float32))
        sc = score(s, check_text) if check_text else 1.0
        if best is None or sc > best[0]: best = (sc, s)
        if sc >= 0.85: break
        print(f"   essai {k + 1}: ressemblance {sc:.2f}, on régénère", flush=True)
    s = best[1]
    p, q = os.path.join(out, "_a.wav"), os.path.join(out, "_b.wav")
    sf.write(p, s, SR)
    af = (f"rubberband=pitch={pitch}:transients=smooth," if pitch != 1.0 else "") + CHAIN + extra + f",aresample={SR}"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", p, "-af", af, "-ac", "1", q], check=True)
    y, _ = sf.read(q, dtype="float32")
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
        y = synth(ln.get("say", ln["text"]), ln.get("voice", "narr"), None if ln.get("nocheck") else ln["text"])
        lt.append({"t": t + cur, "d": len(y) / SR, "text": ln["text"], "voice": ln.get("voice", "narr"), "who": ln.get("who")})
        seg.append(y); cur += len(y) / SR
        if j < len(lines) - 1:
            seg.append(np.zeros(int(GAP * SR), np.float32)); cur += GAP
    tail = max(PAD, sc.get("min", 0) - cur, sc.get("hold", 0))
    seg.append(np.zeros(int(tail * SR), np.float32)); cur += tail
    timings.append({"start": t, "dur": cur, "lines": lt,
                    "speech_start": lt[0]["t"] if lt else t, "speech_dur": sum(x["d"] for x in lt)})
    chunks.append(np.concatenate(seg)); t += cur
    print(f"{i:02d} {cur:5.2f}s  {(lines[0]['text'][:50] if lines else '-')}", flush=True)
sf.write(f"{out}/voice.wav", np.concatenate(chunks), SR)
json.dump(timings, open(f"{out}/timings.json", "w"), indent=1, ensure_ascii=False)
print("TOTAL", round(t, 2))
