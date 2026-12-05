import json, random
# Tabe-aruki (manger en marchant) : rue (distributeur rouge en (8.8,-22) face -x, bacs かん/びん en z -24.5/-26.6), supérette (comptoir x 8.2..10.8 z 5..13).
# FAITS RÉELS : au Japon, manger en marchant (食べ歩き) est souvent considéré comme impoli (salir la rue, tacher les vêtements des autres) ;
# on mange sur place, à côté du magasin ou du distributeur.
# Kamakura (préfecture de Kanagawa) : depuis 2019, une ordonnance municipale « sur les bonnes manières » demande de ne pas manger
# en marchant dans les rues bondées (Komachi-dori), sans amende (Japan Times / Jakarta Post / Kyodo, mai 2019).
Y = lambda **kw: {"id": "yuki", "style": "yuki", **kw}
MAMIE = lambda **kw: {"id": "mamie", "style": "grandma", **kw}
SAL = lambda **kw: {"id": "sal", "style": "salary2", **kw}
CLERK = lambda **kw: {"id": "clerk", "style": "clerk", **kw}

def passants(n=4, seed=1, z=(-30, -8), stare=False):
    rnd = random.Random(seed); out = []
    for k in range(n):
        x = [-6.5, -3.0, -5.0, 3.0][k % 4]; z0 = rnd.uniform(*z); d = rnd.choice([-1, 1])
        p = {"id": f"p{k}", "style": "salary2" if k % 3 == 0 else f"crowd{(k * 5 + seed) % 12}", "pos": [x, z0], "ry": 0 if d > 0 else 180,
             "act": "walk", "face": "neutral", "phase": k * 0.7}
        if stare:
            p.update(act="idle", face="surprised", ry=None)
        else:
            p["to"] = [x, z0 + d * 7]
        out.append(p)
    return out

def stare_at(ps, tx, tz):
    import math
    for p in ps:
        dx, dz = tx - p["pos"][0], tz - p["pos"][1]
        p["ry"] = round(math.degrees(math.atan2(dx, dz)))
    return ps

FRONT = {"type": "free", "from": [0, 7.5, 16], "to": [0, 7, 13], "look": [0, 4.2, 0]}
AT_VM = {"type": "free", "from": [2.0, 6.4, -33], "to": [2.6, 6.0, -31], "look": [7.6, 3.8, -21.5]}
REACT = {"type": "free", "from": [3.0, 5.7, -29], "to": [3.5, 5.5, -27.8], "look": [6.4, 4.3, -21.2]}

story = {"name": "tabearuki", "music": "upbeat", "scenes": [
    {"set": "street", "text": "Dans cette rue au Japon, personne ne mange en marchant… sauf moi !", "overlay": "MANGER EN MARCHANT",
     "actors": [Y(pos=[0, -2], to=[0, 4], move=[0, 0.9], ry=0, act="walk+eat", face="happy", prop="dango")] + passants(4, 1, (-22, -4)),
     "cam": FRONT, "sfx": [["pop", 0.1]]},
    {"set": "konbini", "text": "Je viens d'acheter des dango : des boulettes de riz sucrées sur une brochette. J'ai trop faim !",
     "actors": [CLERK(pos=[12.2, 8], ry=-90, act="bow15", face="happy"), Y(pos=[5.4, 10.5], ry=-25, act="point", act2="cheer", act2At=0.6, face="stars", prop="dango")],
     "cam": {"type": "free", "from": [0.5, 7.4, 20], "to": [1.5, 7.0, 18.5], "look": [8, 4.2, 9.5]}, "sfx": [["ding", 0.1], ["sparkle", 0.6]]},
    {"set": "street", "text": "Essai numéro un : je croque en marchant… et tout le monde me regarde bizarrement.",
     "overlay": "ESSAI 1 : RATÉ", "overlay_at": 0.6,
     "actors": [Y(pos=[0, -6], to=[0, 0], move=[0, 0.7], ry=0, act="walk+eat", act2="idle", act2At=0.7, face="happy", face2="surprised", faceAt=0.6, prop="dango")]
               + stare_at(passants(4, 3, (-14, 2), stare=True), 0, -1),
     "cam": {"type": "free", "from": [4, 9, 14], "to": [3, 8.4, 11], "look": [0, 4, -3]}, "sfx": [["slurp", 0.3], ["gasp", 0.55], ["fail", 0.64]]},
    {"set": "street", "lines": [{"text": "Mademoiselle, on ne mange pas en marchant, voyons !", "voice": "old", "who": "Mamie"}],
     "actors": [MAMIE(pos=[1.6, 2.5], ry=-50, act="point", face="angry"), Y(pos=[-1.6, 2.5], ry=50, act="idle", face="surprised", prop="dango")],
     "cam": {"type": "free", "from": [0.8, 5.8, 13.5], "to": [0.6, 5.4, 11], "look": [0.2, 3.8, 2.5]}, "sfx": [["boing", 0.1]]},
    {"set": "street", "text": "Essai numéro deux : je mange en courant. Comme ça, personne n'aura le temps de me voir !",
     "actors": [Y(pos=[0, -16], to=[0, 2], move=[0, 1], ry=0, act="run", face="determined", prop="dango")] + passants(3, 5, (-24, -6)),
     "cam": {"type": "free", "from": [3, 6.5, 14], "to": [2.5, 6, 12], "look": [0, 3.6, -4]}, "sfx": [["whoosh", 0.2], ["whoosh", 0.6]]},
    {"set": "street", "text": "Boum ! Je percute un monsieur en costume… et la sauce finit sur sa veste !",
     "overlay": "ESSAI 2 : RATÉ", "overlay_at": 0.45,
     "actors": [Y(pos=[-0.4, -1.2], ry=0, act="fall", face="shock", prop="dango"),
                SAL(pos=[0.2, 2.4], ry=180, act="shock", act2="facepalm", act2At=0.5, face="shock", face2="sad", faceAt=0.5)],
     "cam": {"type": "free", "from": [5.5, 12, 9.5], "to": [5.0, 11.4, 8.8], "look": [0, 1.6, -0.2]}, "fx": ["shake"], "sfx": [["crash", 0.1], ["fail", 0.48]]},
    {"set": "street", "text": "C'est vrai : au Japon, manger en marchant est souvent mal vu. On risque de salir la rue… ou les vêtements des autres.",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": [SAL(pos=[1.6, 2.4], ry=-90, act="bow15", face="neutral"), Y(pos=[-1.6, 2.4], ry=90, act="bow30", face="sad", prop="dango")] + passants(3, 7, (-22, -6)),
     "cam": {"type": "free", "from": [0, 7.2, 21], "to": [0, 6.8, 19], "look": [0, 3.8, 2.4]}, "sfx": [["bell_shrine", 0.1]]},
    {"set": "street", "text": "À Kamakura, près de Tokyo, la ville demande même aux visiteurs de ne pas manger en marchant dans les rues bondées.",
     "overlay": "FAIT RÉEL : KAMAKURA", "overlay_green": True,
     "actors": [Y(pos=[0, 4], ry=0, act="shock", face="shock", prop="dango")] + passants(6, 9, (-26, 0)),
     "cam": {"type": "free", "from": [0, 14, 24], "to": [0, 12, 19], "look": [0, 3, -12]}, "sfx": [["ding", 0.4]]},
    {"set": "street", "text": "Alors, que font les Japonais ? Ils s'arrêtent, et mangent sur place, à côté du magasin ou du distributeur.",
     "actors": [SAL(pos=[6.4, -19.4], ry=-30, act="eat", face="happy", prop="onigiri"), MAMIE(pos=[6.2, -25.8], ry=-40, act="eat", face="happy", prop="can"),
                Y(pos=[1.8, -22.4], ry=60, act="think", face="surprised", prop="dango")],
     "cam": {"type": "free", "from": [-5.0, 8.6, -9.5], "to": [-4.2, 8.2, -11.0], "look": [5.0, 3.4, -22.4]}, "sfx": [["ding", 0.5]]},
    {"set": "street", "text": "Je m'arrête près du distributeur, et je savoure mes dango, tranquillement. Délicieux !",
     "overlay": "RÉUSSI !", "overlay_green": True, "overlay_at": 0.5,
     "actors": [Y(pos=[6.2, -21.2], ry=230, act="eat", act2="cheer", act2At=0.55, face="happy", face2="laugh", faceAt=0.55, prop="dango")],
     "cam": REACT, "fx": [{"type": "sparkle", "target": "yuki", "at": 0.5}, {"type": "confetti", "at": 0.55}], "sfx": [["sparkle", 0.5], ["cheer", 0.58]]},
    {"set": "street", "text": "Et la brochette vide ? Pas de poubelle dans la rue : je la garde dans mon sac, jusqu'à la maison.",
     "actors": [Y(pos=[5.6, -23.0], ry=200, act="thumbs", face="proud", prop="bag")],
     "cam": AT_VM, "sfx": [["pop", 0.5]]},
    {"set": "street", "text": "Dans cette rue, plus personne ne mange en marchant… même pas moi ! Abonne-toi pour la suite !",
     "overlay": "ABONNE-TOI !", "overlay_at": 0.55,
     "actors": [Y(pos=[0, -4], to=[0, 8], move=[0, 0.6], ry=0, act="walk", act2="wave", act2At=0.65, face="laugh")] + passants(4, 8, (-20, -2)),
     "cam": {"type": "orbit", "target": "yuki", "angle": [-10, 8], "dist": [13, 11], "height": [5, 4.8], "lookY": 4.5}, "fx": [{"type": "confetti", "at": 0.55}], "sfx": [["sparkle", 0.6]]},
]}
for sc in story["scenes"]:
    sc.setdefault("fov", 60)
    for a in sc["actors"]:
        if a.get("ry") is None: a.pop("ry", None)
        if a.get("prop") is None: a.pop("prop", None)
json.dump(story, open("stories/tabearuki.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes", sum(len(s.get("text", "")) for s in story["scenes"]), "caractères")
