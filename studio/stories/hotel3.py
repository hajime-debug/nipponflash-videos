import json
# Série interactive (12h) — arc « L'hôtel hanté », épisode 3 (moteur 2D), pour le 2026-12-16. Avant-dernier épisode (final prévu en ép. 4).
# Commentaires de l'épisode 2 lus le 2026-12-15 au soir : TikTok 0 commentaire (5 crédits remboursés) ;
# YouTube (API YouTube Data, gratuit) 1 commentaire : « 1 » -> gagnant : 1 Je crie : cours, Mika ! (1 vote).
# Aucune autre idée ou théorie proposée dans les commentaires.
# Fiction pure (hôtel Tsubaki inventé) : aucun fait réel affirmé dans cet épisode.
# Indices de la vérité cachée semés ici : le double ne connaît pas les souvenirs secrets ; il ne passe pas une porte claquée trois fois ;
# l'escalier ramène toujours au 4e ; lettre de 1994 : rendre la clé 444 au comptoir, sortir avant l'aube.
Y = lambda **kw: {"id": "yuki", "style": "yuki_coat", **kw}
FAKE = lambda **kw: {"id": "fakeyuki", "style": "yuki_coat", **kw}   # le double de Yuki (voix creepy)
MIKA = lambda **kw: {"id": "mika", "style": "mika", **kw}
REC = lambda **kw: {"id": "recep", "style": "man", **kw}
LOB = {"set": "lobby", "clock": "05:12", "clockStopped": True}
COR = {"set": "corridor", "floor": "4", "nums": ["441", "442", "443", "444"]}
R443 = {"set": "hotel_room", "roomNo": "443", "clock": "05:12"}
STA = {"set": "stairs"}

story = {"name": "hotel3", "engine": "2d", "music": "suspense", "scenes": [
    {**COR, "flicker": True,
     "text": "Deux Yuki. Une seule est la vraie. Et Mika doit choisir… maintenant.",
     "badge": "ÉPISODE 3",
     "actors": [FAKE(x=640, y=1300, scale=0.55, act="idle", face="happy"), MIKA(x=430, y=1180, scale=0.42, act="cower", face="scared")],
     "cam": {"z": [1.1, 1.35], "x": [540, 540], "y": [1000, 950]}, "fx": ["vignette", "dark", "red"], "sfx": [["heartbeat", 0.2], ["heartbeat", 0.5]]},
    {"set": "hotel_ext", "lit": [[3, 2]], "eyes4": True,
     "text": "Précédemment : au quatrième étage, mon double attendait Mika… avec mon visage.",
     "actors": [], "cam": {"z": [1.0, 1.12], "y": [900, 860]}, "fx": ["rain", "vignette", {"type": "lightning", "at": 0.3}], "sfx": [["thunder", 0.3]]},
    {**COR,
     "text": "Vous avez choisi : je crie « Cours, Mika ! »",
     "actors": [Y(x=540, y=1800, scale=1.05, act="talk", face="determined")], "cam": {"z": [1.05, 1.2], "y": [1100, 1050]}, "fx": ["vignette", {"type": "exclaim", "at": 0.3}], "sfx": [["pop", 0.1]]},
    {**COR, "flicker": True,
     "lines": [{"text": "Cours, Mika ! C'est un piège !", "voice": "narr", "who": "Yuki", "by": "yuki"}],
     "actors": [Y(x=360, y=2000, scale=1.2, act="point", face="angry")], "cam": {"z": [1.0, 1.1], "y": [1050, 1050]}, "fx": ["vignette", "shake"], "sfx": []},
    {**COR, "flicker": True,
     "lines": [{"text": "Cours, Mika ! C'est un piège !", "voice": "creepy", "who": "L'autre Yuki", "by": "fakeyuki"}],
     "actors": [FAKE(x=600, y=1550, scale=0.8, act="point", face="happy", flip=True)], "cam": {"z": [1.15, 1.35], "x": [580, 580], "y": [1000, 950]}, "fx": ["vignette", "dark", "red"], "sfx": [["static", 0.05]]},
    {**COR,
     "text": "Les mêmes mots. La même voix. Mika ne sait plus qui croire.",
     "actors": [MIKA(x=540, y=1700, scale=0.85, act="scared", face="scared")], "cam": {"z": [1.1, 1.25], "y": [1050, 1050]}, "fx": ["vignette", {"type": "question", "at": 0.4, "target": "mika"}], "sfx": [["heartbeat", 0.3]]},
    {**COR,
     "lines": [{"text": "Stop ! Si tu es la vraie Yuki… qu'est-ce qu'on a enterré sous le toboggan, en CM2 ?", "voice": "high", "who": "Mika", "by": "mika"}],
     "actors": [MIKA(x=540, y=1700, scale=0.9, act="point", face="determined")], "cam": {"z": [1.1, 1.25], "y": [1050, 1000]}, "fx": ["vignette"], "sfx": []},
    {**COR, "flicker": True,
     "text": "L'autre moi ouvre la bouche… et rien ne sort. Son sourire se fige. Elle ne sait pas.",
     "actors": [FAKE(x=540, y=1800, scale=1.05, act="idle", face="happy", face2="neutral", faceAt=0.5)], "cam": {"z": [1.15, 1.45], "y": [1050, 950]}, "fx": ["vignette", "dark"], "sfx": [["static", 0.4]]},
    {**COR,
     "lines": [{"text": "Notre boîte à secrets ! Avec le porte-clés en forme de chat !", "voice": "narr", "who": "Yuki", "by": "yuki"}],
     "actors": [Y(x=540, y=1800, scale=1.05, act="cheer", face="happy")], "cam": {"z": [1.05, 1.2], "y": [1100, 1050]}, "fx": ["vignette", {"type": "exclaim", "at": 0.2}], "sfx": [["ding", 0.15]]},
    {**COR,
     "text": "Mika fonce vers moi. Je lui attrape la main, et on court vers l'escalier de service.",
     "actors": [MIKA(x=760, y=1750, scale=0.85, act="run", to=[420, 1750], face="scared", flip=True), Y(x=300, y=1750, scale=0.85, act="run", to=[120, 1750], face="determined", flip=True)],
     "cam": {"z": [1.0, 1.05], "y": [1050, 1050]}, "fx": ["vignette"], "sfx": [["step", 0.2], ["step", 0.35], ["step", 0.5], ["door", 0.85]]},
    {**STA, "floor": "3", "flicker": True,
     "text": "On dévale les marches. Troisième étage. Deuxième. Premier…",
     "actors": [Y(x=380, y=1700, scale=0.85, act="run", to=[820, 1830], face="determined"), MIKA(x=180, y=1700, scale=0.85, act="run", to=[620, 1780], face="scared")],
     "cam": {"z": [1.0, 1.05], "y": [1000, 1000]}, "fx": ["vignette"], "sfx": [["step", 0.15], ["step", 0.3], ["step", 0.45], ["step", 0.6], ["step", 0.75]]},
    {**STA, "floor": "4", "flicker": True,
     "text": "Et sur le mur, en grosses lettres rouges… quatre. Encore le quatrième étage.",
     "actors": [Y(x=640, y=1800, scale=1.0, act="shock", face="shock", flip=True)], "cam": {"z": [1.05, 1.25], "x": [470, 450], "y": [950, 880]}, "fx": ["vignette", "red", {"type": "shake", "at": 0.6}], "sfx": [["boom", 0.6]]},
    {**STA, "floor": "4", "dark": True,
     "lines": [{"text": "On tourne en rond ! Cet hôtel ne veut pas nous laisser partir !", "voice": "high", "who": "Mika", "by": "mika"}],
     "actors": [MIKA(x=700, y=1800, scale=1.05, act="cry", face="cry", flip=True)], "cam": {"z": [1.1, 1.25], "x": [640, 640], "y": [1100, 1050]}, "fx": ["vignette"], "sfx": []},
    {**STA, "floor": "4", "dark": True,
     "text": "Au-dessus, des pas lents. Mon double descend.",
     "actors": [Y(x=820, y=1850, scale=0.95, act="scared", face="scared", flip=True), MIKA(x=600, y=1800, scale=0.95, act="cower", face="scared")],
     "cam": {"z": [1.0, 1.1], "x": [600, 600], "y": [1100, 1100]}, "fx": ["vignette", "red"], "sfx": [["step", 0.2], ["step", 0.45], ["step", 0.7]]},
    {**R443, "knock": True,
     "text": "On se jette dans la chambre 443. Mika claque la porte. Une fois. Deux fois. Trois fois.",
     "actors": [MIKA(x=430, y=1720, scale=1.0, act="hold", face="determined", flip=True), Y(x=760, y=1720, scale=1.0, act="scared", face="scared", flip=True)],
     "cam": {"z": [1.0, 1.12], "x": [520, 480], "y": [1050, 1050]}, "fx": ["vignette", "shake"], "sfx": [["door", 0.35], ["door", 0.55], ["door", 0.75]]},
    {**R443, "handle": True, "under": True,
     "text": "La poignée tourne… puis s'arrête net. Mon double reste derrière la porte. Il ne peut pas entrer.",
     "actors": [Y(x=640, y=1720, scale=1.0, act="cower", face="scared", flip=True)], "cam": {"z": [1.1, 1.3], "x": [400, 340], "y": [1050, 1050]}, "fx": ["vignette", "dark"], "sfx": [["creak", 0.2], ["heartbeat", 0.6]]},
    {**R443,
     "lines": [{"text": "Trois fois… Il ne passe pas une porte claquée trois fois !", "voice": "narr", "who": "Yuki", "by": "yuki"}],
     "actors": [Y(x=560, y=1720, scale=1.05, act="think", face="think")], "cam": {"z": [1.05, 1.2], "y": [1100, 1100]}, "fx": ["vignette", {"type": "exclaim", "at": 0.3}], "sfx": [["ding", 0.2]]},
    {"set": "note", "noteTitle": "CLIENT DE LA 443 – 1994", "redLast": True,
     "noteItems": ["1. Le double ne connaît\\npas nos souvenirs.", "2. Il ne passe pas une\\nporte claquée 3 fois.", "3. Rendez la clé 444\\nau comptoir.", "4. Sortez avant l'aube,\\nsans…"],
     "text": "Sur le bureau, une lettre de 1994 : comment s'échapper. Mais la dernière ligne est déchirée.",
     "actors": [], "cam": {"z": [1.0, 1.1], "y": [1000, 1150]}, "fx": ["vignette", {"type": "red", "at": 0.7}], "sfx": [["scratch", 0.1], ["boom", 0.75]]},
    {**R443,
     "lines": [{"text": "La clé 444 ! Yuki, tu l'as encore ?", "voice": "high", "who": "Mika", "by": "mika"},
               {"text": "Oui, dans ma poche !", "voice": "narr", "who": "Yuki", "by": "yuki"}],
     "actors": [MIKA(x=380, y=1720, scale=0.95, act="talk", face="surprised"), Y(x=760, y=1720, scale=0.95, act="hold", prop="key", face="determined", flip=True)],
     "cam": {"z": [1.0, 1.1], "y": [1100, 1100]}, "fx": ["vignette"], "sfx": [["click", 0.8]]},
    {"set": "phone", "bars": 0, "clock": "05:12", "caller": "Réception", "status": "Appel entrant…", "call": True, "glitch": True,
     "text": "Cinq heures douze. Le soleil se lève à six heures. Et le téléphone de la chambre se met à sonner.",
     "actors": [], "cam": {"z": [1.0, 1.15]}, "fx": ["vignette", "shake"], "sfx": [["ding", 0.4], ["ding", 0.65], ["ding", 0.9]]},
    {**LOB, "flicker": True,
     "lines": [{"text": "Vous avez lu la lettre de la 443 ? Son auteur n'est jamais sorti, lui. Ne bougez pas. Je monte.", "voice": "mechant", "who": "Le réceptionniste", "by": "recep"}],
     "actors": [REC(x=540, y=1650, scale=1.1, act="phone", prop="phone", face="laugh")], "cam": {"z": [1.2, 1.4], "y": [1000, 950]}, "fx": ["vignette", "red"], "sfx": [["static", 0.05], ["heartbeat", 0.8]]},
    {**R443, "handle": True,
     "text": "Ding. L'ascenseur. Puis une clé tourne dans la serrure.",
     "actors": [Y(x=600, y=1720, scale=1.0, act="scared", face="scared", flip=True), MIKA(x=790, y=1720, scale=0.95, act="cower", face="scared", flip=True)],
     "cam": {"z": [1.05, 1.2], "x": [500, 470], "y": [1050, 1050]}, "fx": ["vignette", "dark"], "sfx": [["ding", 0.1], ["click", 0.55], ["creak", 0.75]]},
    {**R443,
     "lines": [{"text": "La clé 444, mademoiselle. Donnez-la-moi… et votre amie pourra partir.", "voice": "mechant", "who": "Le réceptionniste", "by": "recep"}],
     "actors": [REC(x=260, y=1720, scale=1.05, act="beckon", face="happy"), Y(x=800, y=1720, scale=0.95, act="hold", prop="key", face="scared", flip=True)],
     "cam": {"z": [1.1, 1.3], "x": [500, 480], "y": [1050, 1000]}, "fx": ["vignette", "red", "shake"], "sfx": [["heartbeat", 0.3], ["heartbeat", 0.6], ["boom", 0.9]]},
    {**R443,
     "text": "Tu fais quoi ? Réponds un, deux ou trois en commentaire, ou propose ta propre idée. Le choix le plus voté décide de la suite. Le prochain épisode est le dernier : ton choix décide de la fin ! Abonne-toi pour voir l'épisode quatre !",
     "choices": ["Je fonce au comptoir", "Je lui donne la clé", "Je jette la clé"], "choices_at": 0.04, "choices_cta": "RÉPONDS 1, 2 OU 3 !",
     "countdown": 3, "hold": 3.2,
     "actors": [Y(x=540, y=2620, scale=1.4, act="hold", prop="key", face="scared")], "cam": {"z": [1.0, 1.04]}, "fx": ["vignette"], "sfx": [["tick", 0.75]]},
]}
json.dump(story, open("stories/hotel3.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes", sum(len(s.get("text", "")) + sum(len(l["text"]) for l in s.get("lines", [])) for s in story["scenes"]), "caractères")
