import json
# Série interactive (12h) — nouvel arc « Perdus dans la neige », épisode 1 (moteur 2D), pour le 2026-12-23.
# Vote de fin de l'arc « L'école la nuit » (ecolenuit4, lu le 2026-12-22 au soir) : YouTube 0 commentaire (API YouTube Data v3),
# TikTok 0 commentaire (vidiq_tiktok_comment_list, crédits remboursés). Personne n'a voté -> Yuki choisit seule
# « 3 Perdus dans la neige » (dit honnêtement dans la vidéo).
# Fiction (mont Shirakami et son refuge inventés). Faits réels affirmés :
#  - la Yuki-onna (« femme des neiges ») est une vraie légende japonaise : une femme pâle en kimono blanc qui apparaît
#    dans les tempêtes de neige et dont le souffle glacé gèle les voyageurs — https://en.wikipedia.org/wiki/Yuki-onna
#  - « yuki » veut dire « neige » en japonais — https://en.wiktionary.org/wiki/雪
#  - record mondial d'épaisseur de neige mesurée : 11,82 m au mont Ibuki (Japon) en 1927 — https://en.wikipedia.org/wiki/Mount_Ibuki
Y = lambda **kw: {"id": "yuki", "style": "yuki_coat", **kw}
KEN = lambda **kw: {"id": "ken", "style": "ken_snow", **kw}
MORI = lambda **kw: {"id": "mori", "style": "guide", **kw}
MORIF = lambda **kw: {"id": "morif", "style": "guide_frozen", **kw}
HANA = lambda **kw: {"id": "hana", "style": "hana", **kw}
SNOW = {"set": "snow", "time": "dusk"}
HUT = {"set": "hut", "mitten": True}

story = {"name": "neige1", "engine": "2d", "music": "suspense", "scenes": [
    {**SNOW, "white": 0.3, "fadeIn": 0.4, "woman": [540, 1340, 0.9],
     "text": "À deux mille mètres, si tu t'endors dans la neige… tu ne te réveilles pas.",
     "badge": "ÉPISODE 1", "overlay": "PERDUS DANS\\NLA NEIGE", "overlay_red": True,
     "actors": [], "cam": {"z": [1.0, 1.15], "y": [900, 860]}, "fx": ["blizzard", "vignette"], "sfx": [["wind", 0.05]]},
    {**SNOW, "time": "day",
     "text": "Personne n'a voté… alors j'ai choisi : perdus dans la neige !",
     "actors": [Y(x=540, y=1780, scale=1.0, act="talk", face="determined")], "cam": {"z": [1.05, 1.2], "y": [1150, 1200]}, "fx": ["snow", "vignette", {"type": "exclaim", "at": 0.6}], "sfx": [["pop", 0.6]]},
    {**SNOW, "time": "day",
     "text": "Le Japon est un pays de neige : au mont Ibuki, on a mesuré onze mètres quatre-vingt-deux de neige au sol. Un record mondial.",
     "say": "Le Japon est un pays de neige : au mont Ibouki, on a mesuré onze mètres quatre-vingt-deux de neige au sol. Un record mondial.",
     "actors": [Y(x=540, y=1820, scale=1.1, act="point", face="surprised")], "cam": {"z": [1.0, 1.12], "y": [1100, 1050]}, "fx": ["snow", "vignette"], "sfx": [["whoosh", 0.1]]},
    {**SNOW, "time": "day",
     "text": "Avec Ken, on fait une randonnée en raquettes sur le mont Shirakami, avec notre guide, monsieur Mori.",
     "say": "Avec Ken, on fait une randonnée en raquettes sur le mont Chirakami, avec notre guide, monsieur Mori.",
     "actors": [MORI(x=250, y=1700, scale=0.9, act="walk", to=[330, 1680], face="happy"), Y(x=560, y=1760, scale=0.9, act="walk", to=[620, 1740], face="happy"), KEN(x=840, y=1780, scale=0.92, act="walk", to=[900, 1760], face="laugh")],
     "cam": {"z": [1.0, 1.08], "y": [1080, 1100]}, "fx": ["snow", "vignette"], "sfx": [["step", 0.3], ["step", 0.6]]},
    {**SNOW, "white": 0.2,
     "lines": [{"text": "Le blizzard arrive. On redescend au refuge. Restez collés à moi !", "voice": "deep", "who": "M. Mori", "by": "mori"}],
     "actors": [MORI(x=540, y=1850, scale=1.15, act="point", face="determined")], "cam": {"z": [1.05, 1.15], "y": [1200, 1200]}, "fx": ["blizzard", "vignette"], "sfx": [["wind", 0.1]]},
    {**SNOW, "white": 0.75,
     "text": "Dix minutes plus tard, on ne voit plus rien. Tout est blanc. Monsieur Mori a disparu.",
     "actors": [Y(x=360, y=1800, scale=1.0, act="scared", face="scared"), KEN(x=720, y=1800, scale=1.0, act="scared", face="scared", flip=True)], "cam": {"z": [1.0, 1.08], "y": [1100, 1100]}, "fx": ["blizzard", "vignette"], "sfx": [["wind", 0.0], ["heartbeat", 0.6]]},
    {**SNOW, "white": 0.5, "woman": [780, 1380, 1.6],
     "lines": [{"text": "Dans le vent, une voix de femme chante. Puis elle m'appelle.", "voice": "narr", "who": "Yuki"},
               {"text": "Yuki… Yuki… où es-tu ?", "say": "Youki… Youki… où es-tu ?", "voice": "neige", "who": "Une voix"}],
     "actors": [Y(x=300, y=1820, scale=1.05, act="idle", face="shock")], "cam": {"z": [1.0, 1.15], "x": [540, 620], "y": [1100, 1050]}, "fx": ["blizzard", "vignette"], "sfx": [["wind", 0.2], ["heartbeat", 0.7]]},
    {**SNOW, "white": 0.45,
     "lines": [{"text": "Attends… Qui connaît ton prénom, ici ?", "voice": "mid", "who": "Ken", "by": "ken"}],
     "actors": [Y(x=300, y=1800, scale=1.0, act="idle", face="scared"), KEN(x=760, y=1800, scale=1.02, act="talk", face="scared", flip=True)], "cam": {"z": [1.05, 1.12], "y": [1150, 1150]}, "fx": ["blizzard", "vignette", {"type": "question", "at": 0.5, "target": "ken"}], "sfx": []},
    {**SNOW, "white": 0.3,
     "text": "Là ! Notre guide est assis dans la neige. Il dort… et il est couvert de givre.",
     "actors": [MORIF(x=560, y=1780, scale=1.0, act="sit+sleep", face="sleep"), Y(x=180, y=1860, scale=1.0, act="shock", face="shock")], "cam": {"z": [1.0, 1.15], "x": [540, 520], "y": [1150, 1200]}, "fx": ["snow", "vignette", "frost"], "sfx": [["boom", 0.2], ["heartbeat", 0.6]]},
    {**SNOW, "white": 0.2,
     "lines": [{"text": "Il respire encore, mais il est froid comme une statue de glace. Impossible de le réveiller.", "voice": "narr", "who": "Yuki"}],
     "actors": [MORIF(x=540, y=2000, scale=1.5, act="sit+sleep", face="sleep")], "cam": {"z": [1.0, 1.08], "y": [1250, 1250]}, "fx": ["snow", "vignette", "frost"], "sfx": [["heartbeat", 0.3]]},
    {**SNOW, "time": "night", "white": 0, "prints": True,
     "text": "Autour de lui, des traces de pieds nus. Elles s'arrêtent… au milieu de la neige.",
     "actors": [], "cam": {"z": [1.0, 1.4], "x": [540, 420], "y": [1300, 1550]}, "fx": ["snow", "vignette", "red"], "sfx": [["creak", 0.3], ["heartbeat", 0.7]]},
    {**SNOW, "time": "night", "hut": True, "white": 0.2,
     "text": "Une lumière ! Un refuge en bois. On court frapper à la porte.",
     "actors": [Y(x=300, y=1800, scale=0.9, act="run", to=[560, 1560], face="determined"), KEN(x=520, y=1840, scale=0.92, act="run", to=[700, 1600], face="scared")], "cam": {"z": [1.0, 1.1], "y": [1100, 1050]}, "fx": ["snow", "vignette"], "sfx": [["step", 0.2], ["step", 0.4], ["knock", 0.8]]},
    {**HUT,
     "lines": [{"text": "Entrez, vite ! Près du feu ! Tant que le feu brûle, elle ne peut pas entrer.", "voice": "old", "who": "Mamie Hana", "by": "hana"}],
     "actors": [HANA(x=780, y=1800, scale=0.95, act="beckon", face="scared", flip=True), Y(x=200, y=1840, scale=0.95, act="walk", to=[330, 1820], face="scared"), KEN(x=60, y=1860, scale=0.97, act="walk", to=[150, 1850], face="scared")],
     "cam": {"z": [1.0, 1.05], "y": [1150, 1150]}, "fx": ["vignette"], "sfx": [["door", 0.1], ["crackle", 0.4]]},
    {**HUT,
     "lines": [{"text": "Qui ça, elle ?", "voice": "narr", "who": "Yuki", "by": "yuki"},
               {"text": "C'est la Yuki-onna. La femme des neiges.", "say": "C'est la Youki-onna. La femme des neiges.", "voice": "old", "who": "Mamie Hana", "by": "hana"}],
     "actors": [Y(x=280, y=1820, scale=1.0, act="talk", face="scared"), HANA(x=800, y=1800, scale=1.0, act="talk", face="sad", flip=True)], "cam": {"z": [1.05, 1.15], "y": [1150, 1150]}, "fx": ["vignette"], "sfx": [["crackle", 0.2], ["wind", 0.6]]},
    {**SNOW, "time": "night", "white": 0.15,
     "text": "C'est une vraie légende japonaise : une femme pâle en kimono blanc, qui apparaît dans les tempêtes. Son souffle glacé gèle les voyageurs.",
     "actors": [{"id": "onna", "style": "yukionna", "x": 540, "y": 1820, "scale": 1.0, "act": "idle", "face": "neutral", "opacity": 0.9}], "cam": {"z": [1.0, 1.12], "y": [1150, 1100]}, "fx": ["blizzard", "vignette"], "sfx": [["wind", 0.1], ["bell_far", 0.6]]},
    {**HUT,
     "lines": [{"text": "Yuki, en japonais, ça veut dire « neige ». Elle a ton prénom !", "voice": "mid", "who": "Ken", "by": "ken"}],
     "actors": [KEN(x=280, y=1820, scale=1.0, act="talk", face="laugh"), Y(x=760, y=1820, scale=1.0, act="idle", face="sad", flip=True)], "cam": {"z": [1.05, 1.12], "y": [1150, 1150]}, "fx": ["vignette"], "sfx": [["crackle", 0.4]]},
    {**HUT,
     "text": "Au-dessus de la cheminée, une vieille photo : hiver 1946. Une femme, une petite fille… et une seule moufle rouge, accrochée là.",
     "actors": [], "cam": {"z": [1.0, 1.9], "x": [540, 590], "y": [960, 860]}, "fx": ["vignette"], "sfx": [["crackle", 0.2], ["heartbeat", 0.7]]},
    {**HUT, "knock": True,
     "lines": [{"text": "Ouvrez… c'est moi, Mori… J'ai si froid…", "voice": "deep", "who": "Derrière la porte"}],
     "actors": [Y(x=560, y=1820, scale=1.0, act="idle", face="shock"), KEN(x=820, y=1820, scale=1.0, act="idle", face="surprised", flip=True)], "cam": {"z": [1.0, 1.08], "x": [480, 480], "y": [1150, 1150]}, "fx": ["vignette"], "sfx": [["knock", 0.0], ["wind", 0.5]]},
    {**HUT, "knock": True,
     "lines": [{"text": "N'ouvrez pas ! Votre guide est gelé dehors. Elle imite la voix des gens qu'on aime.", "voice": "old", "who": "Mamie Hana", "by": "hana"}],
     "actors": [HANA(x=540, y=1880, scale=1.12, act="point", face="angry")], "cam": {"z": [1.05, 1.15], "y": [1200, 1200]}, "fx": ["vignette", "red"], "sfx": [["knock", 0.5]]},
    {**HUT, "wood": 1, "fire": 1, "fireTo": 0.6,
     "lines": [{"text": "Et il ne reste qu'une bûche. Le bois est dans la remise… dehors.", "voice": "old", "who": "Mamie Hana", "by": "hana"}],
     "actors": [HANA(x=780, y=1820, scale=1.0, act="hold", prop="wood", face="sad", flip=True), Y(x=260, y=1820, scale=1.0, act="idle", face="scared")], "cam": {"z": [1.0, 1.08], "y": [1150, 1150]}, "fx": ["vignette"], "sfx": [["crackle", 0.3]]},
    {**HUT, "face": [0.15], "frost": [0.0, 0.22], "fire": 0.6, "fireTo": 0.4,
     "lines": [{"text": "À la fenêtre, un visage blanc. Des yeux bleus comme la glace.", "voice": "narr", "who": "Yuki"},
               {"text": "Yuki… ma fille… viens avec moi…", "voice": "neige", "who": "La femme des neiges"}],
     "actors": [], "cam": {"z": [1.0, 1.8], "x": [540, 960], "y": [960, 640]}, "fx": ["vignette"], "sfx": [["boom", 0.12], ["heartbeat", 0.6], ["heartbeat", 0.8]]},
    {**HUT, "open": True, "fire": 0.4, "fireTo": 0.08, "wood": 1,
     "text": "Brrraaam ! Une rafale arrache la porte. La neige entre. Le feu va mourir !",
     "actors": [Y(x=560, y=1840, scale=1.0, act="cower", face="shock"), KEN(x=820, y=1840, scale=1.0, act="cower", face="scared", flip=True), HANA(x=980, y=1800, scale=0.9, act="scared", face="scared", flip=True)],
     "cam": {"z": [1.0, 1.08], "y": [1150, 1150]}, "fx": ["vignette", "red", "shake", "blizzard"], "sfx": [["boom", 0.05], ["wind", 0.1], ["heartbeat", 0.7]]},
    {**HUT, "open": True, "fire": 0.08, "wood": 1,
     "text": "Tu fais quoi ? Réponds un, deux ou trois en commentaire, ou propose ta propre idée. Le choix le plus voté décide de la suite. Abonne-toi pour voir l'épisode deux !",
     "choices": ["Je cours à la remise", "On brûle les chaises", "Je lui réponds"], "choices_at": 0.04, "choices_cta": "RÉPONDS 1, 2 OU 3 !",
     "countdown": 3, "hold": 3.2,
     "actors": [Y(x=540, y=2620, scale=1.4, act="think", face="scared")], "cam": {"z": [1.0, 1.04]}, "fx": ["vignette", "snow"], "sfx": [["tick", 0.75]]},
]}
json.dump(story, open("stories/neige1.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes", sum(len(s.get("text", "")) + sum(len(l["text"]) for l in s.get("lines", [])) for s in story["scenes"]), "caractères")
