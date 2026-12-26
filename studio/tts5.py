"""Voix D (option) : OmniVoice (k2-fsa, poids CC-BY-NC = usage NON commercial uniquement ; à remplacer si la chaîne est monétisée).
Clonage à partir d'extraits humains du dossier voices/ (MLS/LibriVox, CC BY 4.0). Même format que tts4.py (voice.wav + timings.json).
usage: /home/claude/omni/bin/python tts5.py story.json builddir   (venv : pip install omnivoice faster-whisper)
"""
import json, sys, os, subprocess, numpy as np, soundfile as sf, torch
from omnivoice.models.omnivoice import OmniVoice

story = json.load(open(sys.argv[1], encoding="utf-8"))
out = sys.argv[2]
os.makedirs(out, exist_ok=True)
torch.set_num_threads(os.cpu_count() or 2)
HERE = os.path.dirname(os.path.abspath(__file__))
model = OmniVoice.from_pretrained("k2-fsa/OmniVoice", device_map="cpu", dtype=torch.float32)
SR = model.sampling_rate
# voix du studio -> (extrait de référence, pitch rubberband, filtre en plus)
VOICES = {   # voix du studio -> (extrait de référence | "pocket:<voix>", pitch rubberband, filtre en plus)
    # Choix de Hajime (2026-12-08) : fille/Yuki = « voix créée » OmniVoice (fille_ref) ; méchant = homme âgé OmniVoice (mechant_ref) ;
    # vieil homme = voix Pocket « charles » (comme avant).
    "narr": ("fille", 1.0, ""),
    "excited": ("fille", 1.03, ""),
    "whisper": ("fille", 1.0, ",volume=0.8,highpass=f=300"),
    "high": ("fille", 1.06, ""),
    "kid": ("fille", 1.18, ""),
    "old": ("narr", 0.92, ""),
    "deep": ("deep", 1.0, ""),
    "mid": ("deep", 1.06, ""),
    "boy": ("deep", 1.14, ""),   # garçon de 14 ans (Hiro, ecolenuit3)
    "robot": ("deep", 1.0, ",aecho=0.8:0.6:12:0.5"),
    "mechant": ("mechant", 1.0, ""),
    "creepy": ("mechant", 0.95, ",aecho=0.8:0.7:60:0.4"),
    "oldman": ("pocket:charles", 0.9, ""),
    "neige": ("fille", 0.9, ",aecho=0.8:0.75:80:0.45,highpass=f=180"),   # la femme des neiges (neige1) : voix de femme, écho glacé
}
REFS = json.load(open(os.path.join(HERE, "voices", "refs.json"), encoding="utf-8"))

CHAIN = "highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=5:release=80:makeup=1.5"
_states = {}


def state(name):
    if name not in _states:
        r = REFS[name]
        _states[name] = model.create_voice_clone_prompt(ref_audio=os.path.join(HERE, "voices", r["file"]), ref_text=r["text"])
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


_NB = "zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf vingt".split()
def _nb(m):  # Whisper écrit « 31 » ou « 3h » : on remet en lettres pour comparer (sinon la phrase est régénérée pour rien)
    n = int(m.group(1)); h = " heures" if m.group(2) else ""
    if n <= 20: return " " + _NB[n] + h + " "
    if n < 70: d, u = divmod(n, 10); return " " + ["", "", "vingt", "trente", "quarante", "cinquante", "soixante"][d] + (" et un" if u == 1 else " " + _NB[u] if u else "") + h + " "
    return m.group(0)


def _words(t):
    t = re.sub(r"(\d+)\s*(h\b)?", _nb, t.lower())
    t = unicodedata.normalize("NFD", t)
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
    for k in range(int(os.environ.get("NF_OMNI_TRIES", "3"))):
        if name.startswith("pocket:"):
            tmp = os.path.join(out, "_p.wav")
            subprocess.run([os.environ.get("PTTS", "/home/claude/ptts/bin/python"), os.path.join(HERE, "pocket_line.py"), name[7:], text, tmp], check=True, capture_output=True)
            import librosa as _lr
            pa, psr = sf.read(tmp, dtype="float32"); s = trim(_lr.resample(pa, orig_sr=psr, target_sr=SR) if psr != SR else pa)
        else:
            a = model.generate(text=text, language="fr", voice_clone_prompt=state(name), num_step=int(os.environ.get("NF_OMNI_STEPS", "16")))
            s = trim(np.asarray(a[0], dtype=np.float32))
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
    lines = sc.get("lines") or ([{"text": sc["text"], "say": sc.get("say", sc["text"]), "voice": sc.get("voice", "narr"), "nocheck": sc.get("nocheck")}] if sc.get("text") else [])
    seg = [np.zeros(int((LEAD if i == 0 else 0.0) * SR), np.float32)]
    cur = len(seg[0]) / SR
    lt = []
    if sc.get("delay"):
        seg.append(np.zeros(int(sc["delay"] * SR), np.float32)); cur += sc["delay"]
    for j, ln in enumerate(lines):
        # cache par réplique (reprise après un arrêt, ex. manque de mémoire) : build/lines/<scène>_<réplique>.wav + .txt (texte|voix)
        cdir = os.path.join(out, "lines"); os.makedirs(cdir, exist_ok=True)
        cw, ck = os.path.join(cdir, f"{i:02d}_{j}.wav"), os.path.join(cdir, f"{i:02d}_{j}.txt")
        key = ln.get("say", ln["text"]) + "|" + ln.get("voice", "narr")
        if os.path.exists(cw) and os.path.exists(ck) and open(ck, encoding="utf-8").read() == key:
            y, _ = sf.read(cw, dtype="float32")
        else:
            y = synth(ln.get("say", ln["text"]), ln.get("voice", "narr"), None if ln.get("nocheck") else ln["text"])
            sf.write(cw, y, SR); open(ck, "w", encoding="utf-8").write(key)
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
