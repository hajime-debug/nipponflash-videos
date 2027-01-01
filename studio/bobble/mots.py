# Mots minutés pour le moteur toon (NipponFlash), sans téléchargement bloqué : on part des répliques de tts5.py
# (build_<nom>/timings.json : début et durée exacts de chaque phrase) et on place les mots dans chaque phrase avec
# faster-whisper (word_timestamps) aligné sur le texte connu (difflib). Mots non reconnus : interpolés dans la phrase.
# usage : /home/claude/omni/bin/python scripts/mots_nf.py ../build_<nom> src/shorts/<nom>-words.json
import sys, json, re, unicodedata, difflib
import numpy as np, soundfile as sf, librosa
from faster_whisper import WhisperModel

B, out = sys.argv[1], sys.argv[2]
tm = json.load(open(f"{B}/timings.json", encoding="utf-8"))
y, sr = sf.read(f"{B}/voice.wav", dtype="float32")
if y.ndim > 1: y = y.mean(1)
asr = WhisperModel("small", device="cpu", compute_type="int8")
norm = lambda s: re.sub(r"[^a-z0-9']", "", unicodedata.normalize("NFD", s.lower().replace("’", "'").replace("œ", "oe")).encode("ascii", "ignore").decode())
res = []
for sc in tm:
    for ln in sc["lines"]:
        t0, d = ln["t"], ln["d"]
        txt = re.sub(r" ([!?:;»])", " \\1", re.sub(r"« ", "« ", ln["text"]))
        W = [w for w in txt.split(" ") if w]
        seg = y[int(t0 * sr): int((t0 + d) * sr)]
        a16 = librosa.resample(seg, orig_sr=sr, target_sr=16000) if sr != 16000 else seg
        segs, _ = asr.transcribe(a16, language="fr", word_timestamps=True)
        hw = [(norm(w.word), w.start, w.end) for s in segs for w in (s.words or []) if norm(w.word)]
        a = [norm(w) for w in W]; b = [h[0] for h in hw]
        tim = [None] * len(W)
        for blk in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
            for k in range(blk.size): tim[blk.a + k] = (hw[blk.b + k][1], hw[blk.b + k][2])
        # interpolation des mots non reconnus (proportionnelle au nombre de lettres)
        n = len(W); cl = [max(1, len(x)) for x in a]
        i = 0
        while i < n:
            if tim[i] is not None: i += 1; continue
            j = i
            while j < n and tim[j] is None: j += 1
            s0 = tim[i - 1][1] if i > 0 else 0.0
            s1 = tim[j][0] if j < n else d - 0.05
            if s1 <= s0: s1 = s0 + 0.08 * (j - i)
            tot = sum(cl[i:j]); acc = s0
            for k in range(i, j):
                dur = (s1 - s0) * cl[k] / tot; tim[k] = (acc, acc + dur); acc += dur
            i = j
        for w, (ta, tb) in zip(W, tim):
            res.append({"w": w, "a": round(t0 + max(0.0, ta), 3), "b": round(t0 + min(d, max(tb, ta + 0.05)) + 0.04, 3)})
        nb = sum(1 for x in tim if x)
json.dump(res, open(out, "w", encoding="utf-8"), ensure_ascii=False)
print(len(res), "mots, fin", res[-1]["b"], "s")
print(" ".join(f"{x['w']}@{x['a']:.2f}" for x in res))
