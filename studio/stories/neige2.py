import json
# Série interactive (12h) — arc « Perdus dans la neige », épisode 2 (moteur 2D), pour le 2026-12-24.
# Commentaires de neige1 lus le 2026-12-23 au soir :
#  - YouTube (API YouTube Data v3, gratuit) : 1 commentaire « Vas à la remise mais avant brûle les chaise » (choix 2 puis 1) ;
#  - TikTok (vidiq_tiktok_comment_list, 5 crédits) : 1 commentaire « Tu balance un chaise à la figure du monstre puis tu cours chercher
#    du bois tu revien tu met plein de chaise pour barricadé la porte puis tu met les bûche dans le feu ».
# -> les 2 votants proposent la même combinaison : on brûle les chaises (2), PUIS on court à la remise (1).
#    Idées reprises : chaise lancée sur la femme des neiges, porte barricadée avec les chaises, bûches dans le feu.
# Vérité de l'arc (serie12.arc.verite) : indices de cet épisode = elle ne fait aucun mal à Yuki (« tu as grandi »), elle tient
# l'autre moufle rouge, Hana cache la photo, au dos le prénom « Fuyu » ; elle imite la mère de Ken ; elle s'attaque à la cheminée.
# Fait réel : « fuyu » veut dire « hiver » en japonais — https://en.wiktionary.org/wiki/冬
Y = lambda **kw: {"id": "yuki", "style": "yuki_coat", **kw}
KEN = lambda **kw: {"id": "ken", "style": "ken_snow", **kw}
HANA = lambda **kw: {"id": "hana", "style": "hana", **kw}
ONNA = lambda **kw: {"id": "onna", "style": "yukionna", **kw}
SNOW = {"set": "snow", "time": "night"}
HUT = {"set": "hut", "mitten": True}

story = {"name": "neige2", "engine": "2d", "music": "suspense", "scenes": [
    {**HUT, "open": True, "fire": 0.12, "fireTo": 0.05, "wood": 0,
     "text": "Le feu va mourir… et la femme des neiges attend devant la porte.",
     "badge": "ÉPISODE 2",
     "actors": [ONNA(x=160, y=1500, scale=0.75, act="idle", face="neutral", opacity=0.85)], "cam": {"z": [1.0, 1.15], "x": [540, 420], "y": [1100, 1100]}, "fx": ["vignette", "red", "blizzard"], "sfx": [["wind", 0.05], ["heartbeat", 0.5]]},
    {**SNOW, "white": 0.4, "hut": True,
     "text": "Précédemment : perdus dans le blizzard, on s'est réfugiés chez Mamie Hana. Une rafale a arraché la porte.",
     "actors": [], "cam": {"z": [1.0, 1.1], "y": [1050, 1000]}, "fx": ["blizzard", "vignette"], "sfx": [["whoosh", 0.05], ["wind", 0.3]]},
    {**HUT, "open": True, "fire": 0.08, "wood": 0, "chairsAt": [[760, 1560, 0.9], [960, 1580, 0.9]],
     "text": "Vous avez choisi… les deux ! D'abord brûler les chaises. Ensuite, courir à la remise.",
     "actors": [Y(x=420, y=1850, scale=1.05, act="talk", face="determined")], "cam": {"z": [1.05, 1.15], "y": [1180, 1180]}, "fx": ["vignette", {"type": "exclaim", "at": 0.5}], "sfx": [["pop", 0.5]]},
    {**HUT, "open": True, "fire": 0.08, "fireTo": 0.75, "wood": 0,
     "lines": [{"text": "Une chaise ! Vite, dans le feu !", "voice": "mid", "who": "Ken", "by": "ken"}],
     "actors": [KEN(x=330, y=1850, scale=1.0, act="hold", prop="chair", face="determined"), Y(x=860, y=1840, scale=0.95, act="cheer", face="happy", flip=True)], "cam": {"z": [1.0, 1.08], "y": [1150, 1150]}, "fx": ["vignette", "blizzard"], "sfx": [["crash", 0.25], ["crackle", 0.5]]},
    {**HUT, "open": True, "fire": 0.75, "fireTo": 0.9, "wood": 0,
     "text": "Les flammes remontent. Dans la porte, la femme des neiges recule… et disparaît dans la tempête.",
     "actors": [ONNA(x=160, y=1500, scale=0.75, act="cower", face="neutral", opacity=[0.85, 0], to=[60, 1460])], "cam": {"z": [1.0, 1.1], "x": [540, 400], "y": [1100, 1050]}, "fx": ["vignette", "blizzard"], "sfx": [["crackle", 0.1], ["wind", 0.5]]},
    {**HUT, "fire": 0.9, "wood": 0,
     "lines": [{"text": "Trois chaises, ça brûle dix minutes. Pas plus.", "voice": "old", "who": "Mamie Hana", "by": "hana"}],
     "actors": [HANA(x=540, y=1880, scale=1.1, act="talk", face="sad")], "cam": {"z": [1.05, 1.12], "y": [1200, 1200]}, "fx": ["vignette"], "sfx": [["crackle", 0.3]]},
    {**HUT, "fire": 0.85, "wood": 0,
     "lines": [{"text": "Alors je vais à la remise. Ken, tu viens ?", "voice": "narr", "who": "Yuki", "by": "yuki"},
               {"text": "Oui, toujours !", "voice": "mid", "who": "Ken", "by": "ken"}],
     "actors": [Y(x=300, y=1830, scale=1.0, act="talk", face="determined"), KEN(x=780, y=1830, scale=1.0, act="nod", face="determined", flip=True, prop="chair")], "cam": {"z": [1.05, 1.12], "y": [1150, 1150]}, "fx": ["vignette"], "sfx": [["crackle", 0.2]]},
    {**SNOW, "white": 0.35, "shed": [820, 1360, 0.8],
     "text": "Dehors, la remise est à vingt mètres. Mais elle est là, entre nous et le bois.",
     "actors": [ONNA(x=560, y=1640, scale=0.85, act="idle", face="neutral", opacity=0.9), Y(x=180, y=1860, scale=0.95, act="scared", face="scared", prop="chair")], "cam": {"z": [1.0, 1.1], "y": [1150, 1150]}, "fx": ["blizzard", "vignette"], "sfx": [["wind", 0.1], ["heartbeat", 0.6]]},
    {**SNOW, "white": 0.2, "shed": [820, 1360, 0.8],
     "text": "Alors je fais ce que vous m'avez dit : je lui lance la chaise à la figure !",
     "actors": [Y(x=260, y=1860, scale=1.0, act="shock", face="angry", prop="chair"), ONNA(x=700, y=1700, scale=0.9, act="idle", face="neutral", opacity=0.9, flip=True)], "cam": {"z": [1.05, 1.12], "y": [1150, 1150]}, "fx": ["snow", "vignette", {"type": "flash", "at": 0.8}], "sfx": [["whoosh", 0.6], ["crash", 0.82]]},
    {**SNOW, "white": 0.2, "shed": [820, 1360, 0.8],
     "text": "La chaise passe à travers elle… et retombe en morceaux de glace. Ce n'est pas un monstre. C'est un fantôme.",
     "actors": [ONNA(x=600, y=1820, scale=1.05, act="idle", face="neutral", opacity=[0.4, 0.9])], "cam": {"z": [1.0, 1.15], "y": [1150, 1100]}, "fx": ["snow", "vignette", "frost"], "sfx": [["crash", 0.05], ["heartbeat", 0.6]]},
    {**SNOW, "white": 0.15,
     "lines": [{"text": "Yuki… comme tu as grandi…", "say": "Youki… comme tu as grandi…", "voice": "neige", "who": "La femme des neiges", "by": "onna"}],
     "actors": [ONNA(x=540, y=1950, scale=1.35, act="beckon", face="sad", opacity=0.92, prop="mitten")], "cam": {"z": [1.0, 1.1], "y": [1250, 1200]}, "fx": ["snow", "vignette"], "sfx": [["bell_far", 0.2], ["wind", 0.7]]},
    {**SNOW, "white": 0.15,
     "lines": [{"text": "Dans sa main, une moufle rouge. La même que celle du refuge !", "voice": "narr", "who": "Yuki"}],
     "actors": [ONNA(x=540, y=2300, scale=2.2, act="hold", face="sad", opacity=0.92, prop="mitten")], "cam": {"z": [1.0, 1.2], "y": [1100, 1200]}, "fx": ["snow", "vignette"], "sfx": [["heartbeat", 0.3]]},
    {**SNOW, "white": 0.2, "shed": [820, 1360, 0.8],
     "lines": [{"text": "Elle ne t'attaque pas, Yuki. Elle te regarde… comme une maman.", "voice": "mid", "who": "Ken", "by": "ken"}],
     "actors": [KEN(x=300, y=1850, scale=1.0, act="talk", face="surprised"), Y(x=740, y=1850, scale=1.0, act="idle", face="sad", flip=True)], "cam": {"z": [1.05, 1.12], "y": [1150, 1150]}, "fx": ["snow", "vignette"], "sfx": [["wind", 0.3]]},
    {**SNOW, "white": 0.1, "shed": [540, 1560, 1.35],
     "text": "On court à la remise. Les bras pleins de bûches. Et soudain, Ken s'arrête.",
     "actors": [Y(x=260, y=1880, scale=0.95, act="run", face="determined", prop="wood", to=[200, 1880]), KEN(x=820, y=1880, scale=0.95, act="idle", face="surprised", prop="wood", flip=True)], "cam": {"z": [1.0, 1.08], "y": [1150, 1150]}, "fx": ["snow", "vignette"], "sfx": [["step", 0.2], ["step", 0.35]]},
    {**SNOW, "white": 0.4,
     "lines": [{"text": "Ken, mon chéri… viens, il fait chaud ici…", "voice": "neige", "who": "La voix de sa mère"}],
     "actors": [KEN(x=540, y=1880, scale=1.1, act="walk", face="sleep", to=[640, 1800])], "cam": {"z": [1.0, 1.12], "y": [1200, 1150]}, "fx": ["blizzard", "vignette", "frost"], "sfx": [["wind", 0.1], ["bell_far", 0.4]]},
    {**SNOW, "white": 0.3,
     "lines": [{"text": "Ken ! C'est pas ta mère ! Ne t'endors pas !", "voice": "narr", "who": "Yuki", "by": "yuki"},
               {"text": "Je suis si fatigué… j'ai sommeil…", "voice": "mid", "who": "Ken", "by": "ken"}],
     "actors": [Y(x=300, y=1850, scale=1.0, act="run", face="scared", to=[420, 1850]), KEN(x=720, y=1850, scale=1.0, act="sit+sleep", face="sleep")], "cam": {"z": [1.0, 1.1], "y": [1150, 1150]}, "fx": ["blizzard", "vignette", "red", "frost"], "sfx": [["heartbeat", 0.2], ["heartbeat", 0.5]]},
    {**HUT, "barricade": True, "fire": 0.3, "fireTo": 1.0, "wood": 3,
     "text": "Je le traîne jusqu'au refuge. On barricade la porte avec les chaises. Et les bûches vont dans le feu.",
     "actors": [Y(x=620, y=1850, scale=0.95, act="hold", face="determined", prop="wood"), KEN(x=900, y=1860, scale=0.92, act="sit+sleep", face="sleep", flip=True)], "cam": {"z": [1.0, 1.06], "y": [1150, 1150]}, "fx": ["vignette"], "sfx": [["crash", 0.15], ["door", 0.35], ["crackle", 0.7]]},
    {**HUT, "barricade": True, "fire": 1.0, "wood": 3,
     "lines": [{"text": "Il s'est endormi une seconde dans la neige. Garde-le éveillé, sinon il gèle comme votre guide.", "voice": "old", "who": "Mamie Hana", "by": "hana"}],
     "actors": [HANA(x=380, y=1850, scale=1.0, act="talk", face="scared"), KEN(x=800, y=1860, scale=1.0, act="sit+cry", face="sad", flip=True)], "cam": {"z": [1.05, 1.12], "y": [1150, 1150]}, "fx": ["vignette", "frost"], "sfx": [["crackle", 0.3]]},
    {**HUT, "barricade": True, "fire": 1.0, "wood": 3,
     "lines": [{"text": "Mamie Hana, elle avait une moufle rouge. Comme celle-ci.", "voice": "narr", "who": "Yuki", "by": "yuki"},
               {"text": "Ce n'est rien. Une vieille histoire.", "voice": "old", "who": "Mamie Hana", "by": "hana"}],
     "actors": [Y(x=300, y=1840, scale=1.0, act="point", face="surprised"), HANA(x=790, y=1840, scale=1.0, act="scared", face="sad", flip=True, prop="mitten")], "cam": {"z": [1.05, 1.12], "y": [1150, 1150]}, "fx": ["vignette"], "sfx": [["heartbeat", 0.5]]},
    {**HUT, "barricade": True, "fire": 1.0, "wood": 3, "photo": False,
     "text": "Ses mains tremblent. Elle décroche la photo et la cache. Mais au dos, j'ai pu lire un prénom : Fuyu. En japonais, ça veut dire « hiver ».",
     "say": "Ses mains tremblent. Elle décroche la photo et la cache. Mais au dos, j'ai pu lire un prénom : Fouyou. En japonais, ça veut dire « hiver ».",
     "actors": [HANA(x=540, y=1900, scale=1.15, act="hold", face="sad")], "cam": {"z": [1.0, 1.12], "y": [1150, 1200]}, "fx": ["vignette", {"type": "question", "at": 0.6, "target": "hana"}], "sfx": [["creak", 0.2]]},
    {**HUT, "barricade": True, "fire": 1.0, "fireTo": 0.5, "wood": 3,
     "text": "Puis, au-dessus de nous, des pas. Sur le toit.",
     "actors": [Y(x=300, y=1840, scale=1.0, act="scared", face="shock"), HANA(x=790, y=1840, scale=1.0, act="scared", face="shock", flip=True)], "cam": {"z": [1.0, 1.1], "y": [1100, 900]}, "fx": ["vignette", "red"], "sfx": [["step", 0.2], ["step", 0.45], ["step", 0.7]]},
    {**HUT, "barricade": True, "fire": 0.5, "fireTo": 0.1, "wood": 3,
     "lines": [{"text": "Elle ne peut pas entrer… alors elle va éteindre le feu par la cheminée !", "voice": "old", "who": "Mamie Hana", "by": "hana"}],
     "actors": [HANA(x=540, y=1900, scale=1.12, act="point", face="shock")], "cam": {"z": [1.05, 1.15], "y": [1200, 1200]}, "fx": ["vignette", "red", "snow", "shake"], "sfx": [["wind", 0.1], ["boom", 0.5]]},
    {**HUT, "barricade": True, "fire": 0.1, "fireTo": 0.03, "wood": 3, "dark": True,
     "text": "La neige tombe dans la cheminée. Le feu siffle. Et Ken… ferme les yeux.",
     "actors": [KEN(x=540, y=1950, scale=1.2, act="sit+sleep", face="sleep")], "cam": {"z": [1.0, 1.12], "y": [1150, 1200]}, "fx": ["vignette", "red", "snow", "shake", "frost"], "sfx": [["wind", 0.05], ["heartbeat", 0.4], ["heartbeat", 0.7]]},
    {**HUT, "barricade": True, "fire": 0.03, "wood": 3,
     "text": "Tu fais quoi ? Réponds un, deux ou trois en commentaire, ou propose ta propre idée. Le choix le plus voté décide de la suite. Abonne-toi pour voir l'épisode trois !",
     "choices": ["Je sors la chasser", "Je montre la moufle", "Je réveille Ken"], "choices_at": 0.04, "choices_cta": "RÉPONDS 1, 2 OU 3 !",
     "countdown": 3, "hold": 3.2,
     "actors": [Y(x=540, y=2620, scale=1.4, act="think", face="scared")], "cam": {"z": [1.0, 1.04]}, "fx": ["vignette", "snow"], "sfx": [["tick", 0.75]]},
]}
json.dump(story, open("stories/neige2.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes", sum(len(s.get("text", "")) + sum(len(l["text"]) for l in s.get("lines", [])) for s in story["scenes"]), "caractères")
