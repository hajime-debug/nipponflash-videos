import json
# Karaoke room: écran mur gauche x=-10.35 (z=-1, y=6) ; canapé fond z=-7 (assis z=-6.6, y=0.1) ; canapé droit x=9 ; table (2,-2.5)
Y = lambda **kw: {"id": "yuki", "style": "yuki", **kw}
MIKA = lambda **kw: {"id": "mika", "style": "friend_b", **kw}
KEN = lambda **kw: {"id": "ken", "style": "friend_a", **kw}
SHO = lambda **kw: {"id": "sho", "style": "crowd2", **kw}
SOFA = dict(y=0.1, ry=0)
WIDE = {"type": "shot", "name": "wide"}

story = {"name": "karaoke", "music": "disco", "scenes": [
    {"set": "karaoke_room", "lyric": "♪ Hikari no naka e ♪", "text": "Dans ce karaoké au Japon, tout le monde chante comme une star… sauf moi !",
     "overlay": "KARAOKÉ !", "fx": [{"type": "notes", "target": "mika"}],
     "actors": [MIKA(pos=[-3, 1.5], ry=30, act="sing", face="laugh", prop="mic"), KEN(pos=[3.8, 2], ry=-30, act="dance", face="laugh"),
                SHO(pos=[5, -6.6], act="sit+clap", face="happy", **SOFA), Y(pos=[-1.5, -6.6], act="sit+none", face="neutral", **SOFA)],
     "cam": WIDE, "sfx": [["cheer", 0.05]]},
    {"set": "karaoke_room", "lyric": "♪ ♪ ♪", "text": "Ici, on ne chante pas devant des inconnus : on loue une petite salle, rien que pour ses amis.",
     "overlay": "KARAOKÉ BOX", "overlay_green": True,
     "actors": [MIKA(pos=[-4, -6.6], act="sit+wave", face="happy", **SOFA), KEN(pos=[1, -6.6], act="sit+clap", face="laugh", **SOFA), SHO(pos=[8.8, -1], y=0.1, ry=-90, act="sit+eat", face="happy"),
                Y(pos=[-1.5, -6.6], act="sit+wave", face="happy", **SOFA)],
     "cam": {"type": "free", "from": [-6, 9, 9], "to": [-4, 8.5, 7.5], "look": [2, 2.5, -4]}, "sfx": [["ding", 0.15]]},
    {"set": "karaoke_room", "lyric": "♪ Kimi to issho ni ♪", "text": "Mika chante comme une vraie idole de J-pop.", "min": 3.0,
     "actors": [MIKA(pos=[-2, 1], ry=15, act="sing", face="laugh", prop="mic")], "fx": [{"type": "notes", "target": "mika"}, {"type": "sparkle", "target": "mika"}],
     "cam": {"type": "orbit", "target": "mika", "angle": [-10, 12], "dist": [9, 7.5], "height": [4.6, 4.8], "lookY": 4.6}, "sfx": [["sparkle", 0.3]]},
    {"set": "karaoke_room", "lyric": "♪ Odoru yo ♪", "text": "Et Ken connaît toute la chorégraphie par cœur.", "min": 3.2,
     "actors": [KEN(pos=[1, 1], ry=-10, act="dance", speed=1.3, face="laugh"), MIKA(pos=[-3, 1], ry=20, act="dance", speed=1.3, face="laugh", phase=0.5, prop="mic")],
     "cam": {"type": "orbit", "target": "ken", "angle": [15, -15], "dist": [11, 9.5], "height": [4.4, 4.6], "lookY": 4.2, "lookX": -1}, "sfx": [["drum", 0.2], ["drum", 0.6]]},
    {"set": "karaoke_room", "lyric": "♪ ♪ ♪", "lines": [{"text": "À toi, Yuki ! Tu chantes quoi ?", "voice": "high", "who": "Mika"}], "nobeams": True,
     "actors": [MIKA(pos=[-2.5, -3.4], ry=160, act="point", face="laugh", prop="mic"), Y(pos=[-1.5, -6.6], act="sit+none", face="surprised", **SOFA)],
     "cam": {"type": "free", "from": [4.2, 6.6, 1.2], "to": [3.4, 6.3, 0.2], "look": [-2, 3.8, -5]}, "min": 2.0},
    {"set": "karaoke_room", "lyric": "♪ ♪ ♪", "lines": [{"text": "Moi ?! Euh… je ne connais aucune chanson japonaise !", "voice": "excited"}], "nobeams": True,
     "actors": [Y(pos=[-1.5, -6.6], act="sit+shock", face="shock", **SOFA), MIKA(pos=[-4.6, -6.6], act="sit+none", face="happy", **SOFA), KEN(pos=[1.6, -6.6], act="sit+none", face="happy", **SOFA)],
     "cam": {"type": "orbit", "target": "yuki", "angle": [-4, 6], "dist": [9, 7.2], "height": [4.6, 4.5], "lookY": 3.8}, "fx": ["shake"], "sfx": [["gasp", 0.05]]},
    {"set": "karaoke_room", "lyric": "♪ La la la… ♪", "text": "Essai numéro un : je chante tout bas. Personne ne m'entend.",
     "overlay": "ESSAI 1 : RATÉ", "overlay_at": 0.62,
     "actors": [Y(pos=[-1, 1.5], ry=10, act="sing", speed=0.5, face="sad", prop="mic"), MIKA(pos=[-4.6, -6.6], act="sit+think", face="neutral", **SOFA), KEN(pos=[1.6, -6.6], act="sit+think", face="neutral", **SOFA)],
     "cam": {"type": "orbit", "target": "yuki", "angle": [62, 50], "dist": [12, 11], "height": [5.5, 5.3], "lookY": 3.6, "lookX": -1.5}, "sfx": [["tick", 0.3], ["fail", 0.62]]},
    {"set": "karaoke_room", "lyric": "♪ LAAAA !!! ♪", "text": "Essai numéro deux : je chante trop fort. Le micro siffle… et Ken se bouche les oreilles.",
     "overlay": "ESSAI 2 : RATÉ", "overlay_at": 0.64,
     "actors": [Y(pos=[-1, 1.5], ry=10, act="sing", speed=2, face="determined", face2="shock", faceAt=0.5, prop="mic"), KEN(pos=[3.5, -0.5], ry=-40, act="idle", act2="coverears", act2At=0.45, face="happy", face2="cry", faceAt=0.45)],
     "cam": {"type": "orbit", "target": "yuki", "angle": [20, 32], "dist": [11.5, 10.5], "height": [5, 5], "lookY": 4.2, "lookX": 1.6}, "fx": ["shake"], "sfx": [["horn", 0.4], ["scratch", 0.5], ["fail", 0.66]]},
    {"set": "karaoke_room", "lyric": "♪ ♪ ♪", "lines": [{"text": "Pas grave ! Au karaoké, on s'en fiche de chanter juste. Le but, c'est de s'amuser !", "voice": "high", "who": "Mika"}],
     "overlay": "LE BUT : S'AMUSER", "overlay_green": True,
     "actors": [MIKA(pos=[-2.4, 1.4], ry=60, act="armscross", act2="cheer", act2At=0.55, face="laugh", prop="mic"), Y(pos=[1, 1.8], ry=-70, act="think", face="surprised")],
     "cam": {"type": "orbit", "target": "mika", "angle": [20, 10], "dist": [10, 8.6], "height": [4.6, 4.6], "lookY": 4.4, "lookX": 1.2}},
    {"set": "karaoke_room", "lyric": "★ KARA + OKE ★", "text": "Le savais-tu ? Le karaoké a été inventé au Japon dans les années 70. Et karaoké veut dire… orchestre vide !",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": [MIKA(pos=[-4.6, -6.6], act="sit+eat", face="happy", **SOFA), KEN(pos=[1.6, -6.6], act="sit+clap", face="laugh", **SOFA), Y(pos=[-1.5, -6.6], act="sit+think", face="surprised", **SOFA)],
     "cam": {"type": "free", "from": [4, 7.5, 6], "to": [3, 7, 4.5], "look": [-10, 6, -1]}, "sfx": [["ding", 0.75]]},
    {"set": "karaoke_room", "lyric": "♪ Je chante pour toi ♪", "text": "Alors je ferme les yeux, je choisis une chanson française… et je me lâche.",
     "actors": [Y(pos=[-1, 1.5], ry=10, act="pose", act2="sing", act2At=0.6, face="sleep", face2="determined", faceAt=0.6, prop="mic")],
     "cam": {"type": "orbit", "target": "yuki", "angle": [30, 5], "dist": [10, 7], "height": [3.8, 4.4], "lookY": 4.8}, "fx": [{"type": "sparkle", "target": "yuki"}], "sfx": [["rise", 0.1], ["drum", 0.6]]},
    {"set": "karaoke_room", "lyric": "♪ Je chante pour toi ♪", "lines": [{"text": "Et là… toute la salle se met à danser avec moi !", "voice": "excited"}], "min": 3.8,
     "actors": [Y(pos=[-1, 1.5], ry=10, act="sing", speed=1.4, face="laugh", prop="mic"), MIKA(pos=[-4.5, 0], ry=30, act="dance", face="laugh", speed=1.3), KEN(pos=[2.8, 0.2], ry=-30, act="dance", face="laugh", speed=1.3, phase=0.4),
                SHO(pos=[5.5, -3], ry=-40, act="jump", face="laugh")],
     "cam": {"type": "orbit", "target": "yuki", "angle": [-15, 15], "dist": [13, 11], "height": [5.5, 5.2], "lookY": 4}, "fx": [{"type": "notes"}, {"type": "confetti"}], "sfx": [["cheer", 0.1]]},
    {"set": "karaoke_room", "lyric": "★ 100 POINTS ★", "lines": [{"text": "Cent points ! Yuki, tu es une star !", "voice": "mid", "who": "Ken"}], "min": 2.8,
     "overlay": "100 / 100", "overlay_green": True,
     "actors": [Y(pos=[-1, 1.5], ry=10, act="cheer", face="laugh", prop="mic"), KEN(pos=[2.6, 1], ry=-50, act="clap", face="stars"), MIKA(pos=[-4.4, 1], ry=40, act="clap", face="love")],
     "cam": {"type": "orbit", "target": "yuki", "angle": [8, 0], "dist": [11, 9.5], "height": [5, 5], "lookY": 4.2}, "fx": [{"type": "confetti"}, {"type": "hearts", "target": "mika"}], "sfx": [["ding", 0.05], ["cheer", 0.1]]},
    {"set": "street", "time": "night", "text": "Au Japon, le karaoké, ce n'est pas un concours : c'est une fête entre amis. Abonne-toi pour la suite !",
     "overlay": "ABONNE-TOI !", "overlay_at": 0.55,
     "actors": [Y(pos=[0, -2], to=[0, 8], act="walk", act2="wave", act2At=0.7, face="laugh"), MIKA(pos=[-2.6, -3.5], to=[-2.6, 6.5], act="walk", face="laugh"), KEN(pos=[2.6, -3.2], to=[2.6, 6.8], act="walk", face="laugh"),
                {"crowd": 10, "area": [-8, -40, 8, -12], "act": "walk", "seed": 5, "to": [0, 6]}],
     "cam": {"type": "orbit", "target": "yuki", "angle": [-12, 10], "dist": [14, 11.5], "height": [5.5, 5], "lookY": 4.4}, "fx": ["petals"], "sfx": [["sparkle", 0.6]]},
]}
for sc in story["scenes"]:
    if sc["set"] == "karaoke_room": sc.setdefault("fov", 58)
json.dump(story, open("stories/karaoke.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes")
