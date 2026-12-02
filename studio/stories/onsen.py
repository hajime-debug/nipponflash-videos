import json
# Onsen : bassin x +-9.5, z -12.9..-1.5, eau y=2.5 ; entrée noren (-13,6) ; seaux (-5,8) (5,9) ; caméra large depuis z=21
Y = lambda **kw: {"id": "yuki", "style": "yuki_yukata", **kw}
YB = lambda **kw: {"id": "yuki", "style": "yuki_bath", "y": -1.0, **kw}   # dans l'eau (tête + épaules)
OKA = lambda **kw: {"id": "okami", "style": "okami", **kw}
def bathers(face="happy", face2=None, faceAt=None, hat="towel", n=4):
    spec = [("bather_a", -6, -6.5), ("bather_b", 5.5, -8.5), ("bather_c", -2.5, -10.5), ("bather_a", 7.5, -4.2), ("bather_b", -7.8, -9.8)][:n]
    out = []
    for k, (st, x, z) in enumerate(spec):
        a = {"id": f"b{k}", "style": st, "pos": [x, z], "y": -1.0, "ry": 0, "act": "idle", "face": face, "phase": k * 0.8}
        if hat: a["hat"] = hat
        if face2: a.update(face2=face2, faceAt=faceAt)
        out.append(a)
    return out

story = {"name": "onsen", "music": "island", "scenes": [
    {"set": "onsen", "time": "night", "text": "Dans ces bains chauds au Japon, tout le monde pose une serviette sur la tête… sauf moi !", "overlay": "ONSEN",
     "actors": [Y(pos=[-3, 6], ry=150, act="idle", face="surprised")] + bathers("sleep"),
     "cam": {"type": "shot", "name": "wide"}, "fx": ["snow"], "sfx": [["wave", 0.05]]},
    {"set": "onsen", "time": "night", "text": "Un onsen, c'est un bain d'eau chaude naturelle, chauffée par les volcans. Le Japon en compte des milliers !",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": bathers("sleep", n=5),
     "cam": {"type": "free", "from": [-6, 12, 20], "to": [5, 9.5, 18], "look": [0, 3, -9]}, "fx": ["snow"], "sfx": [["bell_shrine", 0.15]]},
    {"set": "onsen", "time": "night", "text": "Essai numéro un : je cours et je saute directement dans le bain… tout le monde me regarde !",
     "overlay": "ESSAI 1 : RATÉ", "overlay_at": 0.62,
     "actors": [Y(pos=[0, 12], to=[0, 3.5], move=[0, 0.5], ry=180, act="run", act2="shock", act2At=0.52, face="laugh", face2="shock", faceAt=0.52)] + bathers("happy", "shock", 0.52),
     "cam": {"type": "free", "from": [8, 9.5, 20], "to": [6, 8.5, 17], "look": [-1, 3.8, -2]}, "fx": ["snow"], "sfx": [["swish", 0.2], ["gasp", 0.55], ["fail", 0.66]]},
    {"set": "onsen", "time": "night", "lines": [{"text": "Stop ! Avant d'entrer dans l'eau, il faut d'abord se laver !", "voice": "high", "who": "La gérante"}],
     "actors": [OKA(pos=[2.5, 6], ry=-70, act="point", face="determined"), Y(pos=[-1.5, 6.4], ry=90, act="shock", face="shock")],
     "cam": {"type": "orbit", "target": "okami", "angle": [-20, -8], "dist": [11, 9.5], "height": [4.8, 4.8], "lookY": 4.4, "lookX": -1.4}, "fx": ["snow"], "sfx": [["gasp", 0.1]]},
    {"set": "onsen", "time": "night", "text": "Règle numéro un : se laver entièrement avant d'entrer. Le bain sert à se détendre, pas à se nettoyer !",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": [Y(pos=[4.2, 9], ry=0, act="sitfloor", face="happy", prop="bucket")],
     "cam": {"type": "orbit", "target": "yuki", "angle": [-12, 8], "dist": [8.5, 7], "height": [3.6, 4.0], "lookY": 3.2}, "fx": ["snow", {"type": "sparkle", "target": "yuki", "at": 0.5}], "sfx": [["splash", 0.2], ["ding", 0.7]]},
    {"set": "onsen", "time": "night", "text": "Essai numéro deux : je mets ma serviette dans l'eau, pour qu'elle reste bien au chaud.",
     "overlay": "ESSAI 2 : RATÉ", "overlay_at": 0.62,
     "actors": [YB(pos=[0, -5.5], ry=0, act="idle", act2="shock", act2At=0.5, face="happy", face2="shock", faceAt=0.5, prop="towel")] + bathers("happy", "shock", 0.5, n=3),
     "cam": {"type": "free", "from": [4, 7, 8], "to": [3, 6.6, 6.5], "look": [-0.5, 3.4, -7]}, "fx": ["snow"], "sfx": [["splash", 0.3], ["gasp", 0.5], ["fail", 0.66]]},
    {"set": "onsen", "time": "night", "lines": [{"text": "Non, non, non ! La serviette ne touche jamais l'eau !", "voice": "high", "who": "La gérante"}],
     "actors": [OKA(pos=[1.5, 2.6], ry=0, act="point", face="determined"), YB(pos=[-0.5, -5.5], ry=0, act="idle", face="sad", prop="towel")],
     "cam": {"type": "free", "from": [6, 7.5, 12], "to": [5, 7.2, 10.5], "look": [0.5, 3.6, -2]}, "fx": ["snow"], "sfx": [["scratch", 0.1]]},
    {"set": "onsen", "time": "night", "text": "Alors on la plie, et on la pose sur la tête ! Comme ça, elle reste bien au sec.",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": [YB(pos=[0, -5.5], ry=0, act="cheer", face="happy", hat="towel")] + bathers("happy", n=3),
     "cam": {"type": "orbit", "target": "yuki", "angle": [8, -6], "dist": [10, 8], "height": [4.5, 4.4], "lookY": 3.8}, "fx": ["snow", {"type": "sparkle", "target": "yuki"}], "sfx": [["ding", 0.2], ["cheer", 0.45]]},
    {"set": "onsen", "time": "night", "text": "Ahhh… l'eau chaude, la neige qui tombe, la lune… c'est le paradis !", "min": 3.6,
     "actors": [YB(pos=[0, -6], ry=0, act="idle", face="love", hat="towel")] + bathers("sleep", n=3),
     "cam": {"type": "orbit", "target": "yuki", "angle": [-25, 25], "dist": [12, 9], "height": [3.8, 4.6], "lookY": 3.6}, "fx": ["snow", {"type": "hearts", "target": "yuki", "at": 0.2}], "sfx": [["wave", 0.1]]},
    {"set": "onsen", "time": "night", "text": "Dans ce bain, tout le monde a une serviette sur la tête… même moi ! Abonne-toi pour la suite de mon voyage !",
     "overlay": "ABONNE-TOI !", "overlay_at": 0.55,
     "actors": [YB(pos=[0, -6], ry=0, act="wave", face="laugh", hat="towel")] + bathers("happy", n=4),
     "cam": {"type": "orbit", "target": "yuki", "angle": [8, -10], "dist": [13, 11], "height": [4.6, 4.8], "lookY": 3.6}, "fx": ["snow", {"type": "confetti", "at": 0.5}], "sfx": [["cheer", 0.55], ["sparkle", 0.6]]},
]}
for sc in story["scenes"]:
    for a in sc.get("actors", []):
        if a.get("prop") is None and "prop" in a: del a["prop"]
for sc in story["scenes"]: sc.setdefault("fov", 60 if sc["set"] != "onsen" else 52)
json.dump(story, open("stories/onsen.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes")
