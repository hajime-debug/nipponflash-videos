import json, random
# Rue de Noël : rue x in [-6,6] le long de z ; stand poulet (-8.2, 12) ; bonhommes de neige (8.6,6) (-8.8,-22) ; grand sapin z=-62
Y = lambda **kw: {"id": "yuki", "style": "yuki_coat", "hat": "santa", **kw}
SANTA = lambda **kw: {"id": "santa", "style": "santa", **kw}
A = lambda **kw: {"id": "ami_a", "style": "friend_a", **kw}
B = lambda **kw: {"id": "ami_b", "style": "friend_b", **kw}

def xm_crowd(n=8, seed=2, area=(-6, -16, 6, 4), act="walk", to=None, prop="bucket", face="happy", yuki_at=None, **kw):
    rnd = random.Random(seed); out = []
    for k in range(n):
        x, z = rnd.uniform(area[0], area[2]), rnd.uniform(area[1], area[3])
        if yuki_at and abs(x - yuki_at[0]) < 1.8 and abs(z - yuki_at[1]) < 1.8: x += 3.5
        d = {"id": f"xc{k}", "style": f"crowd{(k * 5 + seed) % 12}", "pos": [x, z], "ry": rnd.uniform(-30, 30), "act": act, "face": face, "phase": k * 0.6, **kw}
        if prop: d["prop"] = prop
        if to: d["to"] = [x + to[0], z + to[1]]
        out.append(d)
    return out

story = {"name": "noel", "music": "school", "scenes": [
    {"set": "xmas_street", "time": "night", "text": "Au Japon, le soir de Noël, tout le monde mange du poulet frit… sauf moi !", "overlay": "NOËL AU JAPON",
     "actors": [Y(pos=[0, 5], to=[0, 11], act="walk", face="happy")] + xm_crowd(8, 3, (-6, -14, 6, 2), to=(0, 6)),
     "cam": {"type": "orbit", "target": "yuki", "angle": [-15, 10], "dist": [14, 11], "height": [5.5, 5.2], "lookY": 4.8}, "fx": ["snow"], "sfx": [["sparkle", 0.1]]},
    {"set": "xmas_street", "time": "night", "text": "À Tokyo, Noël n'est pas un jour férié. Et ce n'est pas une fête de famille : c'est une soirée d'amoureux !",
     "overlay": "SOIRÉE D'AMOUREUX",
     "actors": [A(pos=[-2.5, 6], to=[-2.5, 12], act="walk", face="love"), B(pos=[-0.9, 6], to=[-0.9, 12], act="walk", face="love", prop="gift"),
                Y(pos=[3.5, 7], ry=-60, act="think", face="surprised")],
     "cam": {"type": "free", "from": [-6, 6, 22], "to": [-3, 6.2, 19.5], "look": [0, 4.2, 8]}, "fx": ["snow", {"type": "hearts", "target": "ami_b"}], "sfx": [["ding", 0.4]]},
    {"set": "xmas_street", "time": "night", "text": "Des millions de lumières, des sapins partout… c'est magique !", "min": 3.0,
     "actors": [Y(pos=[0, 3], ry=0, act="spin", face="stars")] + xm_crowd(5, 6, (-5, -12, 5, -2), act="walk", to=(0, 5)),
     "cam": {"type": "orbit", "target": "yuki", "angle": [8, -6], "dist": [10, 8], "height": [3.6, 4.6], "lookY": 5.6}, "fx": ["snow", {"type": "sparkle", "target": "yuki"}], "sfx": [["sparkle", 0.2]]},
    {"set": "xmas_street", "time": "night", "text": "Et pour le repas de Noël ? Du poulet frit, dans un grand seau rouge !",
     "actors": [SANTA(pos=[-2.4, 16], ry=40, act="wave", face="laugh", prop="bucket"), Y(pos=[0.9, 16.8], ry=-50, act="shock", face="shock")],
     "cam": {"type": "free", "from": [6.5, 7.5, 33], "to": [4.5, 7.2, 30], "look": [-0.8, 4, 16]}, "fx": ["snow"], "sfx": [["gasp", 0.3], ["ding", 0.55]]},
    {"set": "xmas_street", "time": "night", "text": "Tout a commencé en 1974 avec une publicité : « À Noël, mangez du poulet frit ». Depuis, les Japonais réservent leur seau des semaines à l'avance !",
     "say": "Tout a commencé en mille neuf cent soixante-quatorze avec une publicité : « À Noël, mangez du poulet frit ». Depuis, les Japonais réservent leur seau des semaines à l'avance !",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": xm_crowd(9, 8, (-3.2, 14, -2.2, 30), act="idle", prop="bucket", ry=0)[:0] + [
        {"id": f"q{k}", "style": f"crowd{(k * 3) % 12}", "pos": [-4.6 + (k % 2) * 0.5, 15.5 + k * 2.6], "ry": 180 + (k % 3) * 6, "act": "idle", "face": "happy", "phase": k * 0.5, "prop": "bucket" if k % 2 else None} for k in range(7)],
     "cam": {"type": "free", "from": [5, 8.5, 42], "to": [3.5, 8, 38], "look": [-4, 3.2, 21]}, "fx": ["snow"], "sfx": [["bell_shrine", 0.15]]},
    {"set": "xmas_street", "time": "night", "lines": [{"text": "Moi aussi, je veux mon seau de poulet !", "voice": "excited"}],
     "actors": [Y(pos=[0, 8], ry=0, act="cheer", face="stars")], "fx": ["snow", {"type": "sparkle", "target": "yuki"}],
     "cam": {"type": "orbit", "target": "yuki", "angle": [10, -5], "dist": [9, 7.5], "height": [4.4, 4.6], "lookY": 4.8}, "min": 2.0, "sfx": [["rise", 0.1]]},
    {"set": "xmas_street", "time": "night", "text": "Essai numéro un : je fais la queue. Trois heures d'attente… et le dernier seau vient de partir !",
     "overlay": "ESSAI 1 : RATÉ", "overlay_at": 0.62,
     "actors": [Y(pos=[-4.4, 23], ry=180, act="idle", act2="cry", act2At=0.58, face="happy", face2="cry", faceAt=0.58),
                SANTA(pos=[-4.4, 14.6], ry=0, act="point", face="sad", prop="bucket")] +
               [{"id": f"w{k}", "style": f"crowd{(k * 4 + 1) % 12}", "pos": [-4.4 + (k % 2) * 0.7, 16.5 + k * 2.1], "ry": 180, "act": "idle", "face": "neutral", "phase": k * 0.4} for k in range(3)],
     "cam": {"type": "free", "from": [8, 10, 40], "to": [6, 9, 36], "look": [-4.4, 3.3, 19]}, "fx": ["snow"], "sfx": [["tick", 0.2], ["tick", 0.4], ["fail", 0.62]]},
    {"set": "xmas_street", "time": "night", "text": "Essai numéro deux : je prends un gâteau aux fraises. Mais je glisse sur la glace… et je m'étale dans la neige !",
     "overlay": "ESSAI 2 : RATÉ", "overlay_at": 0.64,
     "actors": [Y(pos=[1.5, 2], to=[1.5, 6], move=[0, 0.5], ry=0, act="walk", act2="fall", act2At=0.5, face="happy", face2="shock", faceAt=0.5, prop="cake")],
     "cam": {"type": "free", "from": [-4.5, 6, 17], "to": [-3.5, 5.8, 15], "look": [1.5, 2.8, 5]}, "fx": ["snow"], "sfx": [["tick", 0.15], ["gasp", 0.48], ["crash", 0.52], ["fail", 0.68]]},
    {"set": "xmas_street", "time": "night", "lines": [{"text": "Ho ho ho ! Ne pleure pas : j'ai gardé un seau rien que pour toi !", "voice": "old", "who": "Le Père Noël"}],
     "actors": [SANTA(pos=[1.4, 5], ry=-40, act="cheer", face="laugh", prop="bucket"), Y(pos=[-1.8, 5.6], ry=50, act="shock", act2="jump", act2At=0.6, face="shock", face2="stars", faceAt=0.6)],
     "cam": {"type": "orbit", "target": "santa", "angle": [-20, -8], "dist": [10, 8.5], "height": [4.8, 4.8], "lookY": 4.4, "lookX": -1}, "fx": ["snow", {"type": "sparkle", "target": "yuki", "at": 0.6}], "sfx": [["ding", 0.1], ["cheer", 0.6]]},
    {"set": "xmas_street", "time": "night", "text": "Et le gâteau de Noël japonais, c'est un gâteau à la crème et aux fraises : rouge et blanc, les couleurs porte-bonheur !",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": [Y(pos=[0, 6], ry=0, act="eat", face="love", prop="cake")] ,
     "cam": {"type": "orbit", "target": "yuki", "angle": [15, 0], "dist": [9, 7.4], "height": [4.6, 4.8], "lookY": 4.4}, "fx": ["snow", {"type": "hearts", "target": "yuki"}], "sfx": [["ding", 0.7]]},
    {"set": "xmas_street", "time": "night", "text": "Alors on s'installe devant le grand sapin, et on mange tous ensemble sous la neige.",
     "actors": [Y(pos=[0, -50], ry=0, act="eat", face="happy", prop="bucket"), SANTA(pos=[2.8, -51], ry=-20, act="cheer", face="laugh"),
                A(pos=[-2.8, -51], ry=20, act="eat", face="happy", prop="bucket"), B(pos=[-5.2, -49], ry=30, act="wave", face="love")],
     "cam": {"type": "free", "from": [0, 7, -34], "to": [0, 7.5, -37], "look": [0, 5, -58]}, "fx": ["snow"], "sfx": [["sparkle", 0.3]], "min": 3.4},
    {"set": "xmas_street", "time": "night", "text": "Au Japon, à Noël, c'est poulet frit et gâteau aux fraises. Abonne-toi pour la suite de mon voyage !",
     "overlay": "ABONNE-TOI !", "overlay_at": 0.55,
     "actors": [Y(pos=[0, -2], to=[0, 8], move=[0, 0.65], act="walk", act2="wave", act2At=0.7, face="laugh")] + xm_crowd(6, 11, (-5, -14, 5, -4), act="walk", to=(0, 8)),
     "cam": {"type": "orbit", "target": "yuki", "angle": [-12, 12], "dist": [13, 10], "height": [5.2, 5], "lookY": 4.6}, "fx": ["snow", {"type": "confetti", "at": 0.5}], "sfx": [["cheer", 0.55], ["sparkle", 0.6]]},
]}
for sc in story["scenes"]:
    c = sc.get("cam", {})
    if c.get("type") == "orbit":
        c["dist"] = [round(d * 1.32, 1) for d in c["dist"]]; c["height"] = [round(h * 1.1, 1) for h in c["height"]]
json.dump(story, open("stories/noel.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes")
