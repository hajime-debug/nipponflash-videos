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
Style: Choice,DejaVu Sans,74,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,1,0,0,0,100,100,1,0,3,22,0,5,40,40,0,1
Style: Cmt,DejaVu Sans,50,&H00111111,&H00FFFFFF,&H00FFFFFF,&H00000000,0,0,0,0,100,100,0,0,3,26,0,5,40,40,0,1
Style: Badge,DejaVu Sans,60,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,1,0,0,0,100,100,2,0,3,16,0,7,40,40,0,1
Style: Flash,DejaVu Sans,20,&H00FFFFFF,&H00FFFFFF,&H00FFFFFF,&H00FFFFFF,0,0,0,0,100,100,0,0,1,0,0,7,0,0,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
WHO_COL = {"neige": "&H00FFD890&", "mechant": "&H004040FF&", "oldman": "&H0080C0FF&", "creepy": "&H004040FF&", "deep": "&H00FFE070&", "old": "&H0080FFB0&", "kid": "&H00FFA0FF&", "mid": "&H0070C8FF&", "high": "&H00FFB0E0&", "robot": "&H00FFFF60&"}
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
        k = min(1.0, 11.0 / max(1, max(len(x) for x in ov.split("\\N"))))
        anim = "{\\pos(540,330)\\c" + col + "\\fscx%d\\fscy%d\\t(0,170,\\fscx%d\\fscy%d)\\t(170,280,\\fscx%d\\fscy%d)\\frz-4}" % (30*k, 30*k, 112*k, 112*k, 100*k, 100*k)
        st = t["start"] + sc.get("overlay_at", 0) * t["dur"] + 0.08
        L.append(f"Dialogue: 3,{ts(st)},{ts(t['start'] + t['dur'])},Big,,0,0,0,,{anim}{ov}")
    # --- éléments interactifs ---
    st0, end0 = t["start"], t["start"] + t["dur"]
    if sc.get("badge"):  # ex. "ÉPISODE 3" en haut à gauche, toute la scène
        L.append(f"Dialogue: 5,{ts(st0)},{ts(end0)},Badge,,0,0,0,,{{\\pos(50,70)\\3c&H003020E0&}} {sc['badge']} ")
    if sc.get("comment"):  # VRAI commentaire d'un spectateur (jamais inventé) : {"user": "...", "text": "..."}
        c = sc["comment"]; at = st0 + sc.get("comment_at", 0.05) * t["dur"]
        txt = c["text"] if len(c["text"]) <= 60 else c["text"][:57] + "…"
        L.append(f"Dialogue: 5,{ts(at)},{ts(end0)},Cmt,,0,0,0,,{{\\pos(540,560)\\fscx60\\fscy60\\t(0,150,\\fscx100\\fscy100)}}{{\\c&H00808080&\\fs52}}{c.get('user', 'Un abonné')} a commenté :\\N{{\\c&H00111111&\\fs72\\b1}}{txt}")
    if sc.get("choices"):  # ["VENDRE", "PARIER", "AUTRE IDÉE ?"] -> panneaux 1/2/3 qui apparaissent un par un
        cols = ["&H003C3CE6&", "&H00D2961E&", "&H0032B432&", "&H0000A5FF&"]
        at = st0 + sc.get("choices_at", 0.2) * t["dur"]
        n = len(sc["choices"])
        for k, ch in enumerate(sc["choices"]):
            y = 640 + k * 175 - (n - 3) * 80
            a = at + k * sc.get("choices_step", 0.45)  # choices_step : secondes entre deux panneaux (calés sur la voix)
            L.append(f"Dialogue: 6,{ts(a)},{ts(end0)},Choice,,0,0,0,,{{\\pos(540,{y})\\3c{cols[k % 4]}\\fscx40\\fscy40\\t(0,140,\\fscx108\\fscy108)\\t(140,220,\\fscx100\\fscy100)}} {k + 1}  {ch.upper()} ")
        cta = sc.get("choices_cta", "RÉPONDS EN COMMENTAIRE !")
        a = at + n * sc.get("choices_step", 0.45)
        L.append(f"Dialogue: 6,{ts(a)},{ts(end0)},Big,,0,0,0,,{{\\pos(540,{640 + n * 175 - (n - 3) * 80 + 20})\\fs58\\c&H00FFFFFF&\\t(0,400,\\fscx106\\fscy106)\\t(400,800,\\fscx100\\fscy100)}}{cta}")
    if sc.get("countdown"):  # compte à rebours N..1 à la fin de la scène (laisse le temps de répondre)
        n = int(sc["countdown"]); a = end0 - n
        for k in range(n):
            L.append(f"Dialogue: 7,{ts(a + k)},{ts(a + k + 0.95)},Big,,0,0,0,,{{\\pos(900,330)\\fs170\\c&H0000E5FF&\\fscx140\\fscy140\\t(0,250,\\fscx100\\fscy100)}}{n - k}")
    if "flash" in sc.get("fx", []):
        L.append(f"Dialogue: 4,{ts(t['start'])},{ts(t['start'] + 0.35)},Flash,,0,0,0,,{{\\pos(0,0)\\fad(0,300)\\p1}}m 0 0 l 1080 0 1080 1920 0 1920{{\\p0}}")
open(f"{B}/subs.ass", "w", encoding="utf-8").write(head + "\n".join(L) + "\n")
print(len(L), "sub lines")
