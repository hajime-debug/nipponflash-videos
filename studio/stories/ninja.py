import json, random
# Village : rue principale x in [-6,6] le long de z ; torii z=-14 ; maisons x=+-12 ; stand boulanger (-5.5, 9)
# Dojo : coussin (0,-6) ; camera large depuis z=15
Y = lambda style="yuki_ninja", **kw: {"id": "yuki", "style": style, **kw}
SEN = lambda **kw: {"id": "sensei", "style": "sensei", **kw}

def ninja_crowd(n=12, seed=2, area=(-6, -10, 6, 8), act="walk", to=None, yuki_at=None, **kw):
    rnd = random.Random(seed); out = []
    for k in range(n):
        x, z = rnd.uniform(area[0], area[2]), rnd.uniform(area[1], area[3])
        if yuki_at and abs(x - yuki_at[0]) < 1.8 and abs(z - yuki_at[1]) < 1.8: x += 3.5
        d = {"id": f"nj{k}", "style": ["ninja", "ninja_red"][k % 2], "pos": [x, z], "ry": rnd.uniform(-40, 40), "act": act, "face": "happy", "phase": k * 0.6, **kw}
        if to: d["to"] = [x + to[0], z + to[1]]
        out.append(d)
    return out

story = {"name": "ninja", "music": "ninja", "scenes": [
    {"set": "ninja_village", "text": "Dans cette ville au Japon, tout le monde est habillé en ninja… sauf moi !", "overlay": "VILLE NINJA",
     "actors": [Y("yuki", pos=[0, 6], to=[0, 12], act="walk", face="happy")] + ninja_crowd(12, 3, (-6, -12, 6, 6), to=(0, 5)),
     "cam": {"type": "orbit", "target": "yuki", "angle": [-15, 10], "dist": [15, 11], "height": [5.5, 5.2], "lookY": 4.8}, "fx": ["petals"], "sfx": [["drum", 0.05]]},
    {"set": "ninja_village", "text": "Bienvenue à Iga, la ville des ninjas. Pendant le festival, tout le monde se déguise. Même le boulanger !",
     "overlay": "IGA, JAPON", "overlay_green": True,
     "actors": [{"id": "boul", "style": "ninja", "pos": [2, 4], "ry": -20, "act": "wave", "face": "laugh", "prop": "bowl"}, Y("yuki", pos=[0, 6.5], ry=140, act="shock", face="surprised")],
     "cam": {"type": "orbit", "target": "boul", "angle": [28, 18], "dist": [13, 11.5], "height": [5, 5], "lookY": 4.4, "lookX": -1.6}, "sfx": [["bell_shrine", 0.1]]},
    {"set": "ninja_village", "text": "Les ninjas sautent des toits… et disparaissent dans un nuage de fumée !",
     "actors": [{"id": "nj0", "style": "ninja", "pos": [3.5, 2.5], "y": 9, "yTo": 0, "yMove": [0.05, 0.3], "ry": -30, "act": "jump", "act2": "pose", "act2At": 0.3, "face": "determined", "hideAt": 0.72, "prop": "star"},
                Y("yuki", pos=[-1.8, 4.5], ry=70, act="shock", face="shock")],
     "fx": [{"type": "smoke", "at": [3.5, 0, 2.5], "time": 0.68, "n": 24, "size": 4}],
     "cam": {"type": "free", "from": [0.8, 7, 17], "to": [0.8, 6.4, 15.5], "look": [0.8, 4.2, 3]}, "sfx": [["swish", 0.1], ["punch", 0.3], ["poof", 0.68]]},
    {"set": "ninja_village", "lines": [{"text": "Moi aussi, je veux être une ninja !", "voice": "excited"}],
     "actors": [Y("yuki", pos=[0, 6], ry=0, act="cheer", face="stars")], "fx": [{"type": "sparkle", "target": "yuki"}],
     "cam": {"type": "orbit", "target": "yuki", "angle": [10, -5], "dist": [9, 7.5], "height": [4.4, 4.6], "lookY": 4.8}, "min": 2.0},
    {"set": "dojo", "text": "Alors je file au dojo. Le vieux maître me prête une tenue… et l'entraînement commence.",
     "actors": [Y(pos=[0, 2], ry=0, act="pose", face="determined"), SEN(pos=[3.2, -3.5], ry=-30, act="armscross", face="neutral")],
     "cam": {"type": "orbit", "target": "yuki", "angle": [25, 5], "dist": [11, 8.5], "height": [4.4, 4.8], "lookY": 4.6}, "fx": [{"type": "sparkle", "target": "yuki"}], "sfx": [["drum", 0.1], ["swish", 0.5]]},
    {"set": "dojo", "lines": [{"text": "Une ninja doit être silencieuse, rapide et invisible. Montre-moi !", "voice": "old", "who": "Le maître"}],
     "actors": [SEN(pos=[0, -5.6], ry=0, act="point", face="neutral"), Y(pos=[3.2, -1], ry=-150, act="bow", face="determined")],
     "cam": {"type": "orbit", "target": "sensei", "angle": [-18, -10], "dist": [9, 7.6], "height": [5, 5], "lookY": 4.8}},
    {"set": "dojo", "text": "Essai numéro un : marcher sans faire de bruit. Je marche sur la queue du chat.",
     "overlay": "ESSAI 1 : RATÉ", "overlay_at": 0.62,
     "actors": [Y(pos=[-3, 0], to=[0.4, 0.4], move=[0, 0.55], ry=80, act="tiptoe", act2="shock", act2At=0.58, face="determined", face2="shock", faceAt=0.58),
                {"id": "cat#3", "pos": [1.9, 1.5], "ry": -90, "act": "sleep", "act2": "jump", "act2At": 0.58, "scale": 1.5}],
     "cam": {"type": "free", "from": [3.5, 5.2, 10.5], "to": [3.2, 5, 9.5], "look": [0.2, 2.6, 0.8]}, "sfx": [["tick", 0.15], ["tick", 0.35], ["meow", 0.58], ["fail", 0.66]]},
    {"set": "dojo", "text": "Essai numéro deux : disparaître dans la fumée. Je tousse pendant trois minutes.",
     "overlay": "ESSAI 2 : RATÉ", "overlay_at": 0.6,
     "actors": [Y(pos=[0, 1], ry=10, act="pose", act2="cough", act2At=0.4, face="determined", face2="cry", faceAt=0.4)],
     "fx": [{"type": "smoke", "target": "yuki", "time": 0.32, "n": 26, "size": 3.6, "dur": 2.2}, "shake"],
     "cam": {"type": "orbit", "target": "yuki", "angle": [-10, 5], "dist": [10, 9], "height": [4.6, 4.6], "lookY": 4.2}, "sfx": [["poof", 0.32], ["sneeze", 0.5], ["fail", 0.64]]},
    {"set": "dojo", "lines": [{"text": "Ha ha ! Tu sais, les vrais ninjas ne s'habillaient même pas en noir !", "voice": "old", "who": "Le maître"}],
     "overlay": "QUOI ?!",  "overlay_at": 0.7,
     "actors": [SEN(pos=[-1.6, -1.5], ry=40, act="cheer", face="laugh"), Y(pos=[3, -2.4], ry=-100, act="none", act2="shock", act2At=0.68, face="neutral", face2="shock", faceAt=0.68)],
     "cam": {"type": "orbit", "target": "sensei", "angle": [-12, -4], "dist": [11, 10], "height": [4.8, 4.8], "lookY": 4.4, "lookX": 1.8}, "sfx": [["boing", 0.7]]},
    {"set": "ninja_village", "text": "C'est vrai : les vrais ninjas étaient surtout des espions, habillés comme tout le monde. Le costume noir vient… du théâtre !",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": [{"id": "spy", "style": "crowd4", "pos": [3, -6], "to": [3, 2], "act": "sneak", "face": "determined", "ry": 0}] + ninja_crowd(6, 9, (-6, -12, 6, -2), act="idle"),
     "cam": {"type": "shot", "name": "wide"}, "sfx": [["bell_shrine", 0.2]]},
    {"set": "ninja_village", "text": "Donc pour être invisible… il faut ressembler à tout le monde. Et ici, tout le monde est en ninja !",
     "actors": [Y(pos=[0, 4], ry=0, act="think", act2="pose", act2At=0.6, face="surprised", face2="proud", faceAt=0.6)],
     "cam": {"type": "orbit", "target": "yuki", "angle": [-20, 10], "dist": [9.5, 8], "height": [4.4, 4.8], "lookY": 4.8}, "fx": [{"type": "sparkle", "target": "yuki", "at": 0.6}], "sfx": [["ding", 0.6]]},
    {"set": "ninja_village", "text": "Alors je me glisse au milieu de la foule… et le maître ne me trouve plus du tout !",
     "overlay": "INVISIBLE !", "overlay_green": True, "overlay_at": 0.5,
     "actors": ninja_crowd(16, 5, (-6, -6, 6, 6), act="idle", yuki_at=(1.2, 0.5)) + [Y(pos=[1.2, 0.5], ry=10, act="idle", face="proud"),
                SEN(pos=[5, 8.5], ry=200, act="think", face="surprised")],
     "cam": {"type": "free", "from": [4, 11, 19], "to": [3, 10.5, 17], "look": [0, 2.5, 0]}, "sfx": [["tick", 0.3]]},
    {"set": "ninja_village", "lines": [{"text": "Incroyable ! Tu es une vraie ninja !", "voice": "old", "who": "Le maître"}],
     "actors": [SEN(pos=[-2, 5], ry=40, act="clap", face="laugh"), Y(pos=[1.5, 6], ry=-30, act="pose", face="laugh")] + ninja_crowd(8, 6, (-6, -6, 6, 1), act="cheer"),
     "cam": {"type": "orbit", "target": "yuki", "angle": [-5, 10], "dist": [11, 9.5], "height": [5, 5], "lookY": 4.4, "lookX": -1.2}, "fx": [{"type": "confetti"}], "sfx": [["cheer", 0.05], ["drum", 0.1]], "min": 2.6},
    {"set": "ninja_village", "text": "Dans cette ville, tout le monde est ninja… même moi ! Abonne-toi pour la suite de mon voyage au Japon !",
     "overlay": "ABONNE-TOI !", "overlay_at": 0.55,
     "actors": [Y(pos=[0, 0], to=[0, 9], move=[0, 0.65], act="run", act2="wave", act2At=0.68, face="laugh")] + ninja_crowd(10, 8, (-6, -14, 6, -2), act="run", to=(0, 8)),
     "cam": {"type": "orbit", "target": "yuki", "angle": [-12, 12], "dist": [13, 10], "height": [5.2, 5], "lookY": 4.6}, "fx": ["petals"], "sfx": [["swish", 0.1], ["sparkle", 0.6]]},
]}
for sc in story["scenes"]:
    if sc["set"] == "dojo": sc.setdefault("fov", 58)
json.dump(story, open("stories/ninja.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes")
