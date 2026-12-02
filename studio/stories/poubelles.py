import json, random
# Rue (shotengai) : chaussée x -10..10, z 14..-150 ; boîte aux lettres rouge (-8.6, 2) face +z ;
# distributeur (8.8,-22) face -x ; poubelles canettes/bouteilles x=8.9 z=-24.5 / -26.6 (trou côté -x)
Y = lambda **kw: {"id": "yuki", "style": "yuki", **kw}
MAMIE = lambda **kw: {"id": "mamie", "style": "grandma", **kw}
POST = lambda **kw: {"id": "poste", "style": "postwoman", **kw}

def passants(n=5, seed=1, z=(-12, 6), prop="bag"):
    rnd = random.Random(seed); out = []
    for k in range(n):
        x = [-6.5, 5.0, -3.0, 7.0, -7.0, 3.0][k % 6]; z0 = rnd.uniform(*z); d = rnd.choice([-1, 1])
        out.append({"id": f"p{k}", "style": "salary2" if k % 3 == 0 else f"crowd{(k * 5 + seed) % 12}", "pos": [x, z0], "to": [x, z0 + d * 7],
                    "ry": 0 if d > 0 else 180, "act": "walk", "face": "neutral", "phase": k * 0.7, "prop": prop if k % 2 == 0 else None})
    return out

story = {"name": "poubelles", "music": "upbeat", "scenes": [
    {"set": "street", "text": "Dans cette rue au Japon, tout le monde sait quoi faire de ses déchets… sauf moi !", "overlay": "OÙ EST LA POUBELLE ?",
     "actors": [Y(pos=[0, 6], ry=0, act="think", face="surprised", prop="can")] + passants(5, 2, (-16, -3)),
     "cam": {"type": "free", "from": [1, 7, 21], "to": [0.5, 6.4, 17], "look": [0, 4, 0]}, "sfx": [["pop", 0.1]]},
    {"set": "street", "text": "Je viens de finir ma canette. Je cherche une poubelle… mais il n'y en a nulle part !",
     "actors": [Y(pos=[1, 9], to=[-1, 1], move=[0, 0.9], ry=180, ry2=150, ryAt=0.5, act="walk", face="surprised", prop="can")] + passants(4, 4, (-14, -2)),
     "cam": {"type": "orbit", "target": "yuki", "angle": [160, 200], "dist": [11, 10], "height": [4.6, 4.8], "lookY": 4.4}, "sfx": [["whoosh", 0.2]]},
    {"set": "street", "text": "Au Japon, il n'y a presque aucune poubelle dans les rues. Et pourtant, elles sont parmi les plus propres du monde !",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": [Y(pos=[0, 7], ry=0, act="shock", face="shock", prop="can")] + passants(6, 7),
     "cam": {"type": "free", "from": [0, 14, 28], "to": [0, 11, 22], "look": [0, 3, -20]}, "sfx": [["bell_shrine", 0.1]]},
    {"set": "street", "text": "Essai numéro un : je pose discrètement ma canette par terre… et une mamie me fixe très, très fort !",
     "overlay": "ESSAI 1 : RATÉ", "overlay_at": 0.62,
     "actors": [Y(pos=[0, 5], ry=-20, act="bowhold", act2="shock", act2At=0.55, face="determined", face2="shock", faceAt=0.55, prop="can"),
                MAMIE(pos=[-4.5, 2], ry=60, act="idle", act2="armscross", act2At=0.5, face="neutral", face2="angry", faceAt=0.5)],
     "cam": {"type": "orbit", "target": "yuki", "angle": [25, 10], "dist": [11, 9.5], "height": [4.6, 4.8], "lookY": 4.2, "lookX": -1.5}, "fx": ["shake"], "sfx": [["tick", 0.2], ["gasp", 0.55], ["fail", 0.64]]},
    {"set": "street", "lines": [{"text": "On ne laisse jamais rien par terre, ma petite ! Ramasse ça tout de suite !", "voice": "old", "who": "La mamie"}],
     "actors": [MAMIE(pos=[-3.2, 4], ry=70, act="point", face="angry"), Y(pos=[0.6, 4.6], ry=-100, act="cry", face="cry", prop="can")],
     "cam": {"type": "free", "from": [-2.2, 5.6, 15], "to": [-1.6, 5.2, 12.5], "look": [-1.3, 3.6, 4.2]}, "sfx": [["scratch", 0.1]]},
    {"set": "street", "text": "Essai numéro deux : je trouve une jolie boîte rouge… mais c'est une boîte aux lettres !",
     "overlay": "ESSAI 2 : RATÉ", "overlay_at": 0.64,
     "actors": [Y(pos=[-6.0, 2.4], ry=-90, act="point", act2="shock", act2At=0.6, face="happy", face2="shock", faceAt=0.6, prop="can"),
                POST(pos=[-4.5, -3], to=[-4.5, 0.5], move=[0, 0.55], ry=10, act="walk", act2="shock", act2At=0.6, face="neutral", face2="angry", faceAt=0.6)],
     "cam": {"type": "free", "from": [0.5, 6, 15], "to": [-0.5, 5.6, 13], "look": [-6.5, 3.2, 2.5]}, "fx": ["shake"], "sfx": [["pop", 0.3], ["crash", 0.6], ["fail", 0.68]]},
    {"set": "street", "lines": [{"text": "Hé ! Ce n'est pas une poubelle ! C'est pour le courrier !", "voice": "high", "who": "La factrice"}],
     "actors": [POST(pos=[-3.2, 4.2], ry=-100, act="point", face="angry"), Y(pos=[-6.2, 2.2], ry=70, act="facepalm", face="sad", prop="can")],
     "cam": {"type": "free", "from": [-2.2, 6, 19], "to": [-2.8, 5.6, 16.5], "look": [-5.4, 3.4, 3]}, "sfx": [["boing", 0.1]]},
    {"set": "street", "text": "En fait, ici, chacun garde ses déchets dans son sac… et les trie une fois rentré à la maison !",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": [Y(pos=[0, 7], ry=0, act="think", face="surprised", prop="can")] + passants(6, 11),
     "cam": {"type": "shot", "name": "wide"}, "sfx": [["ding", 0.3]]},
    {"set": "street", "text": "Mais il y a une astuce : à côté des distributeurs automatiques, on trouve souvent une poubelle… rien que pour les canettes et les bouteilles !",
     "actors": [Y(pos=[2, -12], to=[6, -23.6], move=[0, 0.8], ry=160, ry2=90, ryAt=0.8, act="walk", act2="idle", act2At=0.82, face="stars", prop="can")],
     "cam": {"type": "free", "from": [-4, 7, -6], "to": [-2.5, 6.4, -14], "look": [8, 3.2, -24]}, "fx": [{"type": "sparkle", "target": "yuki", "at": 0.8}], "sfx": [["sparkle", 0.8]]},
    {"set": "street", "text": "Je glisse ma canette dans le bon trou… et voilà ! Victoire !",
     "overlay": "RÉUSSI !", "overlay_green": True, "overlay_at": 0.5,
     "actors": [Y(pos=[6.0, -23.0], ry=110, act="point", act2="cheer", act2At=0.45, face="determined", face2="laugh", faceAt=0.45)],
     "cam": {"type": "free", "from": [0.5, 6, -33], "to": [1.5, 5.6, -31.5], "look": [7, 3.0, -24]}, "fx": [{"type": "confetti", "at": 0.45}, {"type": "sparkle", "target": "yuki", "at": 0.45}], "sfx": [["ding", 0.4], ["cheer", 0.5]]},
    {"set": "street", "text": "Et pendant la Coupe du monde de football, les supporters japonais ont même nettoyé les tribunes après les matchs !",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": [{"crowd": 9, "area": [-7, -2, 7, 8], "act": "clean", "face": "happy", "prop": "bag", "styles": ["crowd1", "crowd2", "crowd4", "crowd7", "crowd9", "salary2"], "seed": 3},
                Y(pos=[0, 10], ry=0, act="clap", face="stars")],
     "cam": {"type": "free", "from": [0, 12, 26], "to": [0, 10, 21], "look": [0, 3, 0]}, "fx": [{"type": "sparkle", "target": "yuki"}], "sfx": [["cheer", 0.2]]},
    {"set": "street", "text": "Au Japon, ta poubelle, c'est ton sac ! Abonne-toi pour la suite de mon voyage !",
     "overlay": "ABONNE-TOI !", "overlay_at": 0.55,
     "actors": [Y(pos=[0, -4], to=[0, 8], move=[0, 0.7], ry=0, act="walk", act2="wave", act2At=0.72, face="laugh", prop="bag"),
                MAMIE(pos=[-4, 4], ry=30, act="wave", face="happy", showFrom=0.5)] + passants(4, 15),
     "cam": {"type": "orbit", "target": "yuki", "angle": [-10, 8], "dist": [13, 11], "height": [5, 4.8], "lookY": 4.5}, "fx": [{"type": "confetti", "at": 0.55}], "sfx": [["sparkle", 0.6]]},
]}
for sc in story["scenes"]:
    for a in sc.get("actors", []):
        if a.get("prop") is None and "prop" in a: del a["prop"]
    sc.setdefault("fov", 60)
json.dump(story, open("stories/poubelles.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes")
