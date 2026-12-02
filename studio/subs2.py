import json, sys, re
story = json.load(open(sys.argv[1], encoding="utf-8"))
B = sys.argv[2]
tm = json.load(open(f"{B}/timings.json"))

def ts(s):
    s = max(0, s); return f"{int(s // 3600)}:{int(s % 3600 // 60):02d}:{s % 60:05.2f}"

head = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Sub,DejaVu Sans,96,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,1,0,0,0,100,100,0,0,1,10,6,5,50,50,0,1
Style: Who,DejaVu Sans,58,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,1,0,0,0,100,100,3,0,3,14,0,5,40,40,0,1
Style: Big,DejaVu Sans,140,&H0000E5FF,&H00FFFFFF,&H00000000,&H96000000,1,0,0,0,100,100,2,0,1,12,7,5,40,40,0,1
Style: Flash,DejaVu Sans,20,&H00FFFFFF,&H00FFFFFF,&H00FFFFFF,&H00FFFFFF,0,0,0,0,100,100,0,0,1,0,0,7,0,0,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
WHO_COL = {"deep": "&H00FFE070&", "old": "&H0080FFB0&", "kid": "&H00FFA0FF&", "mid": "&H0070C8FF&", "high": "&H00FFB0E0&", "robot": "&H00FFFF60&"}
L = []
for sc, t in zip(story["scenes"], tm):
    for ln in t["lines"]:
        raw = ln["text"].split(); words = []
        for w in raw:
            if words and (len(w) <= 2 and not any(ch.isalnum() for ch in w)): words[-1] += " " + w
            else: words.append(w)
        # groupes : max 3 mots et ~15 caractères, sans laisser un petit mot seul
        groups, cur = [], []
        for w in words:
            if cur and (len(cur) >= 3 or len(" ".join(cur + [w])) > 15): groups.append(cur); cur = []
            cur.append(w)
        if cur: groups.append(cur)
        if len(groups) > 1 and len(groups[-1]) == 1 and len(" ".join(groups[-2] + groups[-1])) <= 17:
            last = groups.pop(); groups[-1] = groups[-1] + last
        wts = [sum(len(w) + 2 for w in g) for g in groups]; tot = sum(wts)
        x = ln["t"]
        base = WHO_COL.get(ln["voice"])
        for g, w in zip(groups, wts):
            d = ln["d"] * w / tot
            body = " ".join(g[:-1]).upper()
            if base:
                txt = "{\\c" + base + "}" + body + " {\\c&H00FFFFFF&}" + g[-1].upper()
            else:
                txt = body + " {\\c&H0000E5FF&}" + g[-1].upper()
            k = min(1.0, 15.5 / max(1, len(" ".join(g))))
            anim = "{\\pos(540,1340)\\fscx%d\\fscy%d\\t(0,100,\\fscx%d\\fscy%d)\\t(100,160,\\fscx%d\\fscy%d)}" % (70*k, 70*k, 104*k, 104*k, 100*k, 100*k)
            L.append(f"Dialogue: 1,{ts(x)},{ts(x + d)},Sub,,0,0,0,,{anim}{txt.strip()}")
            x += d
        if ln.get("who"):
            col = (base or "&H0000E5FF&").replace("&H00", "&H00")
            L.append(f"Dialogue: 2,{ts(ln['t'])},{ts(ln['t'] + ln['d'])},Who,,0,0,0,,{{\\pos(540,1205)\\3c{col}\\c&H00111111&}} {ln['who'].upper()} ")
    if sc.get("overlay"):
        ov = sc["overlay"]
        red = sc.get("overlay_red") or bool(re.search(r"RATÉ|ÉCHEC|NON|-\d", ov))
        col = "&H004444FF&" if red else ("&H0055FF55&" if sc.get("overlay_green") else "&H0000E5FF&")
        k = min(1.0, 11.0 / max(1, len(ov)))
        anim = "{\\pos(540,330)\\c" + col + "\\fscx%d\\fscy%d\\t(0,170,\\fscx%d\\fscy%d)\\t(170,280,\\fscx%d\\fscy%d)\\frz-4}" % (30*k, 30*k, 112*k, 112*k, 100*k, 100*k)
        st = t["start"] + sc.get("overlay_at", 0) * t["dur"] + 0.08
        L.append(f"Dialogue: 3,{ts(st)},{ts(t['start'] + t['dur'])},Big,,0,0,0,,{anim}{ov}")
    if "flash" in sc.get("fx", []):
        L.append(f"Dialogue: 4,{ts(t['start'])},{ts(t['start'] + 0.35)},Flash,,0,0,0,,{{\\pos(0,0)\\fad(0,300)\\p1}}m 0 0 l 1080 0 1080 1920 0 1920{{\\p0}}")
open(f"{B}/subs.ass", "w", encoding="utf-8").write(head + "\n".join(L) + "\n")
print(len(L), "sub lines")
