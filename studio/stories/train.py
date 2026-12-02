import json, random
# Wagon : sol x +-6 (allée x in [-4,4]), z -23..23 ; sièges x=+-5 (z -21..-9, -3.5..3.5, 9..21) ; barres x=+-1.8 ; portes z=+-6.3
Y = lambda **kw: {"id": "yuki", "style": "yuki", **kw}
STAFF = lambda **kw: {"id": "staff", "style": "stationstaff", **kw}
SEAT = dict(y=0.1)

def sleepers(spec, face="sleep", face2=None, faceAt=None, prefix="p"):
    out = []
    for k, (x, z) in enumerate(spec):
        a = {"id": f"{prefix}{k}", "style": f"crowd{(k * 5 + 2) % 12}", "pos": [x, z], "face": face, "phase": k * 0.7}
        if abs(x) >= 4.5:
            a.update(ry=90 if x < 0 else -90, act="sit+none", **SEAT)
        else:
            a.update(ry=0, act="idle")
        if face2: a.update(face2=face2, faceAt=faceAt)
        out.append(a)
    return out

SIT_L = [(-4.9, -18), (-4.9, -15.6), (-4.9, -13.2), (-4.9, -1.8), (-4.9, 0.6), (-4.9, 12), (-4.9, 15)]
SIT_R = [(4.9, -18), (4.9, -15.2), (4.9, -12.4), (4.9, -1.2), (4.9, 1.6), (4.9, 11), (4.9, 14), (4.9, 17)]
STAND = [(-1.8, -8), (1.8, -10), (-1.8, -3), (1.8, -4.5), (-1.8, 9), (1.8, 8)]

story = {"name": "train", "music": "upbeat", "scenes": [
    {"set": "train", "text": "Dans ce train à Tokyo, tout le monde dort… sauf moi !", "overlay": "TRAIN DE TOKYO",
     "actors": [Y(pos=[0, 2.5], ry=0, act="idle", face="surprised")] + sleepers(SIT_L + SIT_R + STAND),
     "cam": {"type": "shot", "name": "wide"}, "fx": [{"type": "zzz", "target": "p3"}, {"type": "zzz", "target": "p9"}], "sfx": [["tick", 0.3]]},
    {"set": "train", "text": "À l'heure de pointe, les trains sont tellement pleins que des employés poussent les passagers pour fermer les portes !",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": [STAFF(pos=[-5.4, 8.2], ry=90, act="punch", speed=0.6, face="determined")] + [
        {"id": f"pk{k}", "style": f"crowd{(k * 7) % 12}", "pos": [-3.9 + (k % 4) * 0.95, 3.6 + (k // 4) * 1.15], "ry": 90 + (k % 3) * 25, "act": "idle", "face": "neutral" if k % 2 else "shock", "phase": k * 0.3} for k in range(12)],
     "cam": {"type": "free", "from": [8, 7.5, 17], "to": [7, 7.2, 15], "look": [-3, 4, 6]}, "fx": ["shake"], "sfx": [["horn", 0.1], ["punch", 0.5]], "min": 4.5},
    {"set": "train", "text": "Ici, la règle numéro un, c'est le silence. Personne ne téléphone, personne ne parle fort.",
     "overlay": "SILENCE", "overlay_green": True,
     "actors": [Y(pos=[0, 2.5], ry=0, act="idle", face="neutral")] + sleepers(SIT_L[:3] + SIT_R[:3] + STAND[:4], face="neutral", prefix="q"),
     "cam": {"type": "orbit", "target": "yuki", "angle": [-20, 25], "dist": [10, 9], "height": [4.5, 4.6], "lookY": 4.4}},
    {"set": "train", "text": "Essai numéro un : mon téléphone sonne. Je réponds… à voix haute !",
     "overlay": "ESSAI 1 : RATÉ", "overlay_at": 0.62,
     "actors": [Y(pos=[0, 2.5], ry=0, act="wave", act2="shock", act2At=0.5, face="laugh", face2="shock", faceAt=0.5, prop="phone")] + sleepers(SIT_L[:4] + SIT_R[:4] + STAND[:3], face="neutral", face2="shock", faceAt=0.5, prefix="r"),
     "cam": {"type": "orbit", "target": "yuki", "angle": [14, -10], "dist": [9, 8], "height": [4.4, 4.6], "lookY": 4.6}, "fx": ["shake"], "sfx": [["ding", 0.1], ["ding", 0.2], ["gasp", 0.5], ["fail", 0.66]]},
    {"set": "train", "text": "Essai numéro deux : je mange mon onigiri. Mauvaise idée : manger dans le train, c'est très mal vu !",
     "overlay": "ESSAI 2 : RATÉ", "overlay_at": 0.64,
     "actors": [Y(pos=[0, 2.5], ry=0, act="eat", act2="shock", act2At=0.5, face="happy", face2="cry", faceAt=0.5, prop="onigiri")] + sleepers(SIT_L[:4] + SIT_R[:4] + STAND[:3], face="neutral", face2="determined", faceAt=0.45, prefix="s"),
     "cam": {"type": "orbit", "target": "yuki", "angle": [-14, 10], "dist": [9, 8], "height": [4.4, 4.6], "lookY": 4.6}, "sfx": [["tick", 0.2], ["scratch", 0.5], ["fail", 0.66]]},
    {"set": "train", "text": "Les trains japonais sont ultra-ponctuels. En 2017, un train est parti vingt secondes trop tôt… et la compagnie a présenté des excuses officielles !",
     "say": "Les trains japonais sont ultra-ponctuels. En deux mille dix-sept, un train est parti vingt secondes trop tôt… et la compagnie a présenté des excuses officielles !",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": [STAFF(pos=[0, -12], ry=0, act="bow", face="sad"), Y(pos=[0, -3], ry=180, act="shock", face="surprised")] + sleepers(SIT_L[:3] + SIT_R[:3], face="neutral", prefix="t"),
     "cam": {"type": "free", "from": [0, 6.5, 9], "to": [0, 6.2, 7], "look": [0, 4.2, -14]}, "sfx": [["bell_shrine", 0.2]]},
    {"set": "train", "text": "Alors je fais comme tout le monde : je ferme les yeux, et je m'endors debout !",
     "actors": [Y(pos=[0, 2.5], ry=0, act="idle", face="sleep")] + sleepers(SIT_L[:3] + SIT_R[:3], face="sleep", prefix="u"),
     "cam": {"type": "orbit", "target": "yuki", "angle": [20, -15], "dist": [9, 7.5], "height": [4.3, 4.6], "lookY": 4.6}, "fx": [{"type": "zzz", "target": "yuki"}], "sfx": [["rise", 0.3]]},
    {"set": "train", "text": "Dormir dans le train, ça s'appelle « inemuri » : dormir tout en étant présent. C'est même le signe d'un travail acharné !",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": [Y(pos=[0, 2], ry=0, act="idle", face="sleep")] + sleepers(SIT_L[:5] + SIT_R[:5], face="sleep", prefix="v"),
     "cam": {"type": "free", "from": [0, 6.4, 10], "to": [0, 6.2, 7], "look": [0, 4, -12]}, "fx": [{"type": "zzz", "target": "v1"}, {"type": "zzz", "target": "v7"}], "sfx": [["ding", 0.7]]},
    {"set": "train", "text": "Quand je me réveille… le train est vide, et j'ai raté mon arrêt !",
     "overlay": "TERMINUS !", "overlay_at": 0.45,
     "actors": [Y(pos=[0, 2], ry=0, act="idle", act2="shock", act2At=0.4, face="sleep", face2="shock", faceAt=0.4)],
     "cam": {"type": "free", "from": [0, 6.5, 14], "to": [0, 6.3, 11], "look": [0, 4, -8]}, "sfx": [["gasp", 0.4], ["fail", 0.6]], "min": 3.0},
    {"set": "train", "text": "Voilà comment survivre dans le train de Tokyo. Abonne-toi pour la suite de mon voyage !",
     "overlay": "ABONNE-TOI !", "overlay_at": 0.55,
     "actors": [Y(pos=[0, 2], ry=0, act="wave", face="laugh")] + sleepers(SIT_L[:3] + SIT_R[:3], face="sleep", prefix="w"),
     "cam": {"type": "orbit", "target": "yuki", "angle": [-10, 12], "dist": [10, 8], "height": [4.6, 4.5], "lookY": 4.6}, "fx": [{"type": "confetti", "at": 0.5}], "sfx": [["sparkle", 0.6]]},
]}
for sc in story["scenes"]:
    for a in sc.get("actors", []):
        if a.get("prop") is None and "prop" in a: del a["prop"]
for sc in story["scenes"]: sc.setdefault("fov", 60 if sc["set"] != "onsen" else 52)
json.dump(story, open("stories/train.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes")
