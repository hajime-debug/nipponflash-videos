import json, sys
story = json.load(open(sys.argv[1], encoding="utf-8"))
timings = json.load(open(f"{sys.argv[2]}/timings.json"))
out = f"{sys.argv[2]}/subs.ass"

def ts(s):
    return f"{int(s // 3600)}:{int(s % 3600 // 60):02d}:{s % 60:05.2f}"

head = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Sub,DejaVu Sans,92,&H00FFFFFF,&H00FFFFFF,&H00000000,&H90000000,1,0,0,0,100,100,0,0,1,9,5,5,60,60,0,1
Style: Big,DejaVu Sans,150,&H0000E5FF,&H00FFFFFF,&H00000000,&H90000000,1,0,0,0,100,100,2,0,1,11,6,5,40,40,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
lines = []
N = 3
for sc, tm in zip(story["scenes"], timings):
    words = sc["text"].split()
    groups = [words[i:i + N] for i in range(0, len(words), N)]
    weights = [sum(len(w) + 1 for w in g) for g in groups]
    tot = sum(weights)
    t = tm["speech_start"]
    for g, w in zip(groups, weights):
        d = tm["speech_dur"] * w / tot
        txt = " ".join(x.upper() for x in g[:-1])
        last = "{\\c&H0000E5FF&}" + g[-1].upper()
        anim = "{\\pos(540,1330)\\fscx75\\fscy75\\t(0,110,\\fscx100\\fscy100)}"
        lines.append(f"Dialogue: 1,{ts(t)},{ts(t + d)},Sub,,0,0,0,,{anim}{(txt + ' ' + last).strip()}")
        t += d
    if sc.get("overlay"):
        col = "&H004444FF&" if any(k in sc["overlay"] for k in ("RATÉ", "-20")) else "&H0000E5FF&"
        anim = "{\\pos(540,330)\\c" + col + "\\fscx30\\fscy30\\t(0,180,\\fscx110\\fscy110)\\t(180,300,\\fscx100\\fscy100)\\frz-4}"
        lines.append(f"Dialogue: 2,{ts(tm['start'] + 0.1)},{ts(tm['start'] + tm['dur'])},Big,,0,0,0,,{anim}{sc['overlay']}")
open(out, "w", encoding="utf-8").write(head + "\n".join(lines) + "\n")
print(len(lines), "lines")
