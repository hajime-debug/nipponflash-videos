"""Fabrique une vidéo BOBBLE. usage : python3 bobble/monter.py <nom> voix|estime|planche|video
Histoire : bobble/histoires/<nom>.py avec PLANS = [dict(dit="texte du plan", bg=…, acteurs=[…], sfx=[("pop", 0.5)], …)], MUSIQUE, VOIX, VITESSE.
Chaque plan commence sur le premier mot de son texte ; une phrase (. ! ?) peut couvrir plusieurs plans."""
import sys, json, os, re, subprocess as sp, importlib.util
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); ST = os.path.dirname(HERE); N, STEP = sys.argv[1:3]; B = f"{ST}/build_{N}"; os.makedirs(B, exist_ok=True)
spec = importlib.util.spec_from_file_location("h", f"{HERE}/histoires/{N}.py"); h = importlib.util.module_from_spec(spec); spec.loader.exec_module(h)
OMNI = os.environ.get("OMNI", "/home/claude/omni/bin/python"); VIT = getattr(h, "VITESSE", 1.12); mots = lambda s: [w for w in re.sub(r"\s+([!?:;»%])", "\u00a0\\1", s.replace("« ", "«\u00a0")).split(" ") if w]
def phrases():
    out, cur, say = [], "", ""
    for p in h.PLANS:
        cur = (cur + " " + p["dit"]).strip(); say = (say + " " + p.get("say", p["dit"])).strip()
        if re.search(r"[.!?…»]\s*$", p["dit"]) and not p.get("lie"): out.append(dict(text=cur, say=say, voice=p.get("voix", getattr(h, "VOIX", "narr")))); cur = say = ""
    if cur: out.append(dict(text=cur, say=say, voice=getattr(h, "VOIX", "narr")))
    return out
def sh(c, **k): print("$", " ".join(c)[:150], flush=True); sp.run(c, check=True, **k)
if STEP == "voix":
    json.dump(dict(scenes=phrases(), music=getattr(h, "MUSIQUE", "suspense")), open(f"{B}/s.json", "w"), ensure_ascii=False)
    env = dict(os.environ, NF_OMNI_STEPS=os.environ.get("NF_OMNI_STEPS", "16"), NF_OMNI_TRIES=os.environ.get("NF_OMNI_TRIES", "3")); sh([OMNI, f"{ST}/tts5.py", f"{B}/s.json", B], env=env)
    # silences resserrés (0,10 s, ou pause="…" après un plan) puis accélération sans changer la hauteur
    tm = json.load(open(f"{B}/timings.json")); y, sr = sf.read(f"{B}/voice.wav", dtype="float32"); out, t, nt = [], 0.0, []; pa = {}; k = 0
    for p in h.PLANS:
        if re.search(r"[.!?…»]\s*$", p["dit"]) and not p.get("lie"): pa[k] = p.get("pause", 0.1); k += 1
    for i, sc in enumerate(tm):
        for l in sc["lines"]:
            s = y[int(l["t"] * sr):int((l["t"] + l["d"]) * sr)]; k = np.where(np.abs(s) > .018)[0]; s = s[max(0, k[0] - int(.03 * sr)):k[-1] + int(.07 * sr)] if len(k) else s; l["d"] = len(s) / sr; nt.append(dict(t=t / VIT, d=l["d"] / VIT, text=l["text"])); out += [s, np.zeros(int(pa.get(i, .1) * VIT * sr), np.float32)]; t += l["d"] + pa.get(i, .1) * VIT
    sf.write(f"{B}/_v.wav", np.concatenate(out), sr); sh(["ffmpeg", "-y", "-loglevel", "error", "-i", f"{B}/_v.wav", "-af", f"rubberband=tempo={VIT}:transients=crisp:formant=preserved", "-ar", str(sr), f"{B}/voix.wav"])
    os.makedirs(f"{B}/m", exist_ok=True); json.dump([dict(lines=[l]) for l in nt], open(f"{B}/m/timings.json", "w"), ensure_ascii=False); sh(["cp", f"{B}/voix.wav", f"{B}/m/voice.wav"]); sh([OMNI, f"{HERE}/mots.py", f"{B}/m", f"{B}/mots.json"]); sys.exit()
if STEP == "estime":
    t, out = 0.05, []
    for p in h.PLANS:
        for w in mots(p["dit"]): d = .07 + .045 * len(w); out.append(dict(w=w, a=round(t, 3), b=round(t + d, 3))); t += d + .01
        if re.search(r"[.!?…]$", p["dit"]): t += .12
    json.dump(out, open(f"{B}/mots.json", "w"), ensure_ascii=False)
W = json.load(open(f"{B}/mots.json")); i, plans = 0, []
for p in h.PLANS:
    n = len(mots(p["dit"])); ws = W[i:i + n]; assert ws, p["dit"]; q = {k: v for k, v in p.items() if k not in ("dit", "say", "pause", "sfx", "lie", "voix")}; ws[0]["cut"] = 1; q["a"] = 0 if not plans else max(plans[-1]["a"] + .3, ws[0]["a"] - .05); q["sfx"] = p.get("sfx", []); q["dit"] = p["dit"]; plans.append(q); i += n
assert i == len(W), (i, len(W)); fin = W[-1]["b"] + getattr(h, "FIN", .5)
for a, b in zip(plans, plans[1:] + [dict(a=fin)]): a["b"] = b["a"]
json.dump(dict(plans=plans, fin=fin), open(f"{B}/plans.json", "w"), ensure_ascii=False); json.dump(W, open(f"{B}/mots.json", "w"), ensure_ascii=False)
d = [p["b"] - p["a"] for p in plans]; print(f"{len(plans)} plans, {fin:.1f} s, moyenne {np.mean(d):.1f} s, le plus long {max(d):.1f} s ; mots/min {len(W) / fin * 60:.0f}")
for p in plans:
    if p["b"] - p["a"] > 3.6: print("  plan long :", round(p["b"] - p["a"], 1), p["dit"])
env = dict(os.environ, NODE_PATH=sp.run(["npm", "root", "-g"], capture_output=True, text=True).stdout.strip())
if os.path.exists(f"{HERE}/histoires/{N}.js"): sh(["cp", f"{HERE}/histoires/{N}.js", f"{B}/extra.js"])
if STEP in ("planche", "estime"):
    sh(["node", f"{HERE}/render.js", B, "planche"], env=env); n = len(plans) * 2
    for k in range(0, n, 16): sh(["ffmpeg", "-y", "-loglevel", "error", "-start_number", str(k), "-i", f"{B}/img_%03d.jpg", "-vf", "scale=300:-1,tile=8x2", "-frames:v", "1", f"{B}/planche_{k // 16}.jpg"])
if STEP == "video":
    # son : voix + musique + bruitages (un souffle léger à chaque changement de plan)
    ev = []
    for k, p in enumerate(plans):
        if k: ev.append(["swish", p["a"] - .04, .22])
        for s in p["sfx"]: ev.append([s[0], p["a"] + s[1] * (p["b"] - p["a"]), s[2] if len(s) > 2 else .8])
    json.dump(dict(music=getattr(h, "MUSIQUE", "suspense"), scenes=[dict(sfx=[[a, b + 1.5001] for a, b, _ in ev])]), open(f"{B}/s2.json", "w")); json.dump(dict(ev=ev, fin=fin), open(f"{B}/ev.json", "w"))
    sh(["python3", f"{HERE}/son.py", B]); sh(["node", f"{HERE}/render.js", B, "video"], env=env); os.makedirs(f"{ST}/out", exist_ok=True)
    sh(["ffmpeg", "-y", "-loglevel", "error", "-i", f"{B}/frames.mp4", "-i", f"{B}/mix.wav", "-c:v", "libx264", "-preset", "slow", "-crf", "17", "-maxrate", "8M", "-bufsize", "16M", "-pix_fmt", "yuv420p", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-shortest", "-movflags", "+faststart", f"{ST}/out/NipponFlash_{N}.mp4"]); print("FINI", f"{ST}/out/NipponFlash_{N}.mp4")
