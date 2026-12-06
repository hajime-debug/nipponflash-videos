import json
# Kyushoku (repas à l'école) : salle de classe (bureaux x in {-7.5,-2.5,2.5,7.5}, z in {-3,1.8,6.6}, chaise z+1.6) ;
# avec "board": "kyushoku" : tableau 給食当番 + table de service (x -10..-4, z -6.6, élèves de service derrière en z~-8.4) ;
# "trays": true : un plateau sur chaque bureau.
# FAITS RÉELS : dans les écoles japonaises, le déjeuner (給食, kyūshoku) est servi en classe par les élèves eux-mêmes, à tour de rôle
# (給食当番, kyūshoku tōban), en blouse blanche et bonnet ; tout le monde mange le même menu en classe avec le professeur,
# on dit « itadakimasu » ensemble avant de manger, et une brique/bouteille de lait accompagne presque chaque repas
# (Kids Web Japan / web-japan.org « Kyushoku » ; Japan Society « School Lunch »).
DX = [-7.5, -2.5, 2.5, 7.5]; DZ = [-3, 1.8, 6.6]
STU = ["student_f", "student_m", "friend_a", "student_m", "student_f", "friend_b", "student_m", "student_f", "student_m", "student_f", "student_m"]
K = {"board": "kyushoku"}

def seated(act="sit+none", face="neutral", yuki_act=None, yuki_face=None, yuki_style="yuki_school", yuki_prop=None, face2=None, faceAt=None, prop=None):
    out, k = [], 0
    for zi, z in enumerate(DZ):
        for xi, x in enumerate(DX):
            if (xi, zi) == (2, 1):
                y = {"id": "yuki", "style": yuki_style, "pos": [x, z + 1.6], "ry": 180, "act": yuki_act or act, "face": yuki_face or face}
                if yuki_prop: y["prop"] = yuki_prop
                out.append(y); continue
            a = {"id": f"s{k}", "style": STU[k % len(STU)], "pos": [x, z + 1.6], "ry": 180, "act": act, "face": face, "phase": k * 0.7}
            if face2: a.update(face2=face2, faceAt=faceAt)
            if prop: a["prop"] = prop
            out.append(a); k += 1
    return out

def servers(act="serve", face="happy", n=3, yuki=None):
    spots = [(-8.8, -8.5, "pot"), (-7.0, -8.5, "ladle"), (-5.2, -8.5, "milk")]
    out = []
    for k, (x, z, p) in enumerate(spots[:n]):
        out.append({"id": f"t{k}", "style": "toban_f" if k % 2 else "toban", "pos": [x, z], "ry": 0, "act": act, "face": face, "prop": p, "phase": k * 0.5})
    if yuki: out.append({"id": "yuki", **yuki})
    return out

prof = lambda **kw: {"id": "prof", "style": "teacher", "pos": kw.pop("pos", [2.5, -8.3]), "ry": kw.pop("ry", 0), "act": kw.pop("act", "idle"), "face": kw.pop("face", "happy"), **kw}
WIDE = {"type": "shot", "name": "wide"}
SERVE_CAM = {"type": "free", "from": [-6.6, 8.4, 0.6], "to": [-6.8, 8.0, -0.4], "look": [-7.0, 4.2, -7.6]}
FRONT = {"type": "free", "from": [-2, 11, -8.5], "to": [2, 10.5, -8], "look": [0, 2.5, 4]}

story = {"name": "kyushoku", "music": "school", "scenes": [
    {"set": "classroom", **K, "text": "Dans cette école au Japon, à midi, tout le monde sait servir le repas… sauf moi !", "overlay": "L'HEURE DU DÉJEUNER",
     "actors": servers() + [
                            {"id": "q1", "style": "student_f", "pos": [-10.7, -5.3], "ry": 100, "act": "idle", "face": "happy", "prop": "tray"},
                            {"id": "yuki", "style": "yuki_school", "pos": [-3.9, -4.0], "ry": -20, "act": "idle", "face": "surprised"}],
     "cam": {"type": "free", "from": [-5.0, 9.0, 5.8], "to": [-5.1, 8.6, 4.4], "look": [-6.0, 4.4, -6.6]}, "sfx": [["bell_shrine", 0.05], ["pop", 0.3]]},
    {"set": "classroom", "text": "Midi pile. Je prends mon porte-monnaie, et je cherche la cantine… Mais où est la cantine ?",
     "actors": [a for a in seated("sit+none", "happy") if a["id"] != "yuki"] + [{"id": "yuki", "style": "yuki_school", "pos": [5.0, 3.0], "ry": 180, "act": "think", "face": "surprised", "prop": "bill"}],
     "cam": {"type": "free", "from": [4.6, 7.2, -5.0], "to": [4.8, 6.9, -3.8], "look": [4.4, 4.4, 3.4]}, "sfx": [["tick", 0.2], ["boing", 0.7]]},
    {"set": "classroom", "lines": [{"text": "Il n'y a pas de cantine ! Ici, on mange dans la classe. Et c'est nous qui servons !", "voice": "high", "who": "Hana"}],
     "actors": [{"id": "hana", "style": "friend_a", "pos": [0.6, 5.0], "ry": 60, "act": "point", "face": "laugh"},
                {"id": "yuki", "style": "yuki_school", "pos": [3.4, 5.0], "ry": -60, "act": "shock", "face": "shock"}],
     "cam": {"type": "free", "from": [2.0, 6.8, 14], "to": [2.0, 6.6, 12.2], "look": [2.0, 4.3, 4.8]}, "sfx": [["gasp", 0.1]]},
    {"set": "classroom", **K, "text": "Le groupe de service enfile une blouse blanche et un bonnet, et rapporte les marmites de la cuisine.",
     "overlay": "BLOUSE BLANCHE", "overlay_green": True, "overlay_at": 0.4,
     "actors": [{"id": f"w{k}", "style": "toban_f" if k % 2 else "toban", "pos": [11 - k * 2.6, -5.2], "to": [5 - k * 2.6, -5.2], "ry": -90, "act": "walk",
                 "face": "happy", "prop": ["pot", "pot", "milk", "tray"][k], "phase": k * 0.4} for k in range(4)],
     "cam": {"type": "free", "from": [1.0, 7.0, 6.0], "to": [1.5, 6.8, 4.5], "look": [4.0, 4.0, -5.2]}, "sfx": [["swish", 0.3], ["ding", 0.7]]},
    {"set": "classroom", **K, "lines": [{"text": "Aujourd'hui, Yuki, c'est ton tour de servir !", "voice": "mid", "who": "La prof"}],
     "actors": [prof(pos=[-1.4, -5.0], ry=40, act="point", face="happy"),
                {"id": "yuki", "style": "yuki_toban", "pos": [1.6, -4.4], "ry": -40, "act": "cheer", "face": "stars"}],
     "cam": {"type": "free", "from": [0.2, 6.4, 5.0], "to": [0.2, 6.3, 4.0], "look": [0.2, 4.6, -4.8]}, "fx": [{"type": "sparkle", "target": "yuki"}], "sfx": [["sparkle", 0.6]]},
    {"set": "classroom", **K, "text": "Essai numéro un : je sers la soupe miso trop vite… et j'en mets partout !",
     "overlay": "ESSAI 1 : RATÉ", "overlay_at": 0.6,
     "actors": [{"id": "yuki", "style": "yuki_toban", "pos": [-7.0, -8.4], "ry": 0, "act": "eat", "speed": 2.5, "face": "determined", "face2": "shock", "faceAt": 0.55, "prop": "ladle"},
                {"id": "q0", "style": "student_m", "pos": [-10.7, -5.3], "ry": 100, "act": "idle", "act2": "shock", "act2At": 0.5, "face": "happy", "face2": "shock", "faceAt": 0.5, "prop": "tray"},
                {"id": "q1", "style": "student_f", "pos": [-3.4, -5.4], "ry": -100, "act": "idle", "face": "neutral", "face2": "surprised", "faceAt": 0.5, "prop": "tray"}],
     "fx": [{"type": "smoke", "at": [-7.0, 4.0, -5.4], "time": 0.45, "n": 16, "size": 1.8, "color": 13144908}],
     "cam": SERVE_CAM, "sfx": [["slurp", 0.2], ["splash", 0.48], ["fail", 0.62]]},
    {"set": "classroom", "trays": True, "text": "Essai numéro deux : je m'assieds, et je commence à manger tout de suite. Toute la classe me regarde !",
     "overlay": "ESSAI 2 : RATÉ", "overlay_at": 0.62,
     "actors": seated("sit+none", "neutral", yuki_act="sit+eat", yuki_face="happy", yuki_prop="chopsticks", face2="shock", faceAt=0.5),
     "cam": {"type": "free", "from": [5.0, 7.8, -5.5], "to": [5.0, 7.6, -4.5], "look": [2.5, 3.8, 3.4]}, "sfx": [["slurp", 0.2], ["gasp", 0.52], ["fail", 0.66]]},
    {"set": "classroom", "trays": True, "lines": [{"text": "Attends ! On attend que tout le monde soit servi. Et on dit ensemble…", "voice": "high", "who": "Hana"}],
     "actors": [{"id": "hana", "style": "friend_a", "pos": [-2.5, 3.4], "ry": 180, "act": "sit+point", "face": "laugh"},
                {"id": "yuki", "style": "yuki_school", "pos": [2.5, 3.4], "ry": 180, "act": "sit+none", "face": "surprised", "prop": "chopsticks"}],
     "cam": {"type": "free", "from": [0, 7.0, -6.5], "to": [0, 6.8, -5.2], "look": [0, 4.2, 3.0]}},
    {"set": "classroom", "trays": True, "lines": [{"text": "Itadakimasu !", "say": "Itadakimassou !", "voice": "excited", "nocheck": True}],
     "overlay": "いただきます", "min": 2.4,
     "actors": seated("sit+bow15", "happy") + [prof(act="bow15")],
     "cam": FRONT, "sfx": [["ding", 0.1]]},
    {"set": "classroom", **K, "text": "C'est vrai : au Japon, ce sont les élèves qui servent le déjeuner, à tour de rôle, en blouse blanche. Ça s'appelle le kyûshoku tôban.",
     "say": "C'est vrai : au Japon, ce sont les élèves qui servent le déjeuner, à tour de rôle, en blouse blanche. Ça s'appelle le kyouchokou tôbane.",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": servers(act="eat") + [{"id": "q0", "style": "student_f", "pos": [-10.7, -5.3], "ry": 100, "act": "idle", "face": "happy", "prop": "tray"},
                                     {"id": "q1", "style": "student_m", "pos": [-3.4, -5.4], "ry": -100, "act": "idle", "face": "happy", "prop": "tray"}],
     "cam": SERVE_CAM, "sfx": [["bell_shrine", 0.1]]},
    {"set": "classroom", "trays": True, "text": "Et toute la classe mange le même menu, avec la prof. Et presque à chaque repas… une brique de lait !",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": seated("sit+eat", "happy", prop="chopsticks", yuki_act="sit+eat", yuki_prop="milk") + [prof(pos=[0, -5.4], ry=0, act="eat", face="happy", prop="chopsticks")],
     "cam": WIDE, "sfx": [["pop", 0.7]]},
    {"set": "classroom", **K, "text": "Le lendemain, je sers doucement, une louche à la fois. Pas une goutte à côté !",
     "overlay": "RÉUSSI !", "overlay_green": True, "overlay_at": 0.55,
     "actors": [{"id": "yuki", "style": "yuki_toban", "pos": [-7.0, -8.4], "ry": 0, "act": "eat", "speed": 0.7, "act2": "cheer", "act2At": 0.58, "face": "determined", "face2": "laugh", "faceAt": 0.55, "prop": "ladle"},
                {"id": "q0", "style": "student_m", "pos": [-10.7, -5.3], "ry": 100, "act": "idle", "act2": "thumbs", "act2At": 0.55, "face": "happy", "prop": "tray"},
                {"id": "q1", "style": "student_f", "pos": [-3.4, -5.4], "ry": -100, "act": "idle", "act2": "clap", "act2At": 0.55, "face": "happy"}],
     "cam": SERVE_CAM, "fx": [{"type": "sparkle", "target": "yuki", "at": 0.55}, {"type": "confetti", "at": 0.58}], "sfx": [["sparkle", 0.55], ["cheer", 0.6]]},
    {"set": "school_yard", "text": "Dans cette école, tout le monde sait servir le repas… et maintenant, moi aussi ! Abonne-toi pour la suite !",
     "overlay": "ABONNE-TOI !", "overlay_at": 0.55, "fx": ["petals"],
     "actors": [{"id": "yuki", "style": "yuki_toban", "pos": [0, 6], "to": [0, 14], "move": [0, 0.7], "act": "walk", "act2": "wave", "act2At": 0.7, "face": "laugh", "prop": "ladle"},
                {"crowd": 8, "area": [-12, -4, 12, 4], "styles": ["student_f", "student_m", "friend_a", "friend_b"], "act": "wave", "seed": 5}],
     "cam": {"type": "orbit", "target": "yuki", "angle": [15, -10], "dist": [13, 10], "height": [5.2, 5], "lookY": 4.6}, "sfx": [["sparkle", 0.6]]},
]}
for sc in story["scenes"]:
    if sc["set"] == "classroom": sc.setdefault("fov", 60); sc.setdefault("board", "kyushoku")
json.dump(story, open("stories/kyushoku.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes", sum(len(s.get("text", "")) for s in story["scenes"]), "caractères")
