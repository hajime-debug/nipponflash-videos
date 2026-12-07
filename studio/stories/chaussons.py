import json
# Chaussons : maison japonaise (décor "house"). genkan sol y=0 (z 6..15) ; plancher y=0.9 (z<6) ; tatami x 1..14 z -12..4 (y 1.05) ;
# toilettes x -13..-7 z -12..-6 ; chabudai (7.5,-4) ; toggles shoesOff / slippersOff / tslip.
# FAITS RÉELS : au Japon on enlève ses chaussures dans l'entrée (genkan) avant d'entrer chez quelqu'un ; on porte des chaussons
# à l'intérieur mais on les retire avant de marcher sur le tatami (chaussettes ou pieds nus) ; les toilettes ont souvent
# leurs propres chaussons, qui restent dans la pièce (japan-guide.com « Indoor Manners » ; nippon.com « Slippers in Japan » ;
# Kids Web Japan).
F, P = 0.9, 1.05   # hauteur plancher / tatami
mama = lambda **kw: {"id": "mama", "style": "mama_h", "y": F, **kw}
papa = lambda **kw: {"id": "papa", "style": "papa_h", "y": F, **kw}
hana = lambda **kw: {"id": "hana", "style": "hana_h", "y": F, **kw}
oba = lambda **kw: {"id": "oba", "style": "grandma_h", "y": P, **kw}
GENKAN = {"type": "free", "from": [0, 8.5, 25], "to": [0, 8.0, 21], "look": [0, 3.2, 0]}
TATAMI = {"type": "free", "from": [-2.5, 8.0, 9.5], "to": [-1.5, 7.6, 8.0], "look": [6.0, 3.0, -4.0]}
WC = {"type": "free", "from": [-6.5, 6.5, 3.5], "to": [-7.5, 6.2, 2.0], "look": [-10, 2.6, -9]}

story = {"name": "chaussons", "music": "school", "scenes": [
    {"set": "house", "text": "Dans cette maison au Japon, tout le monde sait quoi mettre aux pieds… sauf moi !", "overlay": "CHEZ HANA",
     "actors": [hana(pos=[-2.5, 2.5], act="wave", face="happy"), mama(pos=[1.0, 1.0], act="bow15", face="happy"), papa(pos=[4.5, 1.5], act="idle", face="happy"),
                {"id": "yuki", "style": "yuki_out", "pos": [0.5, 13.0], "ry": 180, "act": "idle", "face": "surprised"}],
     "cam": GENKAN, "sfx": [["ding", 0.1], ["pop", 0.4]]},
    {"set": "house", "text": "Essai numéro un : je dis bonjour, et j'entre direct… avec mes baskets !", "overlay": "ESSAI 1 : RATÉ", "overlay_at": 0.6,
     "actors": [hana(pos=[-3.5, 1.0], act="idle", act2="shock", act2At=0.5, face="happy", face2="shock", faceAt=0.5),
                mama(pos=[3.0, 0.0], act="idle", act2="shock", act2At=0.5, face="happy", face2="shock", faceAt=0.5),
                {"id": "yuki", "style": "yuki_out", "pos": [0, 11.5], "to": [0, 3.5], "move": [0, 0.5], "ry": 180, "act": "walk", "act2": "idle", "act2At": 0.5, "face": "laugh", "face2": "surprised", "faceAt": 0.55, "yTo": F, "yMove": [0.38, 0.45]}],
     "cam": {"type": "free", "from": [4, 7.5, 17], "to": [3.5, 7.0, 14], "look": [0, 3.0, 5]}, "sfx": [["swish", 0.2], ["gasp", 0.5], ["fail", 0.62]]},
    {"set": "house", "lines": [{"text": "Stop ! Les chaussures, on les enlève dans l'entrée. Ça s'appelle le genkan !", "say": "Stop ! Les chaussures, on les enlève dans l'entrée. Ça s'appelle le guènkane !", "voice": "high", "who": "Hana"}],
     "actors": [hana(pos=[-2.0, 4.2], ry=40, act="point", face="angry"),
                {"id": "yuki", "style": "yuki_out", "pos": [1.6, 8.5], "ry": -70, "act": "shock", "face": "shock"}],
     "cam": {"type": "free", "from": [0, 6.5, 18], "to": [0, 6.3, 16], "look": [0, 3.8, 5.5]}, "sfx": [["boing", 0.1]]},
    {"set": "house", "shoesOff": True, "text": "J'enlève mes baskets, je les laisse dans l'entrée… et Hana me donne des chaussons.",
     "actors": [hana(pos=[-2.0, 3.6], ry=20, act="serve", face="happy"),
                {"id": "yuki", "style": "yuki_slip", "y": F, "pos": [1.0, 4.2], "ry": -30, "act": "idle", "face": "happy"}],
     "cam": {"type": "free", "from": [0, 7.0, 19], "to": [0, 6.8, 17], "look": [-0.5, 3.5, 4]}, "fx": [{"type": "sparkle", "target": "yuki", "at": 0.4}], "sfx": [["pop", 0.3], ["sparkle", 0.5]]},
    {"set": "house", "shoesOff": True, "text": "Essai numéro deux : j'entre dans la chambre en chaussons… mais sur le tatami, on n'en porte pas !", "overlay": "ESSAI 2 : RATÉ", "overlay_at": 0.62,
     "actors": [oba(pos=[10.8, -4], ry=-90, act="sitfloor", act2="shock", act2At=0.55, face="happy", face2="shock", faceAt=0.55),
                {"id": "yuki", "style": "yuki_slip", "y": F, "pos": [-3, -1], "to": [4.0, -1.5], "move": [0, 0.5], "ry": 90, "act": "walk", "act2": "idle", "act2At": 0.5, "face": "laugh", "face2": "surprised", "faceAt": 0.6, "yTo": P, "yMove": [0.28, 0.32]}],
     "cam": TATAMI, "sfx": [["swish", 0.15], ["gasp", 0.55], ["fail", 0.66]]},
    {"set": "house", "shoesOff": True, "lines": [{"text": "Sur le tatami, on marche en chaussettes, ma petite !", "voice": "old", "who": "La grand-mère"}],
     "actors": [oba(pos=[9.0, -2.5], ry=-120, act="point", face="neutral"),
                {"id": "yuki", "style": "yuki_slip", "y": P, "pos": [5.0, -1.5], "ry": 70, "act": "facepalm", "face": "surprised"}],
     "cam": {"type": "free", "from": [4.0, 6.0, 8.0], "to": [4.5, 5.8, 6.5], "look": [7.0, 4.2, -2.0]}},
    {"set": "house", "shoesOff": True, "slippersOff": True, "text": "Je laisse mes chaussons devant le tatami, et je m'assieds en chaussettes. Ouf !",
     "actors": [oba(pos=[10.8, -4], ry=-90, act="sitfloor", face="happy"), {"id": "yuki", "style": "yuki_socks", "y": P, "pos": [4.2, -4], "ry": 90, "act": "sitfloor", "face": "happy"},
                hana(pos=[7.5, -0.6], y=P, ry=180, act="sitfloor", face="happy")],
     "cam": TATAMI, "sfx": [["pop", 0.5]]},
    {"set": "house", "shoesOff": True, "slippersOff": True, "text": "Plus tard, je vais aux toilettes… et là, une autre paire de chaussons m'attend !", "overlay": "トイレ",
     "actors": [{"id": "yuki", "style": "yuki_slip", "y": F, "pos": [-8.5, -2.5], "to": [-10, -5.6], "move": [0, 0.45], "ry": 180, "act": "walk", "act2": "think", "act2At": 0.5, "face": "neutral", "face2": "surprised", "faceAt": 0.5}],
     "cam": WC, "sfx": [["tick", 0.2], ["boing", 0.6]]},
    {"set": "house", "shoesOff": True, "slippersOff": True, "tslip": False, "text": "Je reviens au salon… avec les chaussons des toilettes aux pieds !", "overlay": "OUPS !", "overlay_at": 0.55,
     "actors": [{"id": "yuki", "style": "yuki_tslip", "y": F, "pos": [-5, -1], "to": [-1, 0.5], "move": [0, 0.5], "ry": 70, "act": "walk", "act2": "shock", "act2At": 0.55, "face": "happy", "face2": "shock", "faceAt": 0.55},
                hana(pos=[2.8, 2.0], ry=-110, act="point", face="laugh"), mama(pos=[3.2, -2.0], ry=-80, act="clap", face="laugh")],
     "cam": {"type": "free", "from": [0.5, 6.5, 14], "to": [0.5, 6.2, 12.5], "look": [0.5, 3.0, 0]}, "sfx": [["boing", 0.2], ["gasp", 0.55]]},
    {"set": "house", "text": "C'est vrai : au Japon, on enlève ses chaussures dans l'entrée, le genkan. On met des chaussons à l'intérieur, mais jamais sur le tatami.",
     "say": "C'est vrai : au Japon, on enlève ses chaussures dans l'entrée, le guènkane. On met des chaussons à l'intérieur, mais jamais sur le tatami.",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": [mama(pos=[-4.5, 2.5], act="idle", face="happy"), papa(pos=[-1.5, 2.0], act="idle", face="happy"), oba(pos=[6.5, -1.5], act="idle", face="happy")],
     "cam": {"type": "free", "from": [0, 10, 22], "to": [0, 9.5, 19], "look": [0, 2.0, 2]}, "sfx": [["bell_shrine", 0.1]]},
    {"set": "house", "text": "Et dans beaucoup de maisons, les toilettes ont leurs propres chaussons, qui ne quittent jamais la pièce !",
     "overlay": "FAIT RÉEL", "overlay_green": True, "cam": {"type": "free", "from": [-8.0, 5.0, 0.5], "to": [-9.0, 4.2, -2.5], "look": [-10, 1.0, -8.5]}, "actors": [], "sfx": [["ding", 0.5]]},
    {"set": "house", "shoesOff": True, "slippersOff": True, "text": "Le lendemain : baskets dans l'entrée, chaussons dans le couloir, chaussettes sur le tatami. Parfait !",
     "overlay": "RÉUSSI !", "overlay_green": True, "overlay_at": 0.55,
     "actors": [{"id": "yuki", "style": "yuki_socks", "y": P, "pos": [3.5, -1.5], "to": [5.5, -2.5], "move": [0, 0.4], "ry": 100, "act": "walk", "act2": "cheer", "act2At": 0.55, "face": "determined", "face2": "laugh", "faceAt": 0.55},
                oba(pos=[10.8, -4], ry=-90, act="sitfloor", face="happy"), hana(pos=[8.5, 0.5], y=P, ry=-140, act="clap", face="laugh")],
     "cam": TATAMI, "fx": [{"type": "sparkle", "target": "yuki", "at": 0.55}, {"type": "confetti", "at": 0.58}], "sfx": [["sparkle", 0.55], ["cheer", 0.6]]},
    {"set": "street", "text": "Dans cette maison, tout le monde sait quoi mettre aux pieds… et maintenant, moi aussi ! Abonne-toi pour la suite !",
     "overlay": "ABONNE-TOI !", "overlay_at": 0.55, "fx": ["petals"],
     "actors": [{"id": "yuki", "style": "yuki_out", "pos": [0, 6], "to": [0, 14], "move": [0, 0.7], "act": "walk", "act2": "wave", "act2At": 0.7, "face": "laugh"},
                {"crowd": 8, "area": [-10, -4, 10, 4], "act": "wave", "seed": 3}],
     "cam": {"type": "orbit", "target": "yuki", "angle": [15, -10], "dist": [13, 10], "height": [5.2, 5], "lookY": 4.6}, "sfx": [["sparkle", 0.6]]},
]}
for sc in story["scenes"]:
    if sc["set"] == "house": sc.setdefault("fov", 58)
json.dump(story, open("stories/chaussons.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes", sum(len(s.get("text", "")) for s in story["scenes"]), "caractères")
