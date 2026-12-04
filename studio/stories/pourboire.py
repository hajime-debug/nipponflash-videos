import json
# Pourboire : restaurant de ramen (comptoir, tabourets ST, chef derrière en z=-4.6) puis la rue.
# FAIT RÉEL : au Japon, le pourboire n'est pas l'usage (restaurants, taxis, hôtels) — JNTO, japan.travel « Tipping in Japan ».
# Pour remercier en partant : « Gochisōsama deshita » (merci pour ce repas).
ST = [-7.5, -4.5, -1.5, 1.5, 4.5, 7.5]
def seat(id, style, i, act="sit+eat", face="happy", **kw):
    d = {"id": id, "style": style, "pos": [ST[i], 0.6], "y": 0.7, "ry": 180, "act": act, "face": face, "prop": "chopsticks"}
    d.update(kw); return d
def row(yuki_act="sit+eat", yuki_face="happy", others="sit+eat", oface="happy", **ykw):
    y = seat("yuki", "yuki", 2, yuki_act, yuki_face, **ykw)
    return [seat("kid", "kid", 0, others, oface, y=1.6), seat("papi", "grandpa", 1, others, oface, phase=1),
            y, seat("sal", "salary", 3, others, oface, phase=2), seat("etu", "student_m", 4, others, oface, phase=3),
            seat("fb", "friend_b", 5, others, oface, phase=4)]
chef = lambda **kw: {"id": "chef", "style": "chef", "pos": kw.pop("pos", [-1.5, -4.6]), "act": kw.pop("act", "idle"), "face": kw.pop("face", "happy"), **kw}
ROW = {"type": "free", "from": [13, 10, -6.4], "to": [12, 9.2, -6.0], "look": [-6, 4.4, 0.6], "look2": [-6, 4.6, 0.6]}
def close(target, angle=160, dist=7.6, height=6.4, lookY=5.0, a2=None, d2=None):
    return {"type": "orbit", "target": target, "angle": [angle, a2 if a2 is not None else angle + 6], "dist": [dist, d2 or dist - 0.9], "height": [height, height - 0.2], "lookY": lookY}
OTS_CHEF = {"type": "free", "from": [1.6, 6.9, 0.4], "to": [0.9, 6.6, -0.4], "look": [-1.5, 5.6, -4.6]}
Y = lambda **kw: {"id": "yuki", "style": "yuki", **kw}

story = {"name": "pourboire", "music": "upbeat", "scenes": [
    {"set": "ramen_shop", "text": "Dans ce restaurant au Japon, personne ne laisse de pourboire… sauf moi !", "overlay": "LE POURBOIRE",
     "actors": row(yuki_act="sit+point", yuki_face="laugh", prop="bill") + [chef(act="serve", pos=[5, -4.6])], "cam": ROW, "sfx": [["pop", 0.1], ["slurp", 0.5]]},
    {"set": "ramen_shop", "text": "Les ramen étaient délicieux. Alors, comme chez moi, je pose un joli billet sur le comptoir.",
     "actors": row(yuki_act="sit+serve", yuki_face="happy", prop="bill") + [chef(act="idle", pos=[3, -4.6])],
     "cam": close("yuki", 165, 10.5, 7.2, 4.8, 178, 9.4), "sfx": [["ding", 0.6]]},
    {"set": "street", "text": "Essai numéro un : je sors… et le chef me court après dans la rue !",
     "overlay": "ESSAI 1 : RATÉ", "overlay_at": 0.6,
     "actors": [Y(pos=[0, 2], to=[0, 8], move=[0, 0.5], ry=0, act="walk", act2="shock", act2At=0.55, face="happy", face2="shock", faceAt=0.55, ry2=180, ryAt=0.55),
                chef(pos=[1.5, -14], to=[0.8, 4.2], move=[0.1, 0.6], ry=0, act="run", act2="idle", act2At=0.62, face="surprised", prop="bill")],
     "cam": {"type": "free", "from": [3, 6.5, 22], "to": [2.5, 6, 19], "look": [0, 3.6, 0]}, "fx": ["shake"], "sfx": [["whoosh", 0.25], ["gasp", 0.55], ["fail", 0.64]]},
    {"set": "street", "lines": [{"text": "Mademoiselle ! Vous avez oublié votre argent !", "voice": "deep", "who": "Le chef"}],
     "actors": [chef(pos=[1.4, 4.6], ry=-90, act="bow", face="happy", prop="bill"), Y(pos=[-1.6, 4.6], ry=90, act="idle", face="surprised")],
     "cam": {"type": "free", "from": [0.8, 5.8, 15.5], "to": [0.6, 5.4, 13], "look": [0.2, 3.8, 4.6]}, "sfx": [["boing", 0.1]]},
    {"set": "ramen_shop", "text": "Essai numéro deux : je reviens le lendemain, et je cache le billet sous mon bol. Malin, non ?",
     "actors": row(yuki_act="sit+sneak", yuki_face="determined", prop="bill", others="sit+eat") + [chef(act="idle", pos=[6, -4.6])],
     "cam": close("yuki", 150, 7.2, 6.4, 5.0, 162, 6.2), "fx": [{"type": "sparkle", "target": "yuki", "at": 0.6}], "sfx": [["tick", 0.3], ["tick", 0.5]]},
    {"set": "ramen_shop", "text": "Raté ! Le chef le trouve tout de suite… et me le rend en s'inclinant.",
     "overlay": "ESSAI 2 : RATÉ", "overlay_at": 0.3,
     "actors": row(yuki_act="sit+facepalm", yuki_face="cry", others="sit+none", oface="surprised") + [chef(act="serve", act2="bow30", act2At=0.55, face="happy", pos=[-1.5, -4.6], prop="bill")],
     "cam": {"type": "free", "from": [9.0, 8.6, -1.4], "to": [8.4, 8.2, -1.6], "look": [-2.0, 4.6, -3.0]}, "sfx": [["fail", 0.32], ["boing", 0.6]]},
    {"set": "ramen_shop", "lines": [{"text": "Ici, pas de pourboire, mademoiselle. Un bon service, c'est normal !", "voice": "mid", "who": "Papi"}],
     "actors": [{**a, "ry": 90, "act": "sit+point"} if a["id"] == "papi" else ({**a, "ry": 250} if a["id"] == "yuki" else a) for a in row(yuki_act="sit+think", yuki_face="surprised", others="sit+none", oface="happy")] + [chef(face="happy", pos=[6, -4.6])],
     "cam": {"type": "orbit", "target": "papi", "angle": [28, 20], "dist": [10, 8.8], "height": [5.4, 5.4], "lookY": 4.8}},
    {"set": "ramen_shop", "text": "C'est vrai : au Japon, le pourboire n'est pas l'usage. Au restaurant, en taxi ou à l'hôtel, on n'en laisse pas.",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": row(others="sit+eat") + [chef(act="nod", pos=[2, -4.6])], "cam": {"type": "free", "from": [-13, 9, -6.4], "to": [-12, 8.4, -6.0], "look": [4, 4.4, 0.6]},
     "sfx": [["bell_shrine", 0.1]]},
    {"set": "ramen_shop", "text": "Alors, comment dire merci au chef ? Papi me souffle la formule magique.",
     "actors": [{**a, "ry": 90, "act": "sit+nod"} if a["id"] == "papi" else ({**a, "ry": 250} if a["id"] == "yuki" else a) for a in row(yuki_act="sit+think", yuki_face="determined", others="sit+eat")] + [chef(pos=[4, -4.6])],
     "cam": close("yuki", 200, 7.4, 6.4, 5.2, 190), "sfx": [["ding", 0.3]]},
    {"set": "ramen_shop", "lines": [{"text": "Gochisōsama deshita !", "say": "Gotchisoussama déchita !", "voice": "excited", "nocheck": True}], "min": 2.4,
     "overlay": "MERCI POUR CE REPAS !", "overlay_green": True,
     "actors": row(yuki_act="bow", yuki_face="laugh", others="sit+none", y=0, pos=[ST[2], 2.2]) + [chef(act="idle", act2="bow30", act2At=0.6, face="surprised", face2="laugh", faceAt=0.6, pos=[1.2, -4.6], ry=-15)],
     "cam": {"type": "free", "from": [-3.6, 6.8, -5.6], "to": [-3.4, 6.4, -5.2], "look": [-1.5, 4.4, 2.2]}, "sfx": [["sparkle", 0.2]]},
    {"set": "ramen_shop", "text": "Le chef s'incline, tout sourire. Ça, ça vaut tous les pourboires du monde !",
     "overlay": "RÉUSSI !", "overlay_green": True, "overlay_at": 0.35,
     "actors": row(yuki_act="sit+cheer", yuki_face="laugh", others="sit+clap") + [chef(act="bow30", face="laugh")],
     "cam": {"type": "free", "from": [9.0, 8.6, -1.4], "to": [8.4, 8.2, -1.6], "look": [-2.0, 4.6, -3.0]}, "fx": [{"type": "confetti", "at": 0.35}, {"type": "hearts", "target": "chef"}], "sfx": [["cheer", 0.35]]},
    {"set": "street", "time": "night", "text": "Au Japon, un merci sincère vaut mieux qu'un billet. Abonne-toi pour la suite de mon voyage !",
     "overlay": "ABONNE-TOI !", "overlay_at": 0.55,
     "actors": [{"id": "yuki", "style": "yuki", "pos": [0, -2], "to": [0, 9], "act": "walk", "face": "laugh", "act2": "wave", "act2At": 0.75},
                {"crowd": 10, "area": [-8, -40, 8, -10], "act": "walk", "seed": 5, "to": [0, 6]}],
     "cam": {"type": "orbit", "target": "yuki", "angle": [-15, 10], "dist": [13, 10], "height": [5.5, 5], "lookY": 4.6}, "fx": ["petals"], "sfx": [["sparkle", 0.6]]},
]}
for sc in story["scenes"]:
    sc.setdefault("fov", 62 if sc["set"] == "ramen_shop" else 60)
json.dump(story, open("stories/pourboire.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes")
