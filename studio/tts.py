import json, sys, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

story_path = sys.argv[1] if len(sys.argv) > 1 else "story.json"
out = sys.argv[2] if len(sys.argv) > 2 else "build"
story = json.load(open(story_path, encoding="utf-8"))
k = Kokoro("models/kokoro.onnx", "models/voices.bin")
PAD = 0.35
chunks, timings, t = [], [], 0.0
sr = 24000
for i, sc in enumerate(story["scenes"]):
    s, sr = k.create(sc["text"], voice=sc.get("voice", story["voice"]), speed=story.get("speed", 1.0), lang="fr-fr")
    pad = np.zeros(int(PAD * sr), dtype=s.dtype)
    lead = np.zeros(int(0.15 * sr), dtype=s.dtype) if i == 0 else np.zeros(0, dtype=s.dtype)
    seg = np.concatenate([lead, s, pad])
    dur = len(seg) / sr
    timings.append({"start": t, "dur": dur, "speech_start": t + len(lead) / sr, "speech_dur": len(s) / sr})
    chunks.append(seg)
    t += dur
sf.write(f"{out}/voice.wav", np.concatenate(chunks), sr)
json.dump(timings, open(f"{out}/timings.json", "w"), indent=1)
print("total", round(t, 2))
