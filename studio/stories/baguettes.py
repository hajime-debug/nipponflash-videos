import json
# Baguettes : restaurant (décor ramen_shop). Tabourets x = -7.5 -4.5 -1.5 1.5 4.5 7.5 (assis z=0.6, y=0.7, ry=180 = face au comptoir z=-2).
# Toggles : "rice": True => bols de riz (places 2 = Yuki, 3 = Mika) + assiette de tempura devant Yuki ; "sticks": "up" (plantées dans le riz) | "rest" (sur le hashioki).
# FAITS RÉELS : planter ses baguettes debout dans le riz (tsukitate-bashi) rappelle le bol de riz offert au défunt lors des funérailles ;
# passer un aliment de baguettes à baguettes (hashi-watashi / awase-bashi) rappelle le kotsuage, où la famille ramasse et se transmet
# les os du défunt avec des baguettes après la crémation. Les deux sont tabous à table. On pose ses baguettes sur le repose-baguettes (hashioki).
# (japan-guide.com « Chopsticks » ; nippon.com « Chopstick etiquette » ; Kids Web Japan).
ST = [-7.5, -4.5, -1.5, 1.5, 4.5, 7.5]
def seat(id, style, i, act="sit+eat", face="happy", **kw):
    d = {"id": id, "style": style, "pos": [ST[i], 0.6], "y": 0.7, "ry": 180, "act": act, "face": face, "prop": "chopsticks"}
    d.update(kw); return d
def row(yuki="sit+eat", yface="happy", mika="sit+eat", mface="happy", others="sit+eat", oface="happy", yk=None, mk=None):
    return [seat("papi", "grandpa", 0, others, oface), seat("sal", "salary", 1, others, oface, phase=1),
            seat("yuki", "yuki", 2, yuki, yface, **(yk or {})), seat("mika", "friend_b", 3, mika, mface, **(mk or {})),
            seat("etu", "student_m", 4, others, oface, phase=2), seat("oba", "grandma", 5, others, oface, phase=3)]
chef = lambda **kw: {"id": "chef", "style": "chef", "pos": kw.pop("pos", [0, -4.6]), "act": kw.pop("act", "idle"), "face": kw.pop("face", "happy"), **kw}
ROW = {"type": "free", "from": [13, 10, -6.4], "to": [12, 9.2, -6.0], "look": [-6, 4.4, 0.6], "look2": [-6, 4.6, 0.6]}
# vue de face (derrière le comptoir) sur Yuki et Mika
DUO = {"type": "free", "from": [0, 7.4, -6.2], "to": [0, 7.1, -5.6], "look": [0, 4.6, 0.4]}
BOWL = {"type": "free", "from": [-0.2, 7.2, -5.8], "to": [-0.6, 6.9, -5.0], "look": [-1.0, 4.6, -0.4]}
def close(target, angle=165, dist=7.6, height=6.4, lookY=5.0, a2=None, d2=None):
    return {"type": "orbit", "target": target, "angle": [angle, a2 if a2 is not None else angle + 6], "dist": [dist, d2 or dist - 0.9], "height": [height, height - 0.2], "lookY": lookY}

story = {"name": "baguettes", "music": "upbeat", "scenes": [
    {"set": "ramen_shop", "rice": True, "text": "Dans ce restaurant au Japon, tout le monde sait manier les baguettes… sauf moi !", "overlay": "お箸 = BAGUETTES",
     "actors": row(yuki="sit+think", yface="surprised") + [chef(act="serve", pos=[5, -4.6])], "cam": ROW, "sfx": [["ding", 0.1], ["pop", 0.45]]},
    {"set": "ramen_shop", "rice": True, "text": "Mon amie Mika m'invite. Devant moi : un bol de riz tout chaud, et une crevette tempura.",
     "actors": row(yuki="sit+none", yface="happy", mika="sit+wave", mface="laugh") + [chef(pos=[5, -4.6])], "cam": DUO, "sfx": [["pop", 0.3]]},
    {"set": "ramen_shop", "rice": True, "sticks": "up", "text": "Essai numéro un : je fais une pause… et je plante mes baguettes debout dans le riz !", "overlay": "ESSAI 1 : RATÉ", "overlay_at": 0.62,
     "actors": row(yuki="sit+none", yface="happy", yk={"prop": None, "face2": "surprised", "faceAt": 0.65}, mika="sit+none", mface="happy", mk={"act2": "sit+shock", "act2At": 0.55, "face2": "shock", "faceAt": 0.55}, others="sit+none") + [chef(act="idle", act2="shock", act2At=0.6, face2="shock", faceAt=0.6, pos=[-1.5, -4.6])],
     "cam": BOWL, "sfx": [["pop", 0.3], ["gasp", 0.56], ["fail", 0.64]]},
    {"set": "ramen_shop", "rice": True, "sticks": "up", "lines": [{"text": "Non ! Des baguettes plantées dans le riz, c'est pour les funérailles !", "voice": "high", "who": "Mika"}],
     "actors": row(yuki="sit+shock", yface="shock", yk={"prop": None, "ry": 140}, mika="sit+point", mface="angry", mk={"ry": 230}, others="sit+none", oface="surprised") + [chef(face="surprised", pos=[5, -4.6])],
     "cam": close("mika", 200, 7.6, 6.4, 5.0, 194), "fx": ["shake"], "sfx": [["boing", 0.1]]},
    {"set": "ramen_shop", "rice": True, "sticks": "up", "text": "C'est vrai : au Japon, un bol de riz avec des baguettes plantées debout, c'est l'offrande qu'on dépose pour un défunt.",
     "overlay": "FAIT RÉEL", "overlay_green": True, "actors": [], "fov": 50,
     "cam": {"type": "free", "from": [-1.5, 6.4, 2.4], "to": [-1.5, 6.0, 1.6], "look": [-1.5, 4.5, -1.3]}, "fx": [{"type": "steam", "at": [-1.5, 4.5, -1.3], "n": 5}], "sfx": [["bell_shrine", 0.1]]},
    {"set": "ramen_shop", "rice": True, "sticks": "rest", "lines": [{"text": "Les baguettes, on les pose ici, sur le repose-baguettes. Le hashioki !", "say": "Les baguettes, on les pose ici, sur le repose-baguettes. Le hachi oki !", "voice": "deep", "who": "Le chef"}],
     "actors": row(yuki="sit+nod", yface="happy", yk={"prop": None}, mika="sit+none", mface="happy", others="sit+none") + [chef(act="point", face="happy", pos=[2.5, -4.6], ry=-30)],
     "cam": {"type": "free", "from": [-2.4, 7.4, -5.6], "to": [-2.2, 7.0, -4.9], "look": [-0.9, 4.2, -0.6]}, "fx": [{"type": "sparkle", "target": "yuki", "at": 0.4}], "sfx": [["sparkle", 0.4]]},
    {"set": "ramen_shop", "rice": True, "text": "Essai numéro deux : Mika veut goûter ma crevette… alors je la lui passe, de baguettes à baguettes !", "overlay": "ESSAI 2 : RATÉ", "overlay_at": 0.66,
     "actors": row(yuki="sit+point", yface="laugh", yk={"prop": "chopsticks_food", "ry": 150, "face2": "surprised", "faceAt": 0.7}, mika="sit+point", mface="happy", mk={"ry": 210}, others="sit+none") + [chef(act="idle", act2="shock", act2At=0.6, face2="shock", faceAt=0.6, pos=[0, -4.6])],
     "cam": DUO, "sfx": [["swish", 0.3], ["gasp", 0.6], ["fail", 0.68]]},
    {"set": "ramen_shop", "rice": True, "lines": [{"text": "Aïe aïe aïe ! Jamais de baguettes à baguettes, ma petite !", "voice": "old", "who": "La mamie"}],
     "actors": row(yuki="sit+facepalm", yface="sad", mika="sit+shock", mface="surprised", others="sit+none", oface="surprised", mk={"ry": 230}) [:5] + [seat("oba", "grandma", 5, "sit+point", "angry", ry=250)] + [chef(face="surprised", pos=[5, -4.6])],
     "cam": close("oba", 200, 8.0, 6.4, 5.0, 192), "sfx": [["boing", 0.15]]},
    {"set": "ramen_shop", "rice": True, "sticks": "rest", "text": "Car après une crémation, la famille ramasse les os du défunt avec des baguettes, à deux. Ce geste, on ne le fait jamais à table.",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": row(yuki="sit+think", yface="surprised", yk={"prop": None}, mika="sit+nod", mface="neutral", others="sit+none", oface="neutral") + [chef(act="nod", face="neutral", pos=[2, -4.6])],
     "cam": ROW, "sfx": [["bell_shrine", 0.1]]},
    {"set": "ramen_shop", "rice": True, "text": "Alors je pose ma crevette dans le bol de Mika… et elle la prend elle-même. Itadakimasu !",
     "say": "Alors je pose ma crevette dans le bol de Mika… et elle la prend elle-même. Itadakimassou !",
     "overlay": "RÉUSSI !", "overlay_green": True, "overlay_at": 0.6,
     "actors": row(yuki="sit+serve", yface="happy", yk={"prop": "chopsticks_food", "ry": 160, "act2": "sit+cheer", "act2At": 0.6, "face2": "laugh", "faceAt": 0.6}, mika="sit+eat", mface="laugh", mk={"ry": 200}, others="sit+clap") + [chef(act="clap", face="laugh", pos=[0, -4.6])],
     "cam": DUO, "fx": [{"type": "sparkle", "target": "yuki", "at": 0.6}, {"type": "confetti", "at": 0.62}], "sfx": [["sparkle", 0.6], ["cheer", 0.64]]},
    {"set": "ramen_shop", "rice": True, "sticks": "rest", "lines": [{"text": "Bravo ! Tu manges comme une vraie Japonaise !", "voice": "deep", "who": "Le chef"}],
     "actors": row(yuki="sit+cheer", yface="laugh", yk={"prop": None}, mika="sit+clap", mface="laugh", others="sit+clap") + [chef(act="thumbs", face="laugh", pos=[-1.5, -4.6])],
     "cam": {"type": "free", "from": [1.6, 6.9, 0.4], "to": [0.9, 6.6, -0.4], "look": [-1.5, 5.6, -4.6]}, "fx": [{"type": "hearts", "target": "chef"}], "sfx": [["ding", 0.2]]},
    {"set": "street", "time": "night", "text": "Dans ce restaurant, tout le monde sait manier les baguettes… et maintenant, moi aussi ! Abonne-toi pour la suite !",
     "overlay": "ABONNE-TOI !", "overlay_at": 0.55, "fx": ["petals"],
     "actors": [{"id": "yuki", "style": "yuki", "pos": [0, -2], "to": [0, 9], "act": "walk", "face": "laugh", "act2": "wave", "act2At": 0.75},
                {"crowd": 10, "area": [-8, -40, 8, -10], "act": "walk", "seed": 4, "to": [0, 6]}],
     "cam": {"type": "orbit", "target": "yuki", "angle": [-15, 10], "dist": [13, 10], "height": [5.5, 5], "lookY": 4.6}, "sfx": [["sparkle", 0.6]]},
]}
for sc in story["scenes"]:
    if sc["set"] == "ramen_shop": sc.setdefault("fov", 62)
json.dump(story, open("stories/baguettes.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes", sum(len(s.get("text", "")) + sum(len(l["text"]) for l in s.get("lines", [])) for s in story["scenes"]), "caractères")
