import json
# Série interactive (12h) « La gare qui n'existe pas » — épisode 1/4 (moteur 2D).
# Inspirée de la légende Internet japonaise de la « gare de Kisaragi » (きさらぎ駅), née en 2004 sur le forum 2channel :
# une passagère racontait en direct être arrivée dans une gare introuvable sur les cartes. (Histoire de fiction, aucun fait affirmé.)
Y = lambda **kw: {"id": "yuki", "style": "yuki_coat", **kw}
OLD = lambda **kw: {"id": "vieux", "style": "oldman", **kw}

story = {"name": "kisaragi1", "engine": "2d", "music": "suspense", "scenes": [
    {"set": "platform", "flicker": True, "text": "Si tu te trompes, Yuki ne rentrera jamais chez elle. Et c'est toi qui décides.",
     "badge": "ÉPISODE 1", "overlay": "LA GARE QUI\\NN'EXISTE PAS", "overlay_red": True, "fadeIn": 0.6,
     "actors": [], "cam": {"z": [1.35, 1.0], "y": [640, 900]}, "fx": ["vignette"], "sfx": [["boom", 0.05], ["bell_far", 0.5]]},
    {"set": "train", "text": "Il est minuit. Je prends le dernier train pour rentrer… et je m'endors.",
     "actors": [Y(x=540, y=1180, act="sit+sleep", face="sleep")], "cam": {"z": [1.0, 1.15], "y": [900, 820]}, "fx": [{"type": "zzz"}], "sfx": [["tick", 0.2]]},
    {"set": "train", "flicker": True, "text": "Quand je me réveille, le wagon est vide. Complètement vide.",
     "actors": [Y(x=540, y=1180, act="sit+sleep", face="sleep", act2="sit+shock", act2At=0.3, face2="surprised", faceAt=0.3)],
     "cam": {"z": [1.1, 1.0]}, "fx": [{"type": "exclaim", "at": 0.3}], "sfx": [["gasp", 0.3], ["creak", 0.55]]},
    {"set": "train", "flicker": True, "text": "Mon téléphone : aucun réseau. Et l'heure ne bouge plus. Minuit, toujours.",
     "actors": [Y(x=540, y=1180, act="sit+phone", prop="phone", face="scared")], "cam": {"z": [1.15, 1.3], "x": [600, 620], "y": [760, 740]}, "fx": ["vignette", {"type": "sweat"}], "sfx": [["static", 0.3]]},
    {"set": "train", "flicker": True, "stopped": False, "text": "Par la fenêtre, plus aucune lumière. Pas une maison, pas une route. Rien que le noir.",
     "actors": [Y(x=700, y=1560, scale=0.9, act="scared", face="scared", flip=True)], "cam": {"z": [1.0, 1.1], "x": [540, 600]}, "fx": ["vignette", "dark"], "sfx": [["creak", 0.2], ["heartbeat", 0.6]]},
    {"set": "train_side", "doors": "opening", "text": "Le train s'arrête. Les portes s'ouvrent… sur une gare que je n'ai jamais vue.",
     "actors": [], "cam": {"z": [1.0, 1.08]}, "fx": ["vignette"], "sfx": [["door", 0.2], ["creak", 0.25]]},
    {"set": "platform", "lines": [{"text": "Kisaragi ? Cette gare n'existe sur aucune carte…", "say": "Kissaragui ? Cette gare n'existe sur aucune carte…", "voice": "whisper", "who": "Yuki"}],
     "actors": [Y(x=540, y=1700, scale=0.9, act="think", face="scared")], "cam": {"z": [1.0, 1.15], "y": [900, 860]}, "fx": ["vignette", {"type": "question", "at": 0.2}], "sfx": [["heartbeat", 0.4]]},
    {"set": "platform", "text": "Au loin, des tambours. Et une cloche. Mais il n'y a personne… enfin, presque.",
     "actors": [Y(x=380, y=1720, scale=0.85, act="scared", face="scared")], "cam": {"x": [540, 600], "z": [1.0, 1.12], "y": [960, 940]}, "fx": ["vignette"], "sfx": [["drum", 0.15], ["drum", 0.35], ["bell_far", 0.6]]},
    {"set": "platform", "flicker": True, "text": "Tout au bout du quai, un vieil homme me fait signe d'approcher.",
     "actors": [OLD(x=860, y=1560, scale=0.6, act="beckon", face="neutral"), Y(x=260, y=1800, scale=0.95, act="scared", face="scared")],
     "cam": {"x": [540, 600], "z": [1.0, 1.12], "y": [1000, 1040]}, "fx": ["vignette"], "sfx": [["creak", 0.3]]},
    {"set": "platform", "lines": [{"text": "Descends, petite… Le dernier train ne repartira pas.", "voice": "oldman", "who": "Le vieil homme", "by": "vieux"}],
     "actors": [OLD(x=540, y=1700, scale=1.0, act="beckon", face="happy")], "cam": {"z": [1.2, 1.4], "y": [1080, 1100]}, "fx": ["vignette", "red"], "sfx": [["boom", 0.05]]},
    {"set": "train_side", "doors": "closing", "text": "Derrière moi, une sonnerie. Les portes vont se fermer dans dix secondes !",
     "overlay": "10 SECONDES !", "overlay_red": True,
     "actors": [Y(x=540, y=1760, scale=1.05, act="scared", face="shock")], "cam": {"z": [1.0, 1.15]}, "fx": ["red", "shake"], "sfx": [["horn", 0.1], ["heartbeat", 0.5]]},
    {"set": "platform", "text": "Alors… tu fais quoi ? Réponds un, deux ou trois en commentaire. Le choix le plus voté décide de la suite. Abonne-toi pour voir l'épisode deux !",
     "choices": ["Je descends", "Je reste dans le train", "J'appelle mes parents"], "choices_at": 0.04, "choices_cta": "RÉPONDS 1, 2 OU 3 !",
     "countdown": 3, "hold": 3.2,
     "actors": [Y(x=540, y=1950, scale=1.25, act="think", face="scared")], "cam": {"z": [1.0, 1.04]}, "fx": ["vignette"], "sfx": [["heartbeat", 0.1], ["heartbeat", 0.45], ["tick", 0.75]]},
]}
json.dump(story, open("stories/kisaragi1.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes", sum(len(s.get("text", "")) + sum(len(l["text"]) for l in s.get("lines", [])) for s in story["scenes"]), "caractères")
