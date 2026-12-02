import json, random
# Rue (shotengai) : chaussée x -10..10 ; personnages autour de z 0..10 ; caméra « wide » depuis z=32
Y = lambda **kw: {"id": "yuki", "style": "yuki", **kw}
SAL = lambda **kw: {"id": "sal", "style": "salary", **kw}
MAMIE = lambda **kw: {"id": "mamie", "style": "grandma", **kw}

def paires(seed=1, n=3):
    """Couples de passants qui se saluent en s'inclinant face à face."""
    rnd = random.Random(seed); out = []
    spots = [(-6, -2), (5, -6), (-4, -12), (6, 1), (-6.5, 4)]
    for k in range(n):
        x, z = spots[(k + seed) % len(spots)]
        a, b = f"crowd{(k * 4 + seed) % 12}", "salary2" if k % 2 == 0 else f"crowd{(k * 7 + 3) % 12}"
        out += [{"id": f"pa{k}", "style": a, "pos": [x - 1.4, z], "ry": 90, "act": "bow", "face": "happy", "phase": rnd.uniform(0, 1)},
                {"id": f"pb{k}", "style": b, "pos": [x + 1.4, z], "ry": -90, "act": "bow", "face": "happy", "phase": rnd.uniform(0, 1)}]
    return out

story = {"name": "salut", "music": "school", "scenes": [
    {"set": "street", "text": "Dans cette rue au Japon, tout le monde se salue en s'inclinant… sauf moi !", "overlay": "LE SALUT JAPONAIS",
     "actors": [Y(pos=[0, 7], ry=0, act="wave", face="laugh")] + paires(1, 3),
     "cam": {"type": "free", "from": [1, 7, 21], "to": [0.5, 6.4, 17], "look": [0, 4, 0]}, "sfx": [["pop", 0.1]]},
    {"set": "street", "text": "Ici, pas de bise, et on se serre rarement la main. Pour dire bonjour, merci ou pardon… on s'incline !",
     "actors": [Y(pos=[0, 7], ry=0, act="think", face="surprised")] + paires(2, 4),
     "cam": {"type": "free", "from": [0, 13, 27], "to": [0, 11, 22], "look": [0, 3, -8]}, "sfx": [["whoosh", 0.2]]},
    {"set": "street", "text": "Ça s'appelle l'ojigi. Et l'angle compte : quinze degrés pour saluer, trente par respect, quarante-cinq pour un grand merci ou des excuses !",
     "say": "Ça s'appelle l'ojiguii. Et l'angle compte : quinze degrés pour saluer, trente par respect, quarante-cinq pour un grand merci ou des excuses !",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": [{"id": "b1", "style": "salary2", "pos": [-1, -1], "ry": 90, "act": "bow15", "face": "happy"},
                {"id": "b2", "style": "crowd4", "pos": [-1, 3.5], "ry": 90, "act": "bow30", "face": "happy"},
                {"id": "b3", "style": "salary", "pos": [-1, 8], "ry": 90, "act": "bow45", "face": "sad"}],
     "cam": {"type": "free", "from": [8.5, 6.5, 19], "to": [8, 6, 17], "look": [-2.6, 2.6, 4]}, "sfx": [["bell_shrine", 0.1], ["ding", 0.4], ["ding", 0.7]]},
    {"set": "street", "text": "Un monsieur en costume me salue. À moi de jouer !",
     "actors": [SAL(pos=[2.2, 4], ry=-90, act="bow", face="happy"), Y(pos=[-1.4, 4], ry=90, act="idle", face="determined")],
     "cam": {"type": "free", "from": [0.5, 6, 20], "to": [0.4, 5.6, 17.5], "look": [0.4, 3.6, 4]}, "sfx": [["pop", 0.2]]},
    {"set": "street", "text": "Essai numéro un : on s'incline en même temps… et bam ! Nos têtes se cognent !",
     "overlay": "ESSAI 1 : RATÉ", "overlay_at": 0.62,
     "actors": [SAL(pos=[1.4, 4], ry=-90, act="bowhold", act2="shock", act2At=0.55, face="happy", face2="shock", faceAt=0.55),
                Y(pos=[-1.0, 4], ry=90, act="bowhold", act2="cry", act2At=0.55, face="determined", face2="cry", faceAt=0.55)],
     "cam": {"type": "free", "from": [0.4, 5.6, 18], "to": [0.3, 5.2, 16], "look": [0.2, 3.4, 4]},
     "fx": ["shake", {"type": "sparkle", "target": "sal", "at": 0.55}], "sfx": [["tick", 0.2], ["punch", 0.55], ["fail", 0.64]]},
    {"set": "street", "lines": [{"text": "Aïe ! Ce n'est rien, mademoiselle. On recommence ?", "voice": "deep", "who": "Le monsieur"}],
     "actors": [SAL(pos=[2.2, 4], ry=-90, act="facepalm", face="laugh"), Y(pos=[-1.6, 4], ry=90, act="idle", face="sad")],
     "cam": {"type": "free", "from": [1.5, 5.8, 18.5], "to": [1.2, 5.4, 16], "look": [0.6, 3.8, 4]}, "sfx": [["boing", 0.1]]},
    {"set": "street", "text": "Essai numéro deux : cette fois, je m'incline très, très bas… trop bas ! Je perds l'équilibre !",
     "overlay": "ESSAI 2 : RATÉ", "overlay_at": 0.66,
     "actors": [Y(pos=[1.0, 4], ry=90, act="bowhold", act2="fall", act2At=0.6, face="determined", face2="shock", faceAt=0.6),
                SAL(pos=[4.4, 4], ry=-90, act="idle", act2="shock", act2At=0.62, face="happy", face2="shock", faceAt=0.62)],
     "cam": {"type": "free", "from": [-0.6, 7, 25], "to": [-0.8, 6.4, 23], "look": [-0.9, 2.4, 3.5]}, "fx": ["shake"], "sfx": [["whoosh", 0.55], ["crash", 0.62], ["fail", 0.7]]},
    {"set": "street", "lines": [{"text": "Doucement, ma petite ! Le dos bien droit, et on baisse les yeux.", "voice": "old", "who": "La mamie"}],
     "actors": [MAMIE(pos=[-4.4, 5], ry=60, act="bow", face="happy"), Y(pos=[-1.0, 5.5], ry=-100, act="think", face="surprised")],
     "cam": {"type": "free", "from": [-2.2, 6, 20], "to": [-2.6, 5.6, 17.5], "look": [-2.6, 3.6, 5]}, "sfx": [["ding", 0.2]]},
    {"set": "street", "text": "Je recommence : le dos droit, doucement… Parfait ! Le monsieur me rend mon salut.",
     "overlay": "RÉUSSI !", "overlay_green": True, "overlay_at": 0.55,
     "actors": [Y(pos=[-1.4, 4], ry=90, act="bow", face="happy"), SAL(pos=[2.2, 4], ry=-90, act="bow", face="laugh", phase=0.9)],
     "cam": {"type": "free", "from": [0.4, 6, 20], "to": [0.4, 5.6, 17.5], "look": [0.4, 3.4, 4]},
     "fx": [{"type": "sparkle", "target": "yuki", "at": 0.55}, {"type": "confetti", "at": 0.55}], "sfx": [["sparkle", 0.55], ["cheer", 0.6]]},
    {"set": "street", "text": "Au Japon, le salut est tellement naturel que beaucoup de gens s'inclinent même… au téléphone, alors que personne ne les voit !",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": [{"id": "tel", "style": "salary2", "pos": [1, 4], "ry": -20, "act": "bow", "face": "happy", "prop": "phone"},
                Y(pos=[-2.6, 5], ry=40, act="shock", face="surprised")],
     "cam": {"type": "orbit", "target": "tel", "angle": [-15, 10], "dist": [13, 11.5], "height": [4.6, 4.6], "lookY": 4.0, "lookX": -1.0}, "sfx": [["ding", 0.3]]},
    {"set": "street", "text": "Le seul problème ? Quand tout le monde se salue… personne n'ose se relever en premier !",
     "actors": [Y(pos=[-1.4, 4], ry=90, act="bow", face="laugh", speed=1.6), SAL(pos=[2.2, 4], ry=-90, act="bow", face="laugh", phase=0.4, speed=1.6),
                MAMIE(pos=[-4.6, 3], ry=90, act="bow", face="happy", phase=0.8, speed=1.6)] + paires(3, 2),
     "cam": {"type": "free", "from": [-0.5, 7.5, 23], "to": [-0.5, 6.6, 19.5], "look": [-0.5, 3.4, 2]}, "sfx": [["boing", 0.3], ["boing", 0.6]]},
    {"set": "street", "text": "Dans cette rue, tout le monde s'incline… même moi ! Abonne-toi pour la suite de mon voyage !",
     "overlay": "ABONNE-TOI !", "overlay_at": 0.55,
     "actors": [Y(pos=[0, -4], to=[0, 8], move=[0, 0.6], ry=0, act="walk", act2="bow", act2At=0.65, face="laugh")] + paires(4, 3),
     "cam": {"type": "orbit", "target": "yuki", "angle": [-10, 8], "dist": [13, 11], "height": [5, 4.8], "lookY": 4.5}, "fx": [{"type": "confetti", "at": 0.55}], "sfx": [["sparkle", 0.6]]},
]}
for sc in story["scenes"]:
    sc.setdefault("fov", 60)
json.dump(story, open("stories/salut.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes")
