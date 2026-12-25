import json
# Série interactive (12h) — arc « Perdus dans la neige », épisode 3 (avant-dernier, moteur 2D), pour le 2026-12-26.
# Commentaires lus le 2026-12-25 au soir :
#  - YouTube (API YouTube Data v3, gratuit) : neige2 n'était pas encore en ligne sur YouTube (envoi refusé le 23/12 par le quota vidIQ,
#    rappel du 24/12 sans effet ; renvoyé le 25/12, public à 22h) -> 0 commentaire ; neige1 : aucun nouveau commentaire.
#  - TikTok : non lu, solde vidIQ de 3 crédits (il en faut 5).
# -> aucun vote lisible : Yuki choisit seule « 2 Je montre la moufle » (dit dans la vidéo sans prétendre qu'il n'y a eu aucun vote).
# Conséquence du choix : la vérité avance (la femme des neiges s'arrête, raconte l'hiver 1946, dit son prénom Fuyu ; Hana avoue à moitié) ;
# mais personne ne réveille Ken (choix 3 non retenu) : il gèle en statue de givre (règle 1 : il se réveillera si le blizzard s'arrête avant l'aube).
# Pas de 25/12 : la tâche du 24/12 au soir n'a rien produit ; la fin passe donc à l'épisode 4 du 2026-12-27.
Y = lambda **kw: {"id": "yuki", "style": "yuki_coat", **kw}
KEN = lambda **kw: {"id": "ken", "style": "ken_snow", **kw}
KENF = lambda **kw: {"id": "ken", "style": "ken_frozen", **kw}
HANA = lambda **kw: {"id": "hana", "style": "hana", **kw}
ONNA = lambda **kw: {"id": "onna", "style": "yukionna", **kw}
SNOW = {"set": "snow", "time": "night"}
HUT = {"set": "hut", "mitten": True, "barricade": True, "wood": 1}

story = {"name": "neige3", "engine": "2d", "music": "suspense", "scenes": [
    {**HUT, "fire": 0.12, "fireTo": 0.06, "face": True, "frost": 0.4,
     "text": "Le feu est presque éteint. Ken dort. Et elle me regarde par la fenêtre.",
     "badge": "ÉPISODE 3",
     "actors": [Y(x=460, y=1880, scale=1.05, act="scared", face="scared")], "cam": {"z": [1.0, 1.15], "x": [540, 620], "y": [1100, 1000]}, "fx": ["vignette", "red", "frost"], "sfx": [["wind", 0.05], ["heartbeat", 0.5]]},
    {**HUT, "fire": 0.1,
     "text": "Précédemment : la femme des neiges tient une moufle rouge. Ken s'est endormi. Et elle a éteint le feu par la cheminée.",
     "actors": [KEN(x=540, y=1950, scale=1.15, act="sit+sleep", face="sleep")], "cam": {"z": [1.0, 1.1], "y": [1150, 1200]}, "fx": ["vignette", "snow"], "sfx": [["whoosh", 0.05], ["wind", 0.4]]},
    {**HUT, "fire": 0.1,
     "text": "Cette fois, c'est moi qui choisis. Je montre la moufle !",
     "actors": [Y(x=420, y=1860, scale=1.05, act="point", face="determined")], "cam": {"z": [1.05, 1.15], "x": [540, 620], "y": [1150, 1050]}, "fx": ["vignette", {"type": "exclaim", "at": 0.5, "target": "yuki"}], "sfx": [["pop", 0.5]]},
    {**HUT, "fire": 0.1, "mitten": False,
     "lines": [{"text": "Non ! Pas celle-là ! Laisse-la où elle est !", "voice": "old", "who": "Mamie Hana", "by": "hana"}],
     "actors": [Y(x=720, y=1850, scale=1.0, act="hold", face="determined", prop="mitten"), HANA(x=250, y=1850, scale=1.0, act="point", face="shock")], "cam": {"z": [1.0, 1.08], "y": [1150, 1150]}, "fx": ["vignette"], "sfx": [["creak", 0.2]]},
    {**HUT, "fire": 0.1, "mitten": False, "face": True, "frost": 0.5,
     "text": "Trop tard. Je colle la moufle contre la vitre.",
     "actors": [Y(x=860, y=1880, scale=1.0, act="hold", face="scared", prop="mitten", flip=True)], "cam": {"z": [1.05, 1.2], "x": [700, 850], "y": [1100, 1000]}, "fx": ["vignette"], "sfx": [["heartbeat", 0.3]]},
    {**HUT, "fire": 0.1, "mitten": False, "face": True, "frost": 0.5,
     "text": "Et d'un coup… le vent s'arrête. Plus un bruit.",
     "actors": [Y(x=860, y=1880, scale=1.0, act="idle", face="surprised", prop="mitten", flip=True)], "cam": {"z": [1.1, 1.2], "x": [850, 900], "y": [1000, 950]}, "fx": ["vignette"], "sfx": [["bell_far", 0.4]]},
    {**SNOW, "white": 0.1,
     "lines": [{"text": "Oh… la moufle de ma petite Yuki…", "say": "Oh… la moufle de ma petite Youki…", "voice": "neige", "who": "La femme des neiges", "by": "onna"}],
     "actors": [ONNA(x=540, y=1950, scale=1.35, act="hold", face="cry", opacity=0.92, prop="mitten")], "cam": {"z": [1.0, 1.12], "y": [1250, 1200]}, "fx": ["snow", "vignette"], "sfx": [["bell_far", 0.2]]},
    {**HUT, "fire": 0.1, "mitten": False, "face": True,
     "lines": [{"text": "Qui êtes-vous ? Pourquoi vous m'appelez ma fille ?", "voice": "narr", "who": "Yuki", "by": "yuki"}],
     "actors": [Y(x=820, y=1880, scale=1.0, act="talk", face="scared", prop="mitten", flip=True)], "cam": {"z": [1.05, 1.15], "x": [760, 820], "y": [1100, 1050]}, "fx": ["vignette"], "sfx": [["heartbeat", 0.5]]},
    {**SNOW, "white": 0.1, "time": "night",
     "lines": [{"text": "Hiver mille neuf cent quarante-six. Ma fille de sept ans est sortie chercher du bois. Seule.", "voice": "neige", "who": "La femme des neiges", "by": "onna"}],
     "actors": [ONNA(x=540, y=1900, scale=1.2, act="idle", face="sad", opacity=0.9, prop="mitten")], "cam": {"z": [1.0, 1.1], "y": [1200, 1150]}, "fx": ["snow", "vignette"], "sfx": [["wind", 0.2]]},
    {**SNOW, "white": 0.5, "shed": [820, 1360, 0.8],
     "lines": [{"text": "Je l'ai cherchée toute la nuit. Le froid a fini par me prendre. Depuis, à chaque tempête, je l'appelle.", "voice": "neige", "who": "La femme des neiges", "by": "onna"}],
     "actors": [ONNA(x=400, y=1800, scale=1.0, act="walk", face="cry", opacity=0.8, to=[620, 1760])], "cam": {"z": [1.0, 1.1], "y": [1150, 1150]}, "fx": ["blizzard", "vignette"], "sfx": [["wind", 0.1]]},
    {**HUT, "fire": 0.1, "mitten": False, "face": True,
     "lines": [{"text": "Comment vous vous appelez ?", "voice": "narr", "who": "Yuki", "by": "yuki"},
               {"text": "Fuyu.", "say": "Fouyou.", "voice": "neige", "who": "La femme des neiges"}],
     "actors": [Y(x=820, y=1880, scale=1.0, act="talk", face="surprised", prop="mitten", flip=True)], "cam": {"z": [1.1, 1.2], "x": [820, 860], "y": [1050, 1000]}, "fx": ["vignette", {"type": "exclaim", "at": 0.7, "target": "yuki"}], "sfx": [["bell_far", 0.6]]},
    {**HUT, "fire": 0.1, "mitten": False,
     "text": "Fuyu. Le prénom écrit derrière la photo. La femme sur la photo, c'est elle !",
     "say": "Fouyou. Le prénom écrit derrière la photo. La femme sur la photo, c'est elle !",
     "actors": [Y(x=540, y=1900, scale=1.1, act="shock", face="shock", prop="mitten")], "cam": {"z": [1.0, 1.15], "x": [540, 560], "y": [1150, 1000]}, "fx": ["vignette", "flash"], "sfx": [["boom", 0.1]]},
    {**HUT, "fire": 0.1, "mitten": False,
     "text": "Derrière moi, un bruit de glace. Ken !",
     "actors": [KEN(x=540, y=1950, scale=1.15, act="sit+sleep", face="sleep")], "cam": {"z": [1.0, 1.12], "y": [1200, 1200]}, "fx": ["vignette", "frost", "red"], "sfx": [["crash", 0.1], ["heartbeat", 0.5]]},
    {**HUT, "fire": 0.08, "mitten": False,
     "text": "Personne ne l'a réveillé. Ses cheveux, ses mains, ses joues : tout est blanc. Il est devenu une statue de givre.",
     "actors": [KENF(x=540, y=1950, scale=1.15, act="sit+sleep", face="sleep")], "cam": {"z": [1.05, 1.18], "y": [1200, 1150]}, "fx": ["vignette", "frost", "red"], "sfx": [["crash", 0.05], ["wind", 0.5]]},
    {**HUT, "fire": 0.08, "mitten": False,
     "lines": [{"text": "Il respire encore. Si le blizzard s'arrête avant l'aube, il se réveillera. Sinon… pas avant le printemps.", "voice": "old", "who": "Mamie Hana", "by": "hana"}],
     "actors": [HANA(x=360, y=1860, scale=1.0, act="talk", face="sad"), KENF(x=780, y=1900, scale=1.0, act="sit+sleep", face="sleep", flip=True)], "cam": {"z": [1.05, 1.12], "y": [1150, 1150]}, "fx": ["vignette", "frost"], "sfx": [["crackle", 0.3]]},
    {**HUT, "fire": 0.08, "mitten": False,
     "text": "Puis Mamie Hana s'assoit. Elle pleure.",
     "actors": [HANA(x=540, y=1900, scale=1.1, act="sit+cry", face="cry")], "cam": {"z": [1.0, 1.12], "y": [1200, 1150]}, "fx": ["vignette"], "sfx": [["crackle", 0.3]]},
    {**HUT, "fire": 0.08, "mitten": False,
     "lines": [{"text": "Cette moufle rouge… elle est à moi. Cette nuit-là, le gardien du refuge m'a trouvée dans la neige. J'avais sept ans.", "voice": "old", "who": "Mamie Hana", "by": "hana"}],
     "actors": [HANA(x=380, y=1880, scale=1.05, act="sit+talk", face="cry"), Y(x=800, y=1860, scale=1.0, act="idle", face="shock", prop="mitten", flip=True)], "cam": {"z": [1.05, 1.15], "x": [540, 530], "y": [1150, 1150]}, "fx": ["vignette", {"type": "question", "at": 0.7, "target": "yuki"}], "sfx": [["heartbeat", 0.6]]},
    {**HUT, "fire": 0.08, "mitten": False,
     "lines": [{"text": "Le gardien m'a donné un autre nom : Hana. Mais mon vrai prénom… Je n'ai jamais osé le dire.", "voice": "old", "who": "Mamie Hana", "by": "hana"}],
     "actors": [HANA(x=540, y=1900, scale=1.15, act="sit+cry", face="sad")], "cam": {"z": [1.05, 1.2], "y": [1150, 1100]}, "fx": ["vignette"], "sfx": [["bell_far", 0.5]]},
    {**HUT, "fire": 0.08, "fireTo": 0.03, "mitten": False, "face": True, "frost": [0.5, 1.0], "knock": True,
     "lines": [{"text": "Yuki… rends-moi sa moufle… et viens avec moi sur le col.", "say": "Youki… rends-moi sa moufle… et viens avec moi sur le col.", "voice": "neige", "who": "La femme des neiges"}],
     "actors": [Y(x=640, y=1880, scale=1.0, act="scared", face="scared", prop="mitten", flip=True)], "cam": {"z": [1.0, 1.12], "x": [700, 800], "y": [1100, 1050]}, "fx": ["vignette", "blizzard", "red"], "sfx": [["wind", 0.05], ["knock", 0.5]]},
    {**HUT, "fire": 0.03, "fireTo": 0.01, "mitten": False, "knock": True, "dark": True, "wood": 0,
     "text": "Quatre heures du matin. Plus une bûche. Les chaises craquent contre la porte. Et le feu… va s'éteindre.",
     "actors": [Y(x=360, y=1860, scale=1.0, act="cower", face="shock", prop="mitten"), HANA(x=780, y=1860, scale=1.0, act="scared", face="shock", flip=True)], "cam": {"z": [1.0, 1.12], "y": [1150, 1150]}, "fx": ["vignette", "red", "shake", "blizzard"], "sfx": [["creak", 0.1], ["crash", 0.45], ["heartbeat", 0.7]]},
    {**HUT, "fire": 0.02, "mitten": False, "knock": True, "wood": 0,
     "text": "Tu fais quoi ? Réponds un, deux ou trois en commentaire, ou propose ta propre idée. Le prochain épisode est le dernier : ton choix décide de la fin ! Abonne-toi pour voir l'épisode quatre !",
     "choices": ["Hana sort avec moi", "Je lui rends la moufle", "On tient jusqu'à l'aube"], "choices_at": 0.04, "choices_cta": "RÉPONDS 1, 2 OU 3 !",
     "countdown": 3, "hold": 3.2,
     "actors": [Y(x=540, y=2620, scale=1.4, act="hold", face="scared", prop="mitten")], "cam": {"z": [1.0, 1.04]}, "fx": ["vignette", "snow"], "sfx": [["tick", 0.75]]},
]}
json.dump(story, open("stories/neige3.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes", sum(len(s.get("text", "")) + sum(len(l["text"]) for l in s.get("lines", [])) for s in story["scenes"]), "caractères")
