import json
# Classroom: DESKS x in {-7.5,-2.5,2.5,7.5}, z in {-3,1.8,6.6}; chair seat at z+1.6 (y=0 => assis)
DX = [-7.5, -2.5, 2.5, 7.5]; DZ = [-3, 1.8, 6.6]
STU = ["student_f", "student_m", "friend_a", "student_m", "student_f", "friend_b", "student_m", "student_f", "student_m", "student_f", "student_m"]

def seated(act="sit+none", face="neutral", yuki_act=None, yuki_face=None, skip=()):
    out, k = [], 0
    for zi, z in enumerate(DZ):
        for xi, x in enumerate(DX):
            if (xi, zi) == (2, 1):
                out.append({"id": "yuki", "style": "yuki_school", "pos": [x, z + 1.6], "ry": 180, "act": yuki_act or act, "face": yuki_face or face}); continue
            if (xi, zi) in skip: k += 1; continue
            out.append({"id": f"s{k}", "style": STU[k % len(STU)], "pos": [x, z + 1.6], "ry": 180, "act": act, "face": face, "phase": k * 0.7}); k += 1
    return out

def cleaners(face="happy", yuki=None, only=None):
    # élèves debout qui nettoient dans les allées
    spots = [(-5, -5.5, "clean", "broom", 20), (0, -4.5, "clean", "broom", -30), (5, -5.5, "clean", "broom", 40), (-10, 0, "clean", None, 90),
             (-5, 4, "clean", "broom", 160), (0, 9.5, "clean", "broom", 200), (5, 9.5, "clean", "broom", 170), (10, 0.5, "point", None, -90),
             (-5, 10, "clean", "broom", 120), (9.8, 7, "clean", None, -90)]
    out = []
    for k, (x, z, a, p, r) in enumerate(spots):
        if only is not None and k not in only: continue
        d = {"id": f"s{k}", "style": STU[k % len(STU)], "pos": [x, z], "ry": r, "act": a, "face": face, "phase": k * 0.9}
        if p: d["prop"] = p
        out.append(d)
    if yuki: out.append({"id": "yuki", "style": "yuki_school", **yuki})
    return out

prof = lambda **kw: {"id": "prof", "style": "teacher", "pos": kw.pop("pos", [3.5, -8.3]), "ry": kw.pop("ry", 0), "act": kw.pop("act", "idle"), "face": kw.pop("face", "happy"), **kw}
FRONT = {"type": "free", "from": [-2, 11, -8.5], "to": [2, 10.5, -8], "look": [0, 2.5, 4]}
WIDE2 = {"type": "free", "from": [7, 11.5, 17], "to": [5, 10.5, 14], "look": [0, 2.5, -3]}
WIDE = {"type": "shot", "name": "wide"}

story = {"name": "ecole", "music": "school", "scenes": [
    {"set": "school_yard", "text": "Dans cette école au Japon, tout le monde fait un truc bizarre après les cours… sauf moi !",
     "overlay": "1ER JOUR", "fx": ["petals"],
     "actors": [{"id": "yuki", "style": "yuki_school", "pos": [0, 12], "to": [0, 17], "act": "walk", "face": "happy"},
                {"crowd": 12, "area": [-12, -6, 12, 8], "styles": ["student_f", "student_m", "friend_a", "friend_b"], "act": "walk", "to": [0, 5], "seed": 4}],
     "cam": {"type": "orbit", "target": "yuki", "angle": [-10, 12], "dist": [15, 11.5], "height": [5.5, 5.2], "lookY": 4.8}},
    {"set": "classroom", "text": "La cloche sonne. Fin des cours. Tout le monde se lève… et salue la prof.",
     "actors": seated("sit+none", "neutral") + [prof(act="bow")], "cam": WIDE,
     "sfx": [["bell_shrine", 0.05], ["ding", 0.12]]},
    {"set": "classroom", "lines": [{"text": "C'est l'heure du ménage !", "voice": "mid", "who": "La prof"}],
     "actors": seated("sit+cheer", "happy", yuki_act="sit+none", yuki_face="surprised") + [prof(act="point", face="laugh")],
     "cam": {"type": "free", "from": [4.4, 6.5, -2.7], "to": [4.1, 6.3, -3.4], "look": [3.5, 5.2, -8.3]}, "min": 2.0},
    {"set": "classroom", "text": "Et là, tout le monde sort des balais, des seaux, des chiffons… et nettoie la classe !",
     "overlay": "QUOI ?!", "overlay_at": 0.55,
     "actors": cleaners(yuki={"pos": [2.5, 3.4], "ry": 200, "act": "shock", "face": "shock"}), "cam": WIDE2, "fx": [{"type": "sparkle", "target": "s1"}], "sfx": [["swish", 0.3], ["swish", 0.6]]},
    {"set": "classroom", "lines": [{"text": "Attendez ! Il n'y a pas de femme de ménage ?!", "voice": "excited"}],
     "actors": cleaners(only=[1, 2, 4], yuki={"pos": [2.5, 3.4], "ry": 200, "act": "shock", "face": "shock"}),
     "cam": {"type": "orbit", "target": "yuki", "angle": [200, 212], "dist": [8.5, 7], "height": [5.6, 5.4], "lookY": 4.9}, "fx": ["shake"], "sfx": [["gasp", 0.05]]},
    {"set": "classroom", "lines": [{"text": "Non ! Au Japon, ce sont les élèves qui nettoient leur école. Ça s'appelle le o-sôji.", "say": "Non ! Au Japon, ce sont les élèves qui nettoient leur école. Ça s'appelle le osodji.", "voice": "mid", "who": "La prof"}],
     "overlay": "O-SÔJI = MÉNAGE", "overlay_green": True,
     "actors": cleaners(only=[0], yuki={"pos": [2.5, 0.2], "ry": 200, "act": "think", "face": "surprised"}) + [prof(pos=[1, -5.6], ry=20, act="point", face="happy")],
     "cam": {"type": "orbit", "target": "prof", "angle": [40, 32], "dist": [10.5, 9], "height": [5.4, 5.3], "lookY": 4.6, "lookX": 0.8}},
    {"set": "classroom", "text": "Tous les jours, environ quinze minutes. Les classes, les couloirs… et même les toilettes.",
     "overlay": "MÊME LES TOILETTES", "overlay_red": True, "overlay_at": 0.6,
     "actors": cleaners(yuki={"pos": [2.5, 3.4], "ry": 30, "act": "none", "face": "neutral", "face2": "shock", "faceAt": 0.6}),
     "cam": {"type": "free", "from": [-10, 9.5, 13], "to": [-8, 8.5, 11], "look": [2, 3, -2]}, "sfx": [["tick", 0.2], ["boing", 0.62]]},
    {"set": "classroom", "text": "Bon. Je prends un balai. Ça ne peut pas être si difficile.",
     "actors": cleaners(only=[1, 4], yuki={"pos": [2.5, 3.4], "ry": 20, "act": "pose", "face": "determined", "prop": "broom"}),
     "cam": {"type": "orbit", "target": "yuki", "angle": [30, 16], "dist": [10, 8], "height": [4.6, 5.0], "lookY": 4.8}, "fx": [{"type": "sparkle", "target": "yuki"}], "sfx": [["drum", 0.55]]},
    {"set": "classroom", "text": "Essai numéro un : je balaie trop fort… et toute la poussière vole sur le délégué.",
     "overlay": "ESSAI 1 : RATÉ", "overlay_at": 0.6,
     "actors": [{"id": "yuki", "style": "yuki_school", "pos": [1.5, 3.4], "ry": 270, "act": "clean", "speed": 2.4, "face": "determined", "face2": "surprised", "faceAt": 0.6, "prop": "broom"},
                {"id": "del", "style": "student_m", "pos": [-2.5, 3.4], "ry": 90, "act": "idle", "act2": "cough", "act2At": 0.5, "face": "neutral", "face2": "cry", "faceAt": 0.5}],
     "fx": [{"type": "smoke", "target": "del", "time": 0.42, "n": 22, "size": 3.4, "color": 13414775}],
     "cam": {"type": "free", "from": [0, 7.5, 13.5], "to": [-0.4, 7.2, 12], "look": [-0.5, 4.2, 3.4]}, "sfx": [["swish", 0.15], ["swish", 0.3], ["poof", 0.45], ["fail", 0.62]]},
    {"set": "classroom", "text": "Essai numéro deux : je renverse le seau d'eau… et je glisse dedans.",
     "overlay": "ESSAI 2 : RATÉ", "overlay_at": 0.6,
     "actors": [{"id": "yuki", "style": "yuki_school", "pos": [5, 2.0], "to": [5, 4.2], "move": [0.2, 0.55], "ry": 0, "act": "walk", "act2": "fall", "act2At": 0.55, "face": "happy", "face2": "cry", "faceAt": 0.5, "prop": "broom"}],
     "fx": ["shake", {"type": "smoke", "at": [5, 0.3, 5.0], "time": 0.47, "n": 12, "size": 1.6, "color": 8441087}],
     "cam": {"type": "free", "from": [5.2, 6.5, 14], "to": [5.1, 5.8, 12.5], "look": [5, 2.4, 4]}, "sfx": [["splash", 0.48], ["crash", 0.56], ["fail", 0.64]]},
    {"set": "classroom", "lines": [{"text": "Viens, je vais te montrer ! On balaie doucement, vers le fond de la classe.", "voice": "high", "who": "Hana"}],
     "actors": [{"id": "hana", "style": "friend_a", "pos": [0.4, 6.5], "ry": 50, "act": "clean", "face": "laugh", "prop": "broom"},
                {"id": "yuki", "style": "yuki_school", "pos": [3.6, 6.5], "ry": -50, "act": "nod", "face": "happy"}],
     "cam": {"type": "free", "from": [1.8, 6.8, 15.5], "to": [1.6, 6.6, 13.5], "look": [1.6, 4.3, 6.2]}},
    {"set": "classroom", "text": "Alors on nettoie ensemble. Les tables, le tableau, les fenêtres… Et franchement ? C'est presque amusant.",
     "actors": cleaners(face="laugh", yuki={"pos": [2.5, 3.4], "ry": 160, "act": "clean", "face": "laugh", "prop": "broom"}),
     "cam": {"type": "orbit", "target": "yuki", "angle": [165, 195], "dist": [11, 10], "height": [8.5, 8], "lookY": 4.0}, "fx": [{"type": "sparkle", "target": "yuki"}, {"type": "notes", "target": "yuki"}], "sfx": [["sparkle", 0.3], ["swish", 0.5]]},
    {"set": "classroom", "text": "Et c'est pour ça que les écoles japonaises sont si propres : quand c'est toi qui nettoies, tu salis beaucoup moins !",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": seated("sit+none", "happy", yuki_face="proud"), "fx": [{"type": "sparkle", "target": "s4"}, {"type": "sparkle", "target": "s7"}],
     "cam": FRONT, "sfx": [["sparkle", 0.1], ["sparkle", 0.55]]},
    {"set": "classroom", "lines": [{"text": "Bravo Yuki ! Ta classe est la plus propre de toute l'école !", "voice": "mid", "who": "La prof"}],
     "actors": cleaners(face="laugh", only=[1, 2, 4, 5, 6]) + [{"id": "yuki", "style": "yuki_school", "pos": [1.5, 0.5], "ry": 0, "act": "cheer", "face": "laugh", "prop": "broom"},
                                                         prof(pos=[-2, -4.5], ry=30, act="clap", face="laugh")],
     "cam": {"type": "orbit", "target": "yuki", "angle": [-8, 8], "dist": [12, 10], "height": [5.2, 5], "lookY": 4.4}, "fx": [{"type": "confetti"}], "sfx": [["cheer", 0.05], ["ding", 0.15]]},
    {"set": "school_yard", "text": "Au Japon, les élèves nettoient leur école tous les jours. Abonne-toi pour la suite de mon année au Japon !",
     "overlay": "ABONNE-TOI !", "overlay_at": 0.55, "fx": ["petals"],
     "actors": [{"id": "yuki", "style": "yuki_school", "pos": [0, 6], "to": [0, 14], "move": [0, 0.7], "act": "walk", "act2": "wave", "act2At": 0.72, "face": "laugh", "prop": "broom"},
                {"crowd": 8, "area": [-12, -4, 12, 4], "styles": ["student_f", "student_m", "friend_a", "friend_b"], "act": "wave", "seed": 7}],
     "cam": {"type": "orbit", "target": "yuki", "angle": [15, -10], "dist": [13, 10], "height": [5.2, 5], "lookY": 4.6}, "sfx": [["sparkle", 0.6]]},
]}
for sc in story["scenes"]:
    if sc["set"] == "classroom": sc.setdefault("fov", 60)
json.dump(story, open("stories/ecole.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes")
