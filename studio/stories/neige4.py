import json
# Série interactive (12h) — arc « Perdus dans la neige », épisode 4 = FINAL (moteur 2D), pour le 2026-12-27.
# Commentaires lus le 2026-12-26 au soir : YouTube (API gratuite) neige3 : 0 commentaire ; TikTok : non lu (solde vidIQ de 3 crédits, il en faut 5).
# -> aucun vote lisible : Yuki choisit seule « 1 Hana sort avec moi » (dit dans la vidéo sans prétendre que personne n'a voté).
# Rebondissements préparés : la voix qui chante (ép. 1) = la berceuse ; les traces de pieds nus (ép. 1) = Fuyu avait elle-même porté sa fille jusqu'au refuge.
# Exactitude : la Yuki-onna est une vraie légende japonaise ; Jizô (statue au bavoir rouge) est le protecteur des enfants et des voyageurs ; mont Shirakami, Fuyu et Hana sont inventés.
def A(id, style, **k): return {"id": id, "style": style, **k}
Y = lambda **k: A("yuki", "yuki_coat", **k)
YV = lambda **k: A("yuki", "yuki_vent", **k)
H = lambda **k: A("hana", "hana", **k)
HO = lambda **k: A("hana", "hana_out", **k)
F = lambda **k: A("fuyu", "fuyu", **{"halo": "haloC", **k})
FD = lambda **k: A("fuyud", "fuyu_douce", **{"halo": "haloW", "wind": 0.25, **k})
K = lambda **k: A("ken", "ken_snow", **k)
V = "vignette"
hana = lambda t, **k: {"text": t, "voice": "old", "who": "Mamie Hana", "by": "hana", **k}
yuki = lambda t, **k: {"text": t, "voice": "narr", "who": "Yuki", "by": "yuki", **k}
fuyu = lambda t, by="fuyu", **k: {"text": t, "voice": "neige", "who": "La femme des neiges" if by == "fuyu" else "Fuyu, sa maman", "by": by, **k}

story = {"name": "neige4", "engine": "2d", "music": "suspense", "scenes": [
    # --- ACCROCHE
    {"set": "giant", "out": 0.42, "badge": "ÉPISODE 4 – FINAL", "text": "Le feu est mort. On a brûlé toutes les chaises. Et dehors… elle m'appelle.",
     "actors": [], "cam": {"z": [1.0, 1.14], "y": [960, 930]}, "fx": [V], "sfx": [["wind", 0.02], ["boom", 0.4], ["heartbeat", 0.6]]},
    {"set": "ridge", "storm": 0.8, "jizo": False, "text": "Précédemment : une femme fantôme cherche sa fille, perdue en 1946. Elle a gelé notre guide… et Ken.",
     "say": "Précédemment : une femme fantôme cherche sa fille, perdue en mille neuf cent quarante-six. Elle a gelé notre guide… et Ken.",
     "actors": [F(x=540, y=1560, scale=1.12, act="idle", face="sad"), A("mori", "guide_frozen", x=190, y=1880, scale=0.95, act="sleep", face="sleep", turn=0.5), A("kenf", "ken_frozen", x=890, y=1880, scale=0.95, act="sleep", face="sleep", turn=-0.5)],
     "cam": {"z": [1.12, 1.0], "y": [980, 1000]}, "fx": ["bigflakes", V], "sfx": [["wind", 0.1], ["ice", 0.62], ["ice", 0.85]]},
    {"set": "door", "clock": "05:10", "lines": [yuki("Cette fois encore, c'est moi qui choisis. Mamie Hana, tu sors avec moi !"), hana("Aller dehors ? Jamais ! Elle me fait peur depuis quatre-vingts ans !")],
     "actors": [H(x=300, y=1820, scale=0.92, act="shiver", face="scared", turn=1, to=[400, 1820], move=[0.05, 0.4]), Y(x=700, y=1850, scale=1.0, act="drag", face="determined", turn=1, to=[800, 1850], move=[0.05, 0.4], flip=False)],
     "cam": {"z": [1.0, 1.75], "x": [540, 400], "y": [1040, 1140], "at": [0.42, 0.62]}, "fx": [V], "sfx": [["creak", 0.05], ["step", 0.2], ["step", 0.32], ["heartbeat", 0.7]]},
    # --- LE SECRET
    {"set": "mantel", "mittens": 0, "fire": 0.12, "moonlight": True, "dof": 2, "lines": [yuki("Cette moufle est à toi. Alors dis-moi… ton vrai prénom.")],
     "actors": [Y(x=330, y=1930, scale=1.15, act="offer", face="determined", face2="sad", faceAt=0.6, turn=0.7, prop="moufle")], "cam": {"z": [1.0, 1.14], "x": [540, 560], "y": [1010, 1030]}, "fx": [V], "sfx": [["pop", 0.1], ["bell_far", 0.6]]},
    {"set": "door", "clock": "05:12", "dof": 7, "text": "Elle me le souffle à l'oreille. Et là… je comprends tout.",
     "actors": [H(x=300, y=2060, scale=1.35, act="whisper", face="sad", turn=1), Y(x=800, y=2080, scale=1.4, act="idle", face="neutral", face2="shock", faceAt=0.55, turn=-0.7, turn2=0, turnAt=0.55)],
     "cam": {"z": [1.0, 1.35], "x": [560, 760], "y": [1010, 1070], "at": [0.5, 0.68]}, "fx": [V, {"type": "exclaim", "at": 0.6, "target": "yuki"}], "sfx": [["boom", 0.56], ["heartbeat", 0.75]]},
    {"set": "door", "open": [0, 1], "openAt": [0.4, 0.55], "clock": "05:13", "lines": [yuki("C'est à elle qu'il faut le dire ! Avant l'aube… sinon, mon ami Ken restera gelé !"), hana("Alors… j'y vais.")],
     "actors": [Y(x=290, y=1850, scale=1.0, act="push", act2="idle", act2At=0.62, face="determined", face2="surprised", faceAt=0.75, turn=1), HO(x=770, y=1880, scale=0.98, act="shiver", act2="idle", act2At=0.65, face="scared", face2="determined", faceAt=0.68, turn=-0.8, turn2=0, turnAt=0.68)],
     "cam": {"z": [1.0, 1.3], "x": [540, 700], "y": [1050, 1120], "at": [0.58, 0.85]}, "fx": [V], "sfx": [["door", 0.4], ["wind", 0.43], ["heartbeat", 0.72]]},
    # --- LA MONTÉE
    {"set": "slope", "hut": True, "music": "action", "text": "Elle attend là-haut, au col. Surtout… ne pas dormir.",
     "actors": [HO(x=250, y=1490, scale=0.4, act="wade", face="scared", turn=1, to=[430, 1430]), YV(x=440, y=1430, scale=0.46, act="wade", face="determined", turn=1, to=[640, 1370])],
     "cam": {"z": [1.0, 1.28], "x": [540, 560], "y": [960, 1080]}, "fx": ["blizzard", "bigflakes"], "sfx": [["wind", 0.02], ["crunch", 0.25], ["crunch", 0.45], ["crunch", 0.62]]},
    {"set": "slope", "mirror": True, "lines": [{"text": "Yuki… reviens… j'ai si froid…", "say": "Youki… reviens… j'ai si froid…", "voice": "mid", "who": "La voix de Ken"}],
     "actors": [HO(x=790, y=1900, scale=0.92, act="wade", back=True, face="scared"), YV(x=360, y=1950, scale=1.05, act="wade", act2="idle", act2At=0.5, back=0.5, face="shock", turn=0.6)],
     "cam": {"z": [1.0, 1.2], "x": [560, 440], "y": [1050, 1020], "at": [0.42, 0.65]}, "fx": ["blizzard", {"type": "question", "at": 0.6, "target": "yuki"}], "sfx": [["wind", 0.1], ["gasp", 0.52]]},
    {"set": "slope", "dof": 6, "lines": [hana("C'est elle ! Elle imite ceux qu'on aime. Continue !")],
     "actors": [HO(x=520, y=1990, scale=1.3, act="reach", face="determined", turn=0.8)], "cam": {"z": [1.0, 1.1], "x": [540, 560], "y": [1070, 1080], "sway": 1}, "fx": ["blizzard", "bigflakes"], "sfx": [["whoosh", 0.1], ["wind", 0.4]]},
    {"set": "slope", "mirror": True, "text": "Mes jambes lâchent. Mes yeux se ferment…", "voice": "whisper",
     "actors": [YV(x=520, y=1830, scale=1.05, act="wade", act2="kneel", act2At=0.3, face="sad", face2="sleep", faceAt=0.5, wind=0.7)],
     "cam": {"z": [1.0, 1.35], "x": [540, 520], "y": [1050, 1190]}, "fx": ["snow", {"type": "frost", "at": 0.45}, {"type": "whiteout", "at": 0.78, "len": 0.6}], "sfx": [["crunch", 0.28], ["heartbeat", 0.5], ["heartbeat", 0.75]]},
    {"set": "slope", "lines": [hana("Réveille-toi, petite ! Moi aussi, je me suis endormie ici, à sept ans !")],
     "actors": [YV(x=700, y=1830, scale=1.0, act="kneel", face="sleep", face2="surprised", faceAt=0.4, turn=-0.6), HO(x=330, y=1870, scale=1.0, act="reach", face="angry", face2="determined", faceAt=0.5, turn=1)],
     "cam": {"z": [1.05, 1.15], "x": [520, 540], "y": [1130, 1110]}, "fx": ["blizzard", {"type": "whiteout", "at": 0, "len": 0.12, "out": True}], "sfx": [["punch", 0.08], ["wind", 0.3]]},
    # --- LE COL
    {"set": "ridge", "storm": 1, "music": "suspense", "text": "Le sommet. Elle est là.",
     "actors": [F(x=540, y=1420, scale=0.72, act="idle", face="neutral"), YV(x=330, y=2060, scale=0.95, act="idle", back=True), HO(x=780, y=2060, scale=0.88, act="shiver", back=True)],
     "cam": {"z": [1.0, 1.16], "x": [540, 540], "y": [980, 940]}, "fx": ["bigflakes"], "sfx": [["boom", 0.05], ["bell_far", 0.5]]},
    {"set": "ridge", "storm": 1, "lines": [fuyu("Yuki… ma petite… viens avec maman.", say="Youki… ma petite… viens avec maman.")],
     "actors": [F(x=400, y=1820, scale=1.1, act="offer", face="happy", face2="sad", faceAt=0.5, turn=0.7), YV(x=900, y=2160, scale=1.15, act="idle", back=True)], "cam": {"z": [1.0, 1.14], "x": [540, 520], "y": [1050, 1000]}, "fx": ["snow"], "sfx": [["wind", 0.2], ["bell_far", 0.05]]},
    {"set": "ridge", "alt": True, "storm": 0.7, "lines": [hana("Laisse-la ! Ta fille… c'est moi !")],
     "actors": [YV(x=840, y=1840, scale=0.88, act="scared", face="scared", turn=-0.5), HO(x=180, y=1920, scale=1.05, act="wade", act2="reach", act2At=0.4, face="determined", turn=1, to=[370, 1920], move=[0, 0.4])],
     "cam": {"z": [1.0, 1.08], "x": [540, 530], "y": [1080, 1060]}, "fx": ["blizzard"], "sfx": [["crunch", 0.05], ["boom", 0.6]]},
    {"set": "ridge", "storm": 1, "music": "action", "lines": [fuyu("Menteuse ! Ma fille a sept ans !")],
     "actors": [F(x=540, y=2130, scale=1.6, act="menace", face="angry", wind=1.6)], "cam": {"z": [1.0, 1.75], "x": [540, 540], "y": [1000, 985], "at": [0.05, 0.4]}, "fx": ["blizzard", "lightning", "shake"], "sfx": [["thunder", 0.02], ["crash", 0.3], ["wind", 0.5]]},
    {"set": "grip", "text": "Elle m'attrape. Le givre monte sur mon bras.",
     "actors": [], "cam": {"z": [1.0, 1.15], "x": [540, 480], "y": [900, 880]}, "fx": [], "sfx": [["punch", 0.03], ["ice", 0.3], ["ice", 0.55], ["ice", 0.8]]},
    {"set": "ridge", "storm": [1, 0.1], "alt": True, "dof": 6, "text": "Je ne sens plus rien…", "voice": "whisper",
     "actors": [YV(x=540, y=2080, scale=1.5, act="shiver", face="scared", face2="sleep", faceAt=0.6), A("yukig", "yuki_givre", x=540, y=2080, scale=1.5, act="shiver", face="scared", face2="sleep", faceAt=0.6, opacity=[0, 1], opAt=[0.15, 0.7])],
     "cam": {"z": [1.0, 1.12], "y": [990, 970]}, "fx": ["frost", "snow"], "sfx": [["ice", 0.15], ["heartbeat", 0.4], ["heartbeat", 0.7]]},
    # --- SILENCE PUIS BERCEUSE
    {"set": "ridge", "alt": True, "storm": 0, "music": "silence", "nowhoosh": True, "delay": 1.7, "lines": [hana("Fais dodo, petite neige… maman te tient la main…", who="Mamie Hana chante")],
     "actors": [HO(x=540, y=2010, scale=1.3, act="idle", face="cry")], "cam": {"z": [1.0, 1.7], "x": [540, 540], "y": [980, 1000]}, "fx": ["snow"], "sfx": [["berceuse", 0.27]]},
    {"set": "ridge", "storm": 0, "nowhoosh": True, "lines": [fuyu("Cette chanson… je la chantais à ma fille.")],
     "actors": [F(x=540, y=2130, scale=1.6, act="idle", face="surprised", face2="cry", faceAt=0.55, wind=0.3)], "cam": {"z": [1.05, 1.2], "y": [1000, 960]}, "fx": ["snow"], "sfx": [["heartbeat", 0.2]]},
    {"set": "ridge", "alt": True, "storm": 0, "dof": 5, "nowhoosh": True, "text": "Elle me lâche. Je respire !",
     "actors": [A("yuki", "yuki_vent", x=540, y=2080, scale=1.45, act="idle", face="sleep", face2="surprised", faceAt=0.5, wind=0.3), A("yukig", "yuki_givre", x=540, y=2080, scale=1.45, act="idle", face="sleep", wind=0.3, opacity=[1, 0], opAt=[0.12, 0.45])], "cam": {"z": [1.12, 1.0], "y": [1010, 1020]}, "fx": ["sparks", {"type": "shards", "at": 0.3, "x": 540, "y": 1500}], "sfx": [["ice", 0.28], ["gasp", 0.55]]},
    {"set": "ridge", "alt": True, "storm": 0, "music": "douce", "nowhoosh": True, "lines": [hana("Mon vrai prénom, c'est Yuki.", say="Mon vrai prénom, c'est Youki."), hana("C'est moi, maman… J'ai vécu !")],
     "actors": [HO(x=690, y=1850, scale=1.0, act="offer", face="cry", face2="happy", faceAt=0.75, turn=0.8, flip=True), F(x=190, y=2170, scale=1.2, act="idle", back=True, wind=0.3, halo="")], "cam": {"z": [1.0, 1.25], "x": [540, 640], "y": [1060, 1030]}, "fx": ["snow"], "sfx": [["bell_shrine", 0.35]]},
    # --- LA VÉRITÉ (1946)
    {"set": "refuge", "time": "old", "prints": True, "printsN": 0.7, "light": 1, "bed": [470, 1390, 250], "overlay": "HIVER 1946", "lines": [hana("On m'a trouvée devant le refuge. Autour de moi : des traces de pieds nus.", who=None)],
     "actors": [A("petite", "petite_givre", x=440, y=1525, scale=0.85, act="sleep", face="sleep", rot=-82, noShadow=True)], "cam": {"z": [1.0, 1.3], "x": [540, 480], "y": [1000, 1130]}, "fx": ["snow"], "sfx": [["crunch", 0.55], ["bell_far", 0.65]]},
    {"set": "refuge", "time": "old", "prints": True, "light": 1, "lines": [fuyu("Cette nuit-là, j'ai porté une enfant. Le givre cachait son visage… C'était toi ?", by="fuyu", who=None)],
     "actors": [F(x=860, y=1900, scale=1.0, act="carry", face="sad", turn=0.5, flip=True, halo="haloW", to=[640, 1720], move=[0, 1]), A("petite", "petite_givre", x=835, y=1690, scale=0.78, act="sleep", face="sleep", rot=-68, noShadow=True, to=[615, 1510], move=[0, 1])],
     "cam": {"z": [1.02, 1.15], "x": [560, 540], "y": [1050, 1050]}, "fx": ["snow"], "sfx": [["crunch", 0.1], ["crunch", 0.4]]},
    {"set": "ridge", "storm": 0, "dawn": [0, 0.25], "text": "Elle l'avait sauvée. Sans jamais le savoir.",
     "actors": [F(x=540, y=2080, scale=1.5, act="cry", face="cry", wind=0.2, halo="haloW"), A("fuyud", "fuyu_douce", x=540, y=2080, scale=1.5, act="cry", face="cry", wind=0.2, opacity=[0, 1], opAt=[0.4, 0.8])],
     "cam": {"z": [1.0, 1.12], "y": [1000, 980]}, "fx": ["snow"], "sfx": [["ice", 0.4], ["sparkle", 0.6]]},
    {"set": "mittens", "join": [0, 1], "dawn": True, "nowhoosh": True, "min": 2.0,
     "actors": [], "cam": {"z": [1.0, 1.12], "y": [900, 880]}, "fx": ["sparks"], "sfx": [["sparkle", 0.5]]},
    {"set": "ridge", "storm": 0, "dawn": [0.35, 0.8], "nowhoosh": True, "lines": [fuyu("Tu as eu une belle vie ?", by="fuyud"), hana("Oui. Et j'ai toujours gardé ta chanson.")],
     "actors": [FD(x=755, y=1830, scale=1.08, act="hug", face="cry", face2="happy", faceAt=0.5, flip=True, turn=0.9), HO(x=330, y=1890, scale=0.95, act="hug", face="cry", face2="happy", faceAt=0.6, turn=0.9)],
     "cam": {"z": [1.0, 1.12], "x": [540, 540], "y": [1080, 1070]}, "fx": ["sparks"], "sfx": []},
    {"set": "ridge", "storm": 0, "dawn": [0.8, 1], "nowhoosh": True, "text": "Le soleil se lève. Et le vent s'arrête, pour de bon.",
     "actors": [FD(x=540, y=1500, scale=0.85, act="wave", face="happy", opacity=[1, 0], opAt=[0.3, 0.85]), YV(x=310, y=2050, scale=0.92, act="idle", back=True), HO(x=780, y=2050, scale=0.86, act="wave", back=True)],
     "cam": {"z": [1.12, 1.0], "y": [980, 1000]}, "fx": ["sparks"], "sfx": [["sparkle", 0.45], ["bell_shrine", 0.7]]},
    # --- LE SORT DE CHACUN
    {"set": "door", "day": True, "open": 1, "clock": "07:00", "music": "upbeat", "lines": [{"text": "Euh… qui a brûlé toutes les chaises ?", "voice": "mid", "who": "Ken", "by": "ken"}],
     "actors": [K(x=560, y=1880, scale=1.12, act="sleep", act2="talk", act2At=0.3, face="sleep", face2="surprised", faceAt=0.25, turn=0, turn2=0.7, turnAt=0.5), A("kenf", "ken_frozen", x=560, y=1880, scale=1.12, act="sleep", face="sleep", opacity=[1, 0], opAt=[0.12, 0.2])],
     "cam": {"z": [1.0, 1.1], "y": [1060, 1040]}, "fx": [{"type": "shards", "at": 0.14, "x": 560, "y": 720}, {"type": "question", "at": 0.5, "target": "ken"}], "sfx": [["ice", 0.1], ["pop", 0.5]]},
    {"set": "slope", "time": "day", "lines": [{"text": "Brrr ! J'ai dormi debout, moi ?", "voice": "deep", "who": "M. Mori, le guide", "by": "mori"}],
     "actors": [A("mori", "guide", x=520, y=1860, scale=1.08, act="shiver", act2="idle", act2At=0.7, face="sleep", face2="surprised", faceAt=0.22, turn=0.6, turn2=-0.6, turnAt=0.6), A("morig", "guide_frozen", x=520, y=1860, scale=1.08, act="sleep", face="sleep", opacity=[1, 0], opAt=[0.12, 0.2])],
     "cam": {"z": [1.0, 1.1], "y": [1060, 1040]}, "fx": [{"type": "shards", "at": 0.14, "x": 520, "y": 760}], "sfx": [["ice", 0.1], ["poof", 0.2]]},
    # --- ÉPILOGUE
    {"set": "mantel", "day": True, "mittens": 2, "photos": ["old", "new"], "music": "douce", "text": "Depuis, deux moufles sèchent au-dessus du feu. Et plus aucune voix dans la tempête.",
     "actors": [], "cam": {"z": [1.0, 1.1], "x": [540, 540], "y": [820, 840]}, "fx": ["sparks"], "sfx": [["crackle", 0.2], ["bell_far", 0.7]]},
    {"set": "refuge", "time": "day", "smoke": True, "open": True, "sign": "ゆきの家", "signFr": "CHEZ YUKI", "lines": [{"text": "Yuki !", "say": "Youki !", "voice": "mid", "who": "Ken", "by": "ken"}, yuki("Oui ?"), hana("Oui ?"), yuki("Eh oui… on est deux, maintenant !")],
     "actors": [K(x=535, y=1325, scale=0.42, act="wave", face="laugh", noShadow=True), Y(x=800, y=1860, scale=1.0, act="idle", act2="cheer", act2At=0.6, face="surprised", face2="laugh", faceAt=0.45, turn=-0.7, turn2=0, turnAt=0.5), H(x=280, y=1870, scale=0.95, act="idle", act2="nod", act2At=0.5, face="surprised", face2="happy", faceAt=0.45, turn=0.7, turn2=0, turnAt=0.5)],
     "cam": {"z": [1.0, 1.08], "y": [1000, 1040]}, "fx": [], "sfx": [["ding", 0.3], ["sparkle", 0.75]]},
    {"set": "refuge", "time": "day", "smoke": True, "sign": "ゆきの家", "signFr": "CHEZ YUKI", "music": "upbeat", "text": "Fin ! Demain… Un : l'île du typhon. Deux : le village oublié. Trois : piégés dans un jeu. Écris juste un, deux ou trois en commentaire. Et abonne-toi !",
     "choices": ["L'île du typhon", "Le village oublié", "Piégés dans un jeu"], "choices_at": 0.11, "choices_step": 1.7, "choices_cta": "RÉPONDS 1, 2 OU 3 !", "overlay": "FIN", "countdown": 3, "hold": 3.2,
     "actors": [Y(x=540, y=2620, scale=1.4, act="wave", face="happy")], "cam": {"z": [1.0, 1.04]}, "fx": ["confetti"], "sfx": [["tick", 0.75]]},
]}
# cadre remonté (pixels) là où l'étiquette du personnage (y = 1165-1245) cachait une bouche ; vérifié sur les images avec sous-titres
for i, dy in {2: 40, 3: 60, 7: 120, 8: 60, 9: 40, 10: 90, 12: 60, 13: 110, 14: 90, 17: 130, 18: 90, 22: 70, 25: 80, 27: 70, 28: 70, 30: 50}.items():
    c = story["scenes"][i]["cam"]; y = c.get("y", [960, 960]); c["y"] = [y[0] + dy, y[1] + dy]
json.dump(story, open("stories/neige4.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes", sum(len(s.get("text", "")) + sum(len(l["text"]) for l in s.get("lines", [])) for s in story["scenes"]), "caractères")
