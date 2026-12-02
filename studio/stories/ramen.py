import json
ST = [-7.5, -4.5, -1.5, 1.5, 4.5, 7.5]
def seat(id, style, i, act="sit+slurp", face="happy", **kw):
    d = {"id": id, "style": style, "pos": [ST[i], 0.6], "y": 0.7, "ry": 180, "act": act, "face": face, "prop": "chopsticks"}
    d.update(kw); return d
def row(yuki_act="sit+eat", yuki_face="neutral", others="sit+slurp", oface="happy", **ykw):
    y = seat("yuki", "yuki", 2, yuki_act, yuki_face, **ykw)
    return [seat("kid", "kid", 0, others, oface, y=1.6), seat("papi", "grandpa", 1, others, oface, phase=1),
            y, seat("sal", "salary", 3, others, oface, phase=2), seat("etu", "student_m", 4, others, oface, phase=3),
            seat("fb", "friend_b", 5, others, oface, phase=4)]
chef = lambda **kw: {"id": "chef", "style": "chef", "pos": [-1.5, -4.6], "act": kw.pop("act", "idle"), "face": kw.pop("face", "happy"), **kw}
ROW = {"type": "free", "from": [13, 10, -6.4], "to": [12, 9.2, -6.0], "look": [-6, 4.4, 0.6], "look2": [-6, 4.6, 0.6]}
def close(target, angle=160, dist=7.6, height=6.4, lookY=5.0, a2=None, d2=None):
    return {"type": "orbit", "target": target, "angle": [angle, a2 if a2 is not None else angle + 6], "dist": [dist, d2 or dist - 0.9], "height": [height, height - 0.2], "lookY": lookY}
OTS_CHEF = {"type": "free", "from": [1.6, 6.9, 0.4], "to": [0.9, 6.6, -0.4], "look": [-1.5, 5.6, -4.6]}

story = {"name": "ramen", "music": "upbeat", "scenes": [
    {"set": "ramen_shop", "text": "Dans ce restaurant au Japon, tout le monde fait un bruit énorme en mangeant… sauf moi !",
     "overlay": "SLUUURP !", "actors": row() + [chef(act="serve", pos=[5, -4.6])], "cam": ROW, "sfx": [["slurp", 0.1], ["slurp", 0.45], ["slurp", 0.75]]},
    {"set": "ramen_shop", "text": "Le monsieur en costume aspire ses nouilles comme un aspirateur géant.",
     "actors": row() + [chef(pos=[6, -4.6])], "cam": close("sal", 160, 7.6, 6.4, 5.0, 150), "sfx": [["slurp", 0.2], ["slurp", 0.6]]},
    {"set": "ramen_shop", "text": "Papi aussi. Et même le petit garçon, qui fait plus de bruit que tout le monde !",
     "actors": row(others="sit+slurp") + [chef(pos=[6, -4.6])], "fov": 58, "cam": {"type": "free", "from": [-6, 8.2, -6.9], "to": [-6.4, 7.8, -6.5], "look": [-6, 4.8, 0.6]}, "sfx": [["slurp", 0.15], ["slurp", 0.5]]},
    {"set": "ramen_shop", "text": "Moi, je mange en silence, la bouche bien fermée. Comme on m'a appris en France.",
     "actors": row(yuki_face="neutral", yuki_act="sit+none", oface="happy") + [chef(pos=[6, -4.6])], "cam": close("yuki", 172, 7.4, 6.5, 5.3, 182, 6.6)},
    {"set": "ramen_shop", "lines": [{"text": "Hé, toi ! Tu n'aimes pas mes ramen ?!", "voice": "deep", "who": "Le chef"}],
     "actors": row(oface="surprised", others="sit+none") + [chef(act="shock", face="sad")], "cam": OTS_CHEF, "fx": ["shake"], "sfx": [["gasp", 0.05]], "min": 2.2},
    {"set": "ramen_shop", "lines": [{"text": "Quoi ?! Mais si, ils sont délicieux, je vous jure !", "voice": "excited"}],
     "actors": row(yuki_act="sit+shock", yuki_face="shock", others="sit+none", oface="surprised") + [chef(face="sad")], "cam": close("yuki", 150, 7.0, 6.4, 5.1, 160, 5.6), "sfx": [["boing", 0.1]]},
    {"set": "ramen_shop", "lines": [{"text": "Ici, faire du bruit, c'est dire merci au chef ! Plus c'est fort, plus c'est poli.", "voice": "old", "who": "Papi"}],
     "overlay": "BRUIT = MERCI", "overlay_green": True,
     "actors": [{**a, "ry": 90, "act": "sit+point"} if a["id"] == "papi" else ({**a, "ry": 250} if a["id"] == "yuki" else a) for a in row(yuki_act="sit+think", yuki_face="surprised", others="sit+none", oface="happy")] + [chef(face="neutral", pos=[6, -4.6])],
     "cam": {"type": "orbit", "target": "papi", "angle": [28, 20], "dist": [10, 8.8], "height": [5.4, 5.4], "lookY": 4.8}},
    {"set": "ramen_shop", "text": "En plus, aspirer de l'air, ça refroidit les nouilles brûlantes. Malin, non ?",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": [a for a in row(others="sit+slurp") if a["id"] != "fb"] + [chef(act="nod", pos=[2, -4.6])], "cam": {"type": "free", "from": [12.5, 7.4, -6.6], "to": [11.8, 7.0, -6.0], "look": [6.0, 4.2, -0.8]}, "fx": [{"type": "steam", "at": [7.5, 4.3, -1.5], "n": 7}], "sfx": [["slurp", 0.3]]},
    {"set": "ramen_shop", "text": "Bon. Si c'est poli… alors je vais slurper. Pour l'honneur de la France !",
     "actors": row(yuki_act="sit+pose", yuki_face="determined", others="sit+slurp", ry=20) + [chef(act="armscross", face="neutral", pos=[2, -4.6])],
     "cam": {"type": "orbit", "target": "yuki", "angle": [30, 14], "dist": [9.5, 8], "height": [4.6, 5], "lookY": 4.8}, "fx": [{"type": "sparkle", "target": "yuki"}], "sfx": [["drum", 0.7]]},
    {"set": "ramen_shop", "text": "Essai numéro un… slurp. Personne ne m'a entendue.",
     "overlay": "ESSAI 1 : RATÉ", "overlay_at": 0.55,
     "actors": row(yuki_act="sit+eat", yuki_face="determined", face2="sad", faceAt=0.55, others="sit+none", oface="neutral") + [chef(act="armscross", face="neutral", pos=[2, -4.6])],
     "cam": close("yuki", 170, 7.6, 6.4, 5.0, 160), "sfx": [["pop", 0.4], ["fail", 0.55]]},
    {"set": "ramen_shop", "text": "Essai numéro deux… je m'étouffe avec une nouille.",
     "overlay": "ESSAI 2 : RATÉ", "overlay_at": 0.4,
     "actors": row(yuki_act="sit+cough", yuki_face="cry", others="sit+none", oface="surprised") + [chef(act="facepalm", face="sad", pos=[2, -4.6])],
     "cam": close("yuki", 150, 7.2, 6.4, 5.0, 162), "fx": ["shake"], "sfx": [["boing", 0.3], ["fail", 0.45]]},
    {"set": "ramen_shop", "text": "Le chef me regarde. Tout le restaurant me regarde. Alors je prends une très, très grande inspiration…",
     "actors": [{**a, "ry": 200, "ryAt": 0} if a["id"] in ("papi", "kid") else ({**a, "ry": 160} if a["id"] in ("sal", "etu", "fb") else a) for a in row(yuki_act="sit+none", yuki_face="determined", others="sit+none", oface="surprised")] + [chef(face="surprised", pos=[-1.5, -4.6])],
     "cam": {"type": "orbit", "target": "yuki", "angle": [165, 172], "dist": [8.6, 5.2], "height": [6.4, 6.0], "lookY": 5.4}, "sfx": [["rise", 0.15]]},
    {"set": "ramen_shop", "text": "SLUUUUURP !", "say": "Slurrrrrrp !", "voice": "excited", "min": 2.4,
     "overlay": "MÉGA SLURP !!!", "fx": ["shake", "flash", {"type": "smoke", "target": "yuki", "n": 22, "size": 4}],
     "actors": row(yuki_act="sit+slurp", yuki_face="determined", others="sit+shock", oface="shock") + [chef(act="shock", face="shock", pos=[2, -4.6])],
     "fov": 60, "cam": {"type": "free", "from": [13, 10.5, -6.4], "to": [11, 9.5, -6.0], "look": [-4, 4.4, 0.6]}, "sfx": [["slurp", 0.02], ["slurp", 0.25], ["crash", 0.5]]},
    {"set": "ramen_shop", "text": "C'était tellement fort que le petit garçon est tombé de sa chaise.",
     "actors": [a if a["id"] != "kid" else {**a, "act": "fall", "face": "shock", "yTo": -0.2, "yMove": [0.1, 0.5]} for a in row(yuki_act="sit+none", yuki_face="surprised", others="sit+none", oface="shock")] + [chef(face="shock", pos=[2, -4.6])],
     "cam": {"type": "free", "from": [-13, 6.5, 9], "to": [-11.5, 6, 7.5], "look": [-6, 3, 0.6]}, "sfx": [["boing", 0.25], ["crash", 0.4]]},
    {"set": "ramen_shop", "lines": [{"text": "Le plus beau slurp de ma vie ! Ce bol est offert !", "voice": "deep", "who": "Le chef"}],
     "actors": row(yuki_act="sit+cheer", yuki_face="laugh", others="sit+clap", oface="happy") + [chef(act="cheer", face="cry")],
     "cam": OTS_CHEF, "fx": [{"type": "confetti"}, {"type": "hearts", "target": "chef"}], "sfx": [["cheer", 0.05], ["ding", 0.2]]},
    {"set": "street", "time": "night", "text": "Au Japon, slurper ses ramen, c'est un compliment. Abonne-toi pour la prochaine leçon de politesse japonaise !",
     "overlay": "ABONNE-TOI !", "overlay_at": 0.55,
     "actors": [{"id": "yuki", "style": "yuki", "pos": [0, -2], "to": [0, 9], "act": "walk", "face": "laugh", "act2": "wave", "act2At": 0.75},
                {"crowd": 12, "area": [-8, -40, 8, -10], "act": "walk", "seed": 3, "to": [0, 6]}],
     "cam": {"type": "orbit", "target": "yuki", "angle": [-15, 10], "dist": [13, 10], "height": [5.5, 5], "lookY": 4.6}, "fx": ["petals"], "sfx": [["sparkle", 0.6]]},
]}
for sc in story["scenes"]:
    if sc["set"] == "ramen_shop": sc.setdefault("fov", 62)
json.dump(story, open("stories/ramen.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes")
