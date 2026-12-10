import json
# Série interactive (12h) « La gare qui n'existe pas » — épisode 3 (moteur 2D), pour le 2026-12-11.
# Commentaires de l'épisode 2 lus le 2026-12-10 au soir : TikTok 0 commentaire, YouTube 0 commentaire -> personne n'a voté,
# Yuki choisit seule l'option la plus prenante : « 2 Je sors dans le tunnel » (dit honnêtement dans la vidéo).
# Clin d'œil (non affirmé) à la légende Internet de la « gare de Kisaragi » (fil 2channel de janvier 2004) : la narratrice y marchait
# le long des voies, entendait des tambours, passait un tunnel, puis un homme lui proposait de la raccompagner en voiture et roulait vers
# les montagnes. Ici tout est fiction : aucun fait réel affirmé dans la vidéo.
Y = lambda **kw: {"id": "yuki", "style": "yuki_coat", **kw}
OLD = lambda **kw: {"id": "vieux", "style": "oldman", **kw}
SH = lambda **kw: {"id": "ombre", "style": "shadow", **kw}
DRV = lambda **kw: {"id": "chauffeur", "style": "man", **kw}
YC = lambda **kw: Y(x=780, y=1430, scale=0.85, act="sit", **kw)
DC = lambda **kw: DRV(x=300, y=1430, scale=0.85, act="sit", **kw)

story = {"name": "kisaragi3", "engine": "2d", "music": "suspense", "scenes": [
    {"set": "tunnel", "flicker": True, "light": False, "fadeIn": 0.3,
     "text": "Je saute du train… en plein dans le noir.",
     "badge": "ÉPISODE 3", "actors": [Y(x=540, y=1620, scale=0.8, act="cower", face="scared")], "cam": {"z": [1.3, 1.05], "y": [1250, 1150]}, "fx": ["vignette", "shake"], "sfx": [["boom", 0.1], ["heartbeat", 0.5]]},
    {"set": "train", "flicker": True, "trainSign": "？？？",
     "text": "Précédemment : la voix de maman a changé, le train s'est arrêté en plein tunnel, et toutes les portes se sont ouvertes.",
     "actors": [Y(x=540, y=1560, scale=0.95, act="phone", prop="phone", face="scared")], "cam": {"z": [1.0, 1.12], "y": [960, 900]}, "fx": ["vignette", "dark"], "sfx": [["static", 0.2]]},
    {"set": "train_side", "doors": "open",
     "text": "Cette fois, personne n'a voté… alors j'ai choisi seule : je sors dans le tunnel !",
     "actors": [Y(x=540, y=1650, scale=0.9, act="point", face="determined")], "cam": {"z": [1.0, 1.1], "y": [1000, 980]}, "fx": ["vignette"], "sfx": [["pop", 0.1], ["door", 0.6]]},
    {"set": "tunnel", "light": False,
     "text": "J'allume la lampe de mon téléphone. Les rails s'enfoncent dans le noir.",
     "actors": [Y(x=540, y=1800, scale=1.0, act="hold", prop="flashlight", face="scared")], "cam": {"z": [1.0, 1.15], "y": [1300, 1350]}, "fx": ["vignette"], "sfx": [["click", 0.1], ["creak", 0.6]]},
    {"set": "tunnel", "light": False,
     "text": "La silhouette aux yeux rouges ? Disparue. Mais derrière moi… des pas.",
     "actors": [Y(x=540, y=1800, scale=1.0, act="hold", prop="flashlight", face="scared", face2="shock", faceAt=0.6)], "cam": {"z": [1.15, 1.35], "y": [1250, 1200]},
     "fx": ["vignette", {"type": "eyes", "at": 0.6, "pos": [[220, 1100]]}, {"type": "exclaim", "at": 0.6}], "sfx": [["step", 0.55], ["step", 0.7], ["step", 0.85]]},
    {"set": "tunnel", "flicker": True,
     "text": "Je cours vers la petite lumière, au bout du tunnel. Sans me retourner.",
     "actors": [Y(x=540, y=1950, scale=1.0, to=[540, 1650], act="run_scared", face="scared")], "cam": {"z": [1.0, 1.1], "y": [1250, 1200]}, "fx": ["vignette", "shake"], "sfx": [["heartbeat", 0.1], ["heartbeat", 0.4], ["heartbeat", 0.7]]},
    {"set": "tracks", "tunnel": True,
     "text": "Dehors, des montagnes. La lune. Et au loin… des tambours.",
     "actors": [Y(x=540, y=1700, scale=0.9, act="idle", face="scared")], "cam": {"z": [1.2, 1.0], "y": [1100, 1000]}, "fx": ["vignette"], "sfx": [["drum", 0.3], ["drum", 0.55], ["drum", 0.8]]},
    {"set": "tracks", "tunnel": True,
     "text": "Au milieu des rails, quelqu'un m'attend. Le vieil homme de la gare ! Comment est-il arrivé avant moi ?",
     "actors": [OLD(x=760, y=1620, scale=0.85, act="idle", face="neutral"), Y(x=280, y=1720, scale=0.9, act="shock", face="shock")], "cam": {"z": [1.0, 1.1], "y": [1050, 1050]}, "fx": ["vignette", {"type": "exclaim", "at": 0.35}], "sfx": [["boom", 0.35]]},
    {"set": "tracks", "tunnel": True,
     "lines": [{"text": "Écoute-moi bien, petite. Ne monte dans aucune voiture.", "voice": "oldman", "who": "Le vieil homme", "by": "vieux"}],
     "actors": [OLD(x=540, y=1700, scale=1.05, act="point", face="neutral")], "cam": {"z": [1.1, 1.35], "y": [1100, 1050]}, "fx": ["vignette"], "sfx": [["bell_far", 0.2]]},
    {"set": "tracks", "tunnel": True,
     "text": "Je cligne des yeux… et il n'y a plus personne.",
     "actors": [Y(x=540, y=1700, scale=0.9, act="think", face="scared")], "cam": {"z": [1.0, 1.15], "y": [1050, 1000]}, "fx": ["vignette", {"type": "flash", "at": 0.25}, {"type": "question", "at": 0.5}], "sfx": [["whoosh", 0.25]]},
    {"set": "phone", "call": True, "bars": 2, "caller": "Papa", "status": "En ligne",
     "lines": [{"text": "Yuki ! La police ne trouve aucune gare de ce nom. Où es-tu ?", "voice": "deep", "who": "Papa"}],
     "actors": [], "cam": {"z": [1.0, 1.12]}, "fx": ["vignette"], "sfx": [["static", 0.05]]},
    {"set": "tracks", "tunnel": True,
     "lines": [{"text": "Je suis sortie d'un tunnel. Je vois des montagnes.", "voice": "narr", "who": "Yuki"}],
     "actors": [Y(x=540, y=1700, scale=1.0, act="phone", prop="phone", face="scared")], "cam": {"z": [1.2, 1.35], "y": [1050, 1000]}, "fx": ["vignette"]},
    {"set": "phone", "call": True, "bars": 1, "caller": "Papa", "status": "En ligne",
     "lines": [{"text": "Reste près des rails. On arrive.", "voice": "deep", "who": "Papa"}],
     "actors": [], "cam": {"z": [1.1, 1.0]}, "fx": ["vignette"], "sfx": [["static", 0.7]]},
    {"set": "tracks", "headlights": True, "lanterns": False,
     "text": "Soudain, des phares. Une voiture s'arrête juste à côté de la voie.",
     "actors": [Y(x=420, y=1700, scale=0.9, act="shock", face="surprised", flip=True)], "cam": {"z": [1.0, 1.1], "x": [540, 600], "y": [1100, 1100]}, "fx": ["vignette", {"type": "flash", "at": 0.3}], "sfx": [["horn", 0.25]]},
    {"set": "tracks", "headlights": True, "lanterns": False,
     "lines": [{"text": "Monte, Yuki. C'est ton papa qui m'envoie.", "voice": "mid", "who": "Le chauffeur", "by": "chauffeur"}],
     "actors": [DRV(x=760, y=1700, scale=0.95, act="beckon", face="happy")], "cam": {"z": [1.15, 1.35], "x": [700, 720], "y": [1150, 1100]}, "fx": ["vignette"]},
    {"set": "tracks", "headlights": True, "lanterns": False,
     "text": "Il connaît mon prénom. Papa a dit : on arrive. Alors… je monte.",
     "actors": [DRV(x=820, y=1700, scale=0.9, act="idle", face="happy"), Y(x=360, y=1700, scale=0.9, act="think", face="think", to=[640, 1700], move=[0.55, 1])], "cam": {"z": [1.0, 1.1], "y": [1050, 1050]}, "fx": ["vignette"], "sfx": [["door", 0.9]]},
    {"set": "car", "clock": "00:00",
     "text": "La voiture démarre. Le chauffeur ne dit plus un seul mot.",
     "actors": [DC(face="neutral"), YC(face="neutral")], "cam": {"z": [1.0, 1.08], "y": [960, 1000]}, "fx": ["vignette"], "sfx": [["engine", 0.05]]},
    {"set": "car", "clock": "00:00",
     "text": "Un panneau : gare, à gauche. Il tourne à droite… vers les montagnes.",
     "actors": [DC(face="neutral"), YC(face="surprised", face2="scared", faceAt=0.6)], "cam": {"z": [1.05, 1.2], "x": [540, 700], "y": [1000, 950]}, "fx": ["vignette", {"type": "question", "at": 0.6}], "sfx": [["creak", 0.6]]},
    {"set": "phone", "call": True, "bars": 1, "caller": "Papa", "status": "En ligne",
     "lines": [{"text": "Papa… tu m'as envoyé un chauffeur ?", "voice": "whisper", "who": "Yuki"},
               {"text": "Un chauffeur ? Quel chauffeur ? Yuki, sors de cette voiture !", "voice": "deep", "who": "Papa"}],
     "actors": [], "cam": {"z": [1.0, 1.2]}, "fx": ["vignette", {"type": "red", "at": 0.45}], "sfx": [["heartbeat", 0.3], ["boom", 0.5]]},
    {"set": "car", "clock": "00:00", "locked": True,
     "text": "Je tire la poignée. Verrouillée.",
     "actors": [DC(face="neutral"), YC(face="shock")], "cam": {"z": [1.2, 1.45], "x": [700, 780], "y": [1050, 1050]}, "fx": ["vignette", {"type": "sweat"}], "sfx": [["click", 0.3], ["click", 0.55]]},
    {"set": "car", "clock": "00:00", "locked": True, "mirrorEyes": True,
     "lines": [{"text": "On est bientôt arrivés, Yuki.", "voice": "mechant", "who": "Le chauffeur", "by": "chauffeur"}],
     "overlay": "PIÉGÉE !", "overlay_red": True,
     "actors": [DC(face="angry"), YC(face="scared")], "cam": {"z": [1.0, 1.25], "y": [960, 1000]}, "fx": ["red", "shake"], "sfx": [["boom", 0.1], ["heartbeat", 0.4], ["heartbeat", 0.7]]},
    {"set": "car", "clock": "00:00", "locked": True, "mirrorEyes": True, "closeup": True,
     "text": "Alors… tu fais quoi ? Réponds un, deux ou trois en commentaire, ou propose ta propre idée. Le choix le plus voté décide de la suite. Abonne-toi pour voir l'épisode quatre !",
     "choices": ["Je saute en marche", "J'envoie ma position", "Je fais comme si de rien"], "choices_at": 0.04, "choices_cta": "RÉPONDS 1, 2 OU 3 !",
     "countdown": 3, "hold": 3.2,
     "actors": [Y(x=540, y=2620, scale=1.4, act="phone", prop="phone", face="scared")], "cam": {"z": [1.0, 1.04]}, "fx": ["vignette"], "sfx": [["heartbeat", 0.1], ["heartbeat", 0.45], ["tick", 0.75]]},
]}
json.dump(story, open("stories/kisaragi3.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes", sum(len(s.get("text", "")) + sum(len(l["text"]) for l in s.get("lines", [])) for s in story["scenes"]), "caractères")
