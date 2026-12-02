import json, math, random
# Island: promenade z in [-8, 4], mur de quai z=5, mer z>5 ; ponton x=8 de z=5 a 29 ; marche x=-12 z=-2.5
random.seed(5)

def cat(i, pos, act="sit", to=None, ry=None, scale=1.45, **kw):
    d = {"id": f"cat#{i}", "pos": list(pos), "act": act, "scale": scale, "phase": i * 0.37}
    if to:
        d["to"] = list(to)
        d["ry"] = math.degrees(math.atan2(to[0] - pos[0], to[1] - pos[1])) if ry is None else ry
    else:
        d["ry"] = random.uniform(-60, 60) if ry is None else ry
    d.update(kw); return d

def lazy_cats(n=10, seed=1, area=(-16, -8, 16, 3), skip_near=None):
    rnd = random.Random(seed); out = []
    for k in range(n):
        x, z = rnd.uniform(area[0], area[2]), rnd.uniform(area[1], area[3])
        if skip_near and abs(x - skip_near[0]) < 2.5 and abs(z - skip_near[1]) < 2.5: x += 4
        out.append(cat(10 + k, (x, z), rnd.choice(["sit", "sleep", "idle", "walk"]), ry=rnd.uniform(-90, 90)))
    return out

def swarm(target, n=22, r0=14, r1=1.6, move=(0.05, 0.6), act="run"):
    rnd = random.Random(9); out = []
    for k in range(n):
        a = rnd.uniform(-math.pi, math.pi); rr = r0 + rnd.uniform(-3, 4)
        p = (target[0] + math.sin(a) * rr, max(-8, min(4.5, target[1] + math.cos(a) * rr * 0.5)))
        q = (target[0] + math.sin(a) * (r1 + rnd.uniform(0, 1.8)), target[1] + math.cos(a) * (r1 + rnd.uniform(0, 1.2)))
        out.append(cat(k, p, act, to=q, move=[move[0] + rnd.uniform(0, 0.15), move[1] + rnd.uniform(0, 0.2)]))
    return out

Y = lambda **kw: {"id": "yuki", "style": "yuki", **kw}

story = {"name": "ile", "music": "island", "scenes": [
    {"set": "island", "text": "Sur cette île au Japon, tout le monde a un chat… sauf moi !", "overlay": "L'ÎLE AUX CHATS",
     "actors": [Y(pos=[8, 22], to=[8, 9], act="walk", face="happy", ry=180), cat(0, (6.4, 13), "sit", ry=160), cat(1, (9.6, 16), "sleep", ry=200), cat(2, (6.8, 19), "walk", to=(6.8, 11))],
     "cam": {"type": "orbit", "target": "yuki", "angle": [200, 185], "dist": [13, 10], "height": [6, 5.4], "lookY": 4}, "sfx": [["wave", 0.05], ["meow", 0.6]]},
    {"set": "island", "text": "Ici, il y a beaucoup plus de chats que d'habitants. Sur les quais, sur les bateaux, dans les rues… partout !",
     "overlay": "CHATS PARTOUT !", "overlay_at": 0.5,
     "actors": lazy_cats(16, 3) + [Y(pos=[3, 2], ry=-20, act="shock", face="surprised")],
     "cam": {"type": "shot", "name": "wide"}, "sfx": [["meow", 0.3], ["meow", 0.7]]},
    {"set": "island", "text": "La mamie du coin ? Elle a une armée de chats derrière elle.",
     "actors": [{"id": "mamie", "style": "grandma", "pos": [-9, -2], "to": [3, 0], "act": "walk", "face": "happy", "ry": 100, "linear": True}] +
               [cat(k, (-12 - (k % 3) * 1.8, -3 + (k // 3) * 1.4), "walk", to=(-0.5 - (k % 3) * 1.8, -1 + (k // 3) * 1.4), linear=True) for k in range(6)],
     "cam": {"type": "free", "from": [1, 5.5, 13], "to": [3, 5, 11.5], "look": [-3, 2.5, -1], "look2": [0, 2.5, -1]}, "sfx": [["meow", 0.4]]},
    {"set": "island", "text": "Le vieux pêcheur ? Ses chats attendent le poisson, bien sagement à côté de lui.",
     "actors": [{"id": "papi", "style": "grandpa", "pos": [8, 12], "ry": 0, "y": 0, "act": "sitfloor", "face": "happy", "prop": "fish"},
                cat(0, (6.5, 11.6), "sit", ry=70), cat(3, (9.5, 11.8), "sit", ry=-70), cat(5, (6.3, 13.4), "sit", ry=40), cat(6, (9.2, 9.8), "idle", ry=-20)],
     "cam": {"type": "free", "from": [9.5, 6.2, 22], "to": [9, 5.6, 20], "look": [8, 2.4, 11.5]}, "sfx": [["wave", 0.1], ["meow", 0.5]]},
    {"set": "island", "text": "Et moi ? Rien. Même pas un petit chaton.",
     "actors": [Y(pos=[0, 0], ry=10, act="none", face="sad"), cat(4, (-7, 2), "walk", to=(7, 2.5), linear=True)],
     "cam": {"type": "orbit", "target": "yuki", "angle": [10, 0], "dist": [9, 7.5], "height": [5, 5], "lookY": 4.2}},
    {"set": "island", "lines": [{"text": "Minou, minou, minou !", "voice": "excited"}],
     "actors": [Y(pos=[0, 0], ry=0, act="sitfloor", face="laugh"), cat(1, (-4, -3), "sit", ry=60), cat(2, (3.5, -4), "sit", ry=-45), cat(7, (4, 2.5), "sit", ry=-100)],
     "cam": {"type": "orbit", "target": "yuki", "angle": [15, 5], "dist": [10, 8.5], "height": [4.2, 4.0], "lookY": 2.6}, "min": 1.9},
    {"set": "island", "text": "Essai numéro un : ils me regardent… et ils partent tous.", "overlay": "ESSAI 1 : RATÉ", "overlay_at": 0.55,
     "actors": [Y(pos=[0, 0], ry=0, act="sitfloor", face="neutral", face2="cry", faceAt=0.5),
                cat(1, (-4, -3), "walk", to=(-12, -6), move=[0.3, 1]), cat(2, (3.5, -4), "walk", to=(12, -7), move=[0.35, 1]), cat(7, (4, 2.5), "walk", to=(14, 3), move=[0.25, 1])],
     "cam": {"type": "orbit", "target": "yuki", "angle": [5, -5], "dist": [11, 12], "height": [5, 5.6], "lookY": 2.4}, "sfx": [["fail", 0.55]]},
    {"set": "island", "text": "Essai numéro deux : je fais miaou. Le gros chat orange n'aime pas du tout.", "overlay": "ESSAI 2 : RATÉ", "overlay_at": 0.62,
     "actors": [Y(pos=[0, 0], ry=-60, act="meow", act2="fall", act2At=0.6, face="happy", face2="shock", faceAt=0.6),
                cat(3, (-2.8, -0.8), "sit", ry=110, act2="jump", act2At=0.58, scale=1.9)],
     "fx": ["shake", {"type": "smoke", "at": [-1.2, 1, 0.6], "time": 0.6, "n": 10, "size": 1.6}],
     "cam": {"type": "orbit", "target": "yuki", "angle": [20, 12], "dist": [16.5, 15.5], "height": [6, 5.6], "lookY": 2.4, "lookX": 1.8}, "fx2": [], "sfx": [["meow", 0.3], ["scratch", 0.6], ["crash", 0.64], ["fail", 0.7]]},
    {"set": "island", "lines": [{"text": "Ha ha ! Ici, les pêcheurs nourrissent les chats depuis toujours. Ils portent bonheur !", "voice": "old", "who": "Le pêcheur"}],
     "overlay": "CHAT = BONHEUR", "overlay_green": True,
     "actors": [{"id": "papi", "style": "grandpa", "pos": [-2, 1], "ry": 40, "act": "point", "face": "laugh", "propL": "fish"}, Y(pos=[2.2, 2.6], ry=-120, act="think", face="surprised"),
                cat(0, (-3.8, -0.4), "sit", ry=60)],
     "cam": {"type": "orbit", "target": "papi", "angle": [25, 15], "dist": [10.5, 9], "height": [5, 5], "lookY": 4.4, "lookX": 1}},
    {"set": "island", "text": "C'est vrai ! Sur l'île de Tashirojima, il y a même un petit sanctuaire pour les chats. Et les chiens n'y sont pas les bienvenus.",
     "say": "C'est vrai ! Sur l'île de Tashirodjima, il y a même un petit sanctuaire pour les chats. Et les chiens n'y sont pas les bienvenus.",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": [cat(k, (-2 + k * 1.9, 3.8), ["sit", "sit", "sleep"][k % 3], ry=0) for k in range(8)] + [cat(8 + k, (7 + (k % 2) * 2, 8 + k * 2.6), ["sit", "sleep"][k % 2], ry=0) for k in range(6)],
     "cam": {"type": "free", "from": [-8, 10, -8], "to": [-6.5, 9, -6], "look": [6, 0.5, 9]}, "time": "sunset", "fx": [{"type": "sparkle", "target": "cat#3"}], "sfx": [["bell_shrine", 0.2]]},
    {"set": "island", "text": "Alors j'ai une idée. Je file au petit marché… et j'achète un poisson.",
     "actors": [Y(pos=[-12, 1.2], ry=180, ry2=15, ryAt=0.5, act="none", act2="cheer", act2At=0.6, face="determined", face2="proud", faceAt=0.6, prop="fish"),
                {"id": "vend", "style": "postwoman", "pos": [-12, -5.2], "ry": 0, "act": "wave", "face": "happy"}],
     "cam": {"type": "free", "from": [-6, 5.5, 9], "to": [-7.5, 5.2, 7.5], "look": [-12, 3.6, -1]}, "fx": [{"type": "sparkle", "target": "yuki", "at": 0.6}], "sfx": [["ding", 0.6]]},
    {"set": "island", "text": "Je lève le poisson bien haut… et là…",
     "actors": [Y(pos=[0, 0], ry=0, act="cheer", face="proud", prop="fish")] + lazy_cats(10, 12, area=(-14, -7, 14, 3), skip_near=(0, 0)),
     "cam": {"type": "orbit", "target": "yuki", "angle": [8, 0], "dist": [9, 6.5], "height": [3.4, 3.8], "lookY": 5.2}, "sfx": [["rise", 0.1]], "min": 2.6},
    {"set": "island", "lines": [{"text": "Tous les chats de l'île me foncent dessus !", "voice": "excited"}], "overlay": "ALERTE CHATS !!!", "overlay_red": True,
     "actors": [Y(pos=[0, 0], ry=0, act="shock", face="shock", prop="fish")] + swarm((0, 0), 24),
     "cam": {"type": "orbit", "target": "yuki", "angle": [-25, 20], "dist": [16, 13], "height": [9, 8], "lookY": 1.5}, "fx": ["shake"], "sfx": [["horn", 0.05], ["meow", 0.2], ["meow", 0.4], ["meow", 0.6]], "min": 2.8},
    {"set": "island", "text": "Vingt-quatre chats sur moi. Je ne peux plus bouger… mais je suis la fille la plus heureuse du monde.",
     "actors": [Y(pos=[0, 0], ry=0, act="sitfloor", face="love")] + [cat(k, (math.sin(k * 0.8) * (1.4 + (k % 3) * 0.9), math.cos(k * 0.8) * (1.2 + (k % 3) * 0.8)), ["sit", "sleep", "idle"][k % 3], ry=180 + math.degrees(k * 0.8)) for k in range(16) if not (math.cos(k * 0.8) > 0.25 and abs(math.sin(k * 0.8)) < 0.75)]
               + [cat(20, (0, 0.6), "sleep", y=1.6, ry=90), cat(21, (0.2, 0.2), "sit", y=5.4, ry=0, scale=1.2)],
     "cam": {"type": "orbit", "target": "yuki", "angle": [15, -10], "dist": [9.5, 8], "height": [9, 8.4], "lookY": 1.8}, "fx": [{"type": "hearts", "target": "yuki"}], "sfx": [["meow", 0.2], ["sparkle", 0.6]]},
    {"set": "island", "text": "Sur cette île, tout le monde a un chat… même moi. Abonne-toi pour la suite de mon voyage au Japon !",
     "overlay": "ABONNE-TOI !", "overlay_at": 0.55,
     "actors": [Y(pos=[-2, -2], to=[2, 2.5], act="walk", act2="wave", act2At=0.7, face="laugh", ry=40)] +
               [cat(k, (-4 - (k % 4) * 1.6, -3.5 - (k // 4) * 1.5), "walk", to=(0 - (k % 4) * 1.6, 1 - (k // 4) * 1.5)) for k in range(8)],
     "cam": {"type": "orbit", "target": "yuki", "angle": [30, 10], "dist": [12, 10], "height": [5.5, 5], "lookY": 3.6}, "fx": ["petals"], "sfx": [["sparkle", 0.6]]},
]}
for i, sc in enumerate(story["scenes"]):
    if 1 <= i <= 13 and i != 9: sc.setdefault("time", "day")
json.dump(story, open("stories/ile.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes")
