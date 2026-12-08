"""Voix naturelle : Chatterbox Multilingual (Resemble AI, licence MIT), en français.
Même format d'entrée/sortie que tts2.py (voice.wav + timings.json), donc compatible avec make.sh.
usage: <venv chatterbox>/bin/python tts3.py story.json builddir

Chaque voix ("narr", "deep", "kid"...) est clonée depuis un court extrait de référence
studio/voices/<voix>.wav (5-15 s, une seule personne, sans musique). Si l'extrait manque,
il est fabriqué une fois avec Kokoro (tts2.py) puis mis en cache : la prosodie reste naturelle
car c'est Chatterbox qui parle. Pour une voix vraiment humaine, dépose un enregistrement réel.
Nécessite l'accès à huggingface.co (téléchargement du modèle, ~3 Go, la première fois).
"""
import json, sys, os, subprocess, numpy as np, soundfile as sf, torch

HERE = os.path.dirname(os.path.abspath(__file__))
story = json.load(open(sys.argv[1], encoding="utf-8"))
out = sys.argv[2]
os.makedirs(out, exist_ok=True)
torch.set_num_threads(os.cpu_count() or 2)

from chatterbox.mtl_tts import ChatterboxMultilingualTTS
model = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
SR = model.sr

# voix : (expressivité, cfg = rythme posé <-> rapide, température)
VOICES = {
    "narr": (0.6, 0.45, 0.8),
    "excited": (0.9, 0.35, 0.85),
    "whisper": (0.35, 0.5, 0.7),
    "deep": (0.5, 0.5, 0.75),
    "mid": (0.55, 0.45, 0.8),
    "old": (0.45, 0.55, 0.75),
    "kid": (0.8, 0.4, 0.85),
    "high": (0.7, 0.4, 0.8),
    "robot": (0.3, 0.5, 0.6),
}
# extrait de référence partagé : plusieurs « voix » peuvent cloner la même personne
REF_OF = {"excited": "narr", "whisper": "narr", "high": "narr"}
REF_TEXT = "Bonjour ! Aujourd'hui je vais te raconter une histoire incroyable sur le Japon. Tu ne vas pas y croire, écoute bien."
VOICE_DIR = os.environ.get("NF_VOICE_DIR", os.path.join(HERE, "voices"))
os.makedirs(VOICE_DIR, exist_ok=True)


def ref_for(voice):
    name = REF_OF.get(voice, voice if voice in VOICES else "narr")
    path = os.path.join(VOICE_DIR, f"{name}.wav")
    if not os.path.exists(path):  # extrait de secours fabriqué avec Kokoro (voix + hauteur de tts2.py)
        tmp = os.path.join(out, f"_ref_{name}")
        json.dump({"scenes": [{"lines": [{"text": REF_TEXT, "voice": name}]}]}, open(tmp + ".json", "w"))
        subprocess.run(["python3", "tts2.py", tmp + ".json", tmp], cwd=HERE, check=True, stdout=subprocess.DEVNULL)
        os.replace(os.path.join(tmp, "voice.wav"), path)
    return path


def trim(s, thr=0.01):
    idx = np.where(np.abs(s) > thr)[0]
    if len(idx) == 0: return s
    a = max(0, idx[0] - int(0.02 * SR)); b = min(len(s), idx[-1] + int(0.08 * SR))
    return s[a:b]


# Contrôle anti-répétition : Chatterbox répète parfois la fin d'une phrase.
# On retranscrit chaque réplique (faster-whisper) et on coupe juste après le dernier mot attendu.
import re, unicodedata, difflib, librosa
try:
    from faster_whisper import WhisperModel
    ASR = WhisperModel("small", device="cpu", compute_type="int8")
except Exception as e:
    print("ASR indisponible, pas de contrôle anti-répétition:", e); ASR = None


def _norm(w):
    w = unicodedata.normalize("NFD", w.lower())
    return re.sub(r"[^a-z0-9]", "", "".join(c for c in w if unicodedata.category(c) != "Mn"))


def cut_repeats(s, text):
    if ASR is None: return s
    exp = [w for w in map(_norm, re.split(r"[\s'’-]+", text)) if w]
    if len(exp) < 3: return s
    segs, _ = ASR.transcribe(librosa.resample(s, orig_sr=SR, target_sr=16000), language="fr", word_timestamps=True)
    words = [(_norm(w.word), w.end) for sg in segs for w in sg.words]
    words = [(w, e) for w, e in words if w]
    last, prev = exp[-1], exp[-2]
    for i, (w, e) in enumerate(words):
        if i + 1 < 0.6 * len(exp): continue
        if difflib.SequenceMatcher(None, w, last).ratio() >= 0.75 or (i and words[i - 1][0] == prev and len(last) <= 2):
            end = int(min(len(s), (e + 0.12) * SR))
            if len(s) - end > 0.35 * SR:
                print(f"   coupe répétition: {len(s)/SR:.2f}s -> {end/SR:.2f}s")
                f = min(int(0.03 * SR), end); s = s[:end].copy(); s[-f:] *= np.linspace(1, 0, f)
            return s
    return s


CHAIN = "highpass=f=80,equalizer=f=3000:t=q:w=1.2:g=2,acompressor=threshold=-20dB:ratio=3:attack=5:release=80:makeup=1.5"
EXTRA = {"whisper": ",volume=0.8,highpass=f=300", "robot": ",aecho=0.8:0.6:12:0.5"}
_conds = {}


def synth(text, voice):
    ex, cfg, temp = VOICES.get(voice, VOICES["narr"])
    ref = ref_for(voice)
    if _conds.get("cur") != (ref, ex):
        model.prepare_conditionals(ref, exaggeration=ex)
        _conds["cur"] = (ref, ex)
    with torch.inference_mode():
        w = model.generate(text, language_id="fr", exaggeration=ex, cfg_weight=cfg, temperature=temp)
    s = trim(cut_repeats(trim(w.squeeze(0).cpu().numpy().astype(np.float32)), text))
    a, b = os.path.join(out, "_a.wav"), os.path.join(out, "_b.wav")
    sf.write(a, s, SR)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", a, "-af", CHAIN + EXTRA.get(voice, "") + f",aresample={SR}", "-ac", "1", b], check=True)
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
    print(f"{i:02d} {cur:5.2f}s  {(lines[0]['text'][:50] if lines else '-')}", flush=True)
sf.write(f"{out}/voice.wav", np.concatenate(chunks), SR)
json.dump(timings, open(f"{out}/timings.json", "w"), indent=1, ensure_ascii=False)
print("TOTAL", round(t, 2))
