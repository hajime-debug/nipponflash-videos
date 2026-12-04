import json, random
# Distributeurs : rue (distributeur rouge en (8.8,-22) face -x, un autre en (-8.8,-44) face +x).
# Version voix ElevenLabs (vidIQ) : narration seule, une seule voix, texte total < 1000 caractères.
# FAITS RÉELS : ~2,6 millions de distributeurs au Japon fin 2024 (JVMA), ~1 pour 50 habitants ;
# étiquette rouge « あたたかい » = boisson chaude, bleue « つめたい » = froide ; soupe de maïs (corn potage) en canette ;
# beaucoup de machines vendent chaud et froid en même temps en hiver.
Y = lambda **kw: {"id": "yuki", "style": "yuki", **kw}
VM = [8.8, -22]
def passants(n=4, seed=1, z=(-30, -8)):
    rnd = random.Random(seed); out = []
    for k in range(n):
        x = [-6.5, -3.0, -5.0, -1.5][k % 4]; z0 = rnd.uniform(*z); d = rnd.choice([-1, 1])
        out.append({"id": f"p{k}", "style": "salary2" if k % 3 == 0 else f"crowd{(k * 5 + seed) % 12}", "pos": [x, z0], "to": [x, z0 + d * 7],
                    "ry": 0 if d > 0 else 180, "act": "walk", "face": "neutral", "phase": k * 0.7, "prop": "can" if k % 2 else None})
    return out
AT_VM = {"type": "free", "from": [2.0, 6.4, -33], "to": [2.6, 6.0, -31], "look": [7.6, 3.8, -21.5]}
REACT = {"type": "free", "from": [3.0, 5.7, -29], "to": [3.5, 5.5, -27.8], "look": [6.4, 4.3, -21.2]}
CLOSE_VM = {"type": "free", "from": [3.2, 6.0, -31], "to": [3.6, 5.8, -29.8], "look": [7.4, 4.0, -21.8]}

story = {"name": "distributeurs", "music": "upbeat", "scenes": [
    {"set": "street", "text": "Dans cette rue au Japon, tout le monde sait se servir des distributeurs… sauf moi !", "overlay": "LES DISTRIBUTEURS",
     "actors": [Y(pos=[5.4, -23.5], ry=200, act="think", face="surprised")] + passants(4, 1, (-20, -6)),
     "cam": AT_VM, "sfx": [["pop", 0.1]]},
    {"set": "street", "text": "Il y en a partout : au coin des rues, devant les maisons, et même au milieu de nulle part.",
     "actors": [Y(pos=[0, 2], ry=0, act="walk", to=[0, 8], face="happy")] + passants(5, 3, (-20, 0)),
     "cam": {"type": "free", "from": [0, 14, 30], "to": [0, 11, 22], "look": [0, 3, -30]}, "sfx": [["whoosh", 0.2]]},
    {"set": "street", "text": "Au Japon, il y a environ deux millions six cent mille distributeurs. À peu près un pour cinquante habitants !",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": [Y(pos=[5.6, -23.0], ry=200, act="shock", face="shock")],
     "cam": {"type": "free", "from": [-3, 9.5, -37], "to": [-2, 9, -34.5], "look": [8, 3.6, -21.5]}, "sfx": [["bell_shrine", 0.1], ["ding", 0.5]]},
    {"set": "street", "text": "J'ai soif. J'appuie au hasard sur une canette…",
     "actors": [Y(pos=[6.4, -21.6], ry=90, act="point", face="happy")], "cam": CLOSE_VM, "sfx": [["tick", 0.4], ["pop", 0.7]]},
    {"set": "street", "text": "Essai numéro un : elle est brûlante ! C'était du café chaud !",
     "overlay": "ESSAI 1 : RATÉ", "overlay_at": 0.45,
     "actors": [Y(pos=[6.2, -21.2], ry=210, act="shock", act2="cry", act2At=0.4, face="happy", face2="cry", faceAt=0.4, prop="can")],
     "cam": REACT,
     "fx": ["shake", {"type": "steam", "at": [5.9, 4.6, -21.8], "n": 8}], "sfx": [["crash", 0.4], ["fail", 0.48]]},
    {"set": "street", "text": "Essai numéro deux : une autre canette… encore plus chaude ! Une soupe de maïs !",
     "overlay": "ESSAI 2 : RATÉ", "overlay_at": 0.55,
     "actors": [Y(pos=[6.2, -21.2], ry=210, act="think", act2="jump", act2At=0.5, face="determined", face2="shock", faceAt=0.5, prop="can")],
     "cam": {**REACT, "from": [3.6, 6.4, -31], "to": [4.0, 6.1, -29.8]},
     "fx": ["shake", {"type": "steam", "at": [5.9, 4.6, -21.8], "n": 10}], "sfx": [["boing", 0.5], ["fail", 0.58]]},
    {"set": "street", "text": "Le secret ? Sous chaque boisson, il y a une étiquette. Rouge : c'est chaud. Bleu : c'est froid !",
     "overlay": "ROUGE = CHAUD · BLEU = FROID", "overlay_green": True,
     "actors": [Y(pos=[6.0, -23.0], ry=200, act="think", face="surprised")], "cam": AT_VM, "sfx": [["ding", 0.3], ["ding", 0.65]]},
    {"set": "street", "text": "Je choisis une étiquette bleue… Enfin, une boisson bien fraîche !",
     "overlay": "RÉUSSI !", "overlay_green": True, "overlay_at": 0.5,
     "actors": [Y(pos=[6.2, -21.2], ry=210, act="point", act2="cheer", act2At=0.45, face="happy", face2="laugh", faceAt=0.45, prop="can")],
     "cam": {**REACT, "from": [2.4, 6.0, -29.5], "to": [3.0, 5.6, -28]},
     "fx": [{"type": "sparkle", "target": "yuki", "at": 0.5}, {"type": "confetti", "at": 0.5}], "sfx": [["sparkle", 0.5], ["cheer", 0.55]]},
    {"set": "street", "text": "Et en hiver, une même machine vend souvent du chaud et du froid. Pratique !",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": [Y(pos=[5.4, -23.4], ry=200, act="thumbs", face="laugh", prop="can")] + passants(3, 6, (-20, -6)),
     "cam": AT_VM, "sfx": [["ding", 0.3]]},
    {"set": "street", "text": "Dans cette rue, tout le monde sait choisir sa boisson… même moi ! Abonne-toi pour la suite !",
     "overlay": "ABONNE-TOI !", "overlay_at": 0.55,
     "actors": [Y(pos=[0, -4], to=[0, 8], move=[0, 0.6], ry=0, act="walk", act2="wave", act2At=0.65, face="laugh", prop="can")] + passants(4, 8, (-20, -2)),
     "cam": {"type": "orbit", "target": "yuki", "angle": [-10, 8], "dist": [13, 11], "height": [5, 4.8], "lookY": 4.5}, "fx": [{"type": "confetti", "at": 0.55}], "sfx": [["sparkle", 0.6]]},
]}
for sc in story["scenes"]:
    sc.setdefault("fov", 60)
json.dump(story, open("stories/distributeurs.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes", sum(len(s.get("text", "")) for s in story["scenes"]), "caractères")
