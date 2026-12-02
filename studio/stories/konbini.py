import json, random
# Supérette : sol x +-15, z -11..15 ; frigos fond z=-9 ; allées x in [-7.5,1.7] (centre -3) ; gondoles x=-9 et x=3 (z -7..5/1) ; comptoir x 8.2..10.8 z 5..13 (employé derrière x~12)
Y = lambda **kw: {"id": "yuki", "style": "yuki", **kw}
CLERK = lambda **kw: {"id": "clerk", "style": "clerk", **kw}
SAL = lambda i, **kw: {"id": f"sal{i}", "style": "salary2" if i % 2 == 0 else f"crowd{(i * 3) % 12}", **kw}

def cust(n=4, seed=1, act="walk"):
    rnd = random.Random(seed); out = []
    for k in range(n):
        x = [-4.6, -1.6, -5.4, -2.4, 6.2][k % 5]; z0 = rnd.uniform(-5, -1); z1 = z0 + rnd.choice([6, 7, 8]) * (1 if k % 2 == 0 else 1)
        d = SAL(k, pos=[x, z0], to=[x, z1], ry=0, act=act, face="neutral", phase=k * 0.5, prop="bag" if k % 2 else "onigiri")
        out.append(d)
    return out

story = {"name": "konbini", "music": "upbeat", "scenes": [
    {"set": "konbini", "text": "Dans cette supérette au Japon, tout le monde sait exactement quoi acheter… sauf moi !", "overlay": "SUPÉRETTE JAPONAISE",
     "actors": [Y(pos=[-3, 3.5], ry=0, act="think", face="surprised")] + cust(4, 2),
     "cam": {"type": "shot", "name": "wide"}, "sfx": [["ding", 0.1]]},
    {"set": "konbini", "text": "Au Japon, il y a plus de 50 000 supérettes ouvertes vingt-quatre heures sur vingt-quatre !", "say": "Au Japon, il y a plus de cinquante mille supérettes, ouvertes vingt-quatre heures sur vingt-quatre !",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": [Y(pos=[-3, 4], ry=-20, act="idle", face="surprised")] + cust(5, 5),
     "cam": {"type": "free", "from": [-11, 8.5, 15], "to": [-7, 8.5, 13], "look": [2, 4.2, -4]}, "sfx": [["bell_shrine", 0.1]]},
    {"set": "konbini", "text": "Quand on entre, tout le personnel crie : « Irasshaimase ! », c'est-à-dire : bienvenue !", "say": "Quand on entre, tout le personnel crie : « Iraçaïmassé ! », c'est-à-dire : bienvenue !",
     "overlay": "IRASSHAIMASE !",
     "actors": [CLERK(pos=[12.2, 8], ry=-90, act="wave", face="laugh"), Y(pos=[6.6, 8.5], ry=90, act="wave", face="happy")],
     "cam": {"type": "free", "from": [-1, 8, 17], "to": [2, 7.6, 16], "look": [9.5, 4, 8]}, "sfx": [["ding", 0.05], ["cheer", 0.3]]},
    {"set": "konbini", "text": "Ici, on trouve de tout : des repas chauds, des sandwichs aux œufs, des desserts… et même des parapluies !",
     "actors": [Y(pos=[-3.2, 4.5], to=[-3.2, -4], move=[0, 0.9], ry=180, act="walk", face="stars", prop="bag")] + cust(3, 8),
     "cam": {"type": "free", "from": [-0.5, 7.5, 14], "to": [-4.5, 7, 13], "look": [-4, 3.8, -2]}, "sfx": [["sparkle", 0.3]]},
    {"set": "konbini", "text": "Je choisis un onigiri : une boule de riz triangulaire. Mais comment on l'ouvre ?",
     "actors": [Y(pos=[-3, 3], ry=0, act="think", face="surprised", prop="onigiri")],
     "cam": {"type": "orbit", "target": "yuki", "angle": [14, -8], "dist": [9, 7.5], "height": [4.4, 4.6], "lookY": 4.6}},
    {"set": "konbini", "text": "Essai numéro un : je tire sur l'emballage… et j'écrase tout le riz !",
     "overlay": "ESSAI 1 : RATÉ", "overlay_at": 0.62,
     "actors": [Y(pos=[-3, 3], ry=0, act="pose", act2="shock", act2At=0.55, face="determined", face2="shock", faceAt=0.55, prop="onigiri")],
     "cam": {"type": "orbit", "target": "yuki", "angle": [-12, 6], "dist": [9, 8], "height": [4.5, 4.6], "lookY": 4.4}, "fx": ["shake"], "sfx": [["tick", 0.2], ["crash", 0.5], ["fail", 0.64]]},
    {"set": "konbini", "lines": [{"text": "Attention ! Il faut suivre les numéros : un, deux, trois !", "voice": "mid", "who": "L'employé"}],
     "overlay": "1 – 2 – 3", "overlay_green": True, "overlay_at": 0.45,
     "actors": [CLERK(pos=[-0.4, 4.6], ry=-85, act="point", face="happy"), Y(pos=[-3.6, 4.4], ry=90, act="shock", face="surprised", prop="onigiri")],
     "cam": {"type": "orbit", "target": "clerk", "angle": [-8, 8], "dist": [10, 8.5], "height": [4.6, 4.6], "lookY": 4.4, "lookX": -1.2}, "sfx": [["ding", 0.45]]},
    {"set": "konbini", "text": "Cet emballage astucieux sépare l'algue du riz, pour qu'elle reste croustillante jusqu'à la première bouchée !",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": [Y(pos=[-3, 3], ry=0, act="eat", face="love", prop="onigiri")],
     "cam": {"type": "orbit", "target": "yuki", "angle": [10, 0], "dist": [8.5, 7.2], "height": [4.5, 4.7], "lookY": 4.5}, "fx": [{"type": "hearts", "target": "yuki"}, {"type": "sparkle", "target": "yuki", "at": 0.5}], "sfx": [["ding", 0.7]]},
    {"set": "konbini", "text": "Essai numéro deux : je réchauffe mon repas. Je tape deux minutes au lieu de vingt secondes… et ça explose !",
     "overlay": "ESSAI 2 : RATÉ", "overlay_at": 0.64,
     "actors": [Y(pos=[7, 6.6], ry=90, act="idle", act2="cough", act2At=0.58, face="determined", face2="cry", faceAt=0.58, prop="bag"), CLERK(pos=[12.4, 8.5], ry=-90, act="idle", act2="shock", act2At=0.58, face="happy", face2="shock", faceAt=0.58)],
     "fx": [{"type": "smoke", "at": [9.5, 4.8, 6.8], "time": 0.58, "n": 26, "size": 4}, "shake"],
     "cam": {"type": "free", "from": [2.5, 7, 12.5], "to": [3.5, 6.8, 11.5], "look": [9, 4.2, 6.8]}, "sfx": [["tick", 0.2], ["tick", 0.4], ["crash", 0.58], ["fail", 0.68]]},
    {"set": "konbini", "lines": [{"text": "Ça arrive ! Tiens, un nouveau repas : il est offert !", "voice": "mid", "who": "L'employé"}],
     "actors": [CLERK(pos=[8.2, 8.6], ry=-60, act="cheer", face="laugh", prop="bag"), Y(pos=[5.4, 9.2], ry=80, act="shock", act2="jump", act2At=0.55, face="shock", face2="stars", faceAt=0.55)],
     "cam": {"type": "orbit", "target": "clerk", "angle": [-25, -10], "dist": [10, 8.5], "height": [4.6, 4.6], "lookY": 4.4, "lookX": -1.5}, "fx": [{"type": "sparkle", "target": "yuki", "at": 0.55}], "sfx": [["ding", 0.1], ["cheer", 0.55]], "min": 2.6},
    {"set": "konbini", "text": "Dans ces supérettes, on peut aussi payer ses factures, retirer de l'argent… et même envoyer un colis !",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": cust(4, 12) + [CLERK(pos=[12.2, 9], ry=-90, act="serve", face="happy"), Y(pos=[6.8, 9], ry=90, act="idle", face="surprised", prop="bag")],
     "cam": {"type": "shot", "name": "wide"}, "sfx": [["bell_shrine", 0.2]]},
    {"set": "konbini", "text": "Au Japon, même la supérette est un petit paradis ! Abonne-toi pour la suite de mon voyage !",
     "overlay": "ABONNE-TOI !", "overlay_at": 0.55,
     "actors": [Y(pos=[-3, -3], to=[-3, 9], move=[0, 0.7], ry=0, act="walk", act2="wave", act2At=0.72, face="laugh", prop="bag")] + cust(4, 15),
     "cam": {"type": "orbit", "target": "yuki", "angle": [-10, 8], "dist": [12, 9.5], "height": [5, 4.8], "lookY": 4.5}, "fx": [{"type": "confetti", "at": 0.55}], "sfx": [["sparkle", 0.6]]},
]}
for sc in story["scenes"]:
    for a in sc.get("actors", []):
        if a.get("prop") is None and "prop" in a: del a["prop"]
    c = sc.get("cam", {})
    if c.get("type") == "orbit":
        c["dist"] = [round(d * 1.2, 1) for d in c["dist"]]
for sc in story["scenes"]: sc.setdefault("fov", 60 if sc["set"] != "onsen" else 52)
json.dump(story, open("stories/konbini.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes")
