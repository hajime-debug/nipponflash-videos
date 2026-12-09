import json
# Série interactive (12h) « La gare qui n'existe pas » — épisode 2 (moteur 2D).
# Vote de l'épisode 1 (commentaires lus le 2026-12-09) : YouTube 3 commentaires -> « 3 J'appelle mes parents » 2 votes, « 2 » 1 vote ; TikTok 0 commentaire.
# Commentaire affiché : texte réel d'un spectateur YouTube, non modifié. Idée retenue : il appelle « papa ET maman » -> les deux parents au téléphone.
# Clin d'œil à la légende Internet de la « gare de Kisaragi » (2channel, 2004) où la narratrice appelait sa famille depuis la gare. Fiction : aucun fait affirmé.
Y = lambda **kw: {"id": "yuki", "style": "yuki_coat", **kw}
OLD = lambda **kw: {"id": "vieux", "style": "oldman", **kw}
SH = lambda **kw: {"id": "ombre", "style": "shadow", **kw}

story = {"name": "kisaragi2", "engine": "2d", "music": "suspense", "scenes": [
    {"set": "phone", "call": True, "bars": 1, "caller": "Maman", "status": "Appel…", "fadeIn": 0.4,
     "text": "Maman décroche enfin. Mais ce qu'elle me dit me glace le sang.",
     "badge": "ÉPISODE 2", "actors": [], "cam": {"z": [1.25, 1.0]}, "fx": ["vignette"], "sfx": [["boom", 0.05], ["static", 0.4]]},
    {"set": "train", "flicker": True, "stopped": True, "trainSign": "きさらぎ",
     "text": "Vous avez choisi : j'appelle mes parents ! Quelqu'un a même écrit : papa et maman.",
     "comment": {"user": "Un abonné", "text": "JAPPELLE PAPA ET MAMA"}, "comment_at": 0.05,
     "actors": [Y(x=540, y=1560, scale=0.95, act="phone", prop="phone", face="determined")], "cam": {"z": [1.0, 1.08], "y": [960, 900]}, "fx": ["vignette"], "sfx": [["pop", 0.1]]},
    {"set": "train", "flicker": True, "stopped": True, "trainSign": "きさらぎ",
     "text": "Une seule barre de réseau. J'appelle. Ça sonne… et derrière moi, les portes se referment.",
     "actors": [Y(x=540, y=1560, scale=0.95, act="phone", prop="phone", face="scared", face2="shock", faceAt=0.65)], "cam": {"z": [1.1, 1.25], "y": [880, 820]},
     "fx": ["vignette", {"type": "exclaim", "at": 0.65}], "sfx": [["tick", 0.15], ["tick", 0.35], ["door", 0.65]]},
    {"set": "platform", "flicker": True, "text": "Sur le quai, le vieil homme ne sourit plus du tout.",
     "actors": [OLD(x=540, y=1700, scale=1.0, act="idle", face="neutral", face2="angry", faceAt=0.45)], "cam": {"z": [1.15, 1.4], "y": [1100, 1120]}, "fx": ["vignette", {"type": "red", "at": 0.45}], "sfx": [["creak", 0.2], ["heartbeat", 0.5]]},
    {"set": "phone", "call": True, "bars": 1, "caller": "Maman", "status": "En ligne",
     "lines": [{"text": "Yuki ? Où es-tu ? On te cherche depuis trois jours !", "voice": "high", "who": "Maman"}],
     "actors": [], "cam": {"z": [1.0, 1.12]}, "fx": ["vignette"], "sfx": [["static", 0.05]]},
    {"set": "train", "flicker": True, "trainSign": "きさらぎ",
     "lines": [{"text": "Trois jours ? Mais je suis partie il y a une heure !", "voice": "narr", "who": "Yuki"}],
     "actors": [Y(x=540, y=1560, scale=0.95, act="phone", prop="phone", face="shock")], "cam": {"z": [1.15, 1.3], "y": [820, 780]}, "fx": ["vignette", {"type": "sweat"}], "sfx": [["gasp", 0.05]]},
    {"set": "phone", "call": True, "bars": 1, "caller": "Maman", "status": "En ligne",
     "lines": [{"text": "Ne raccroche pas ! Papa appelle la police.", "voice": "high", "who": "Maman"}],
     "actors": [], "cam": {"z": [1.1, 1.0]}, "fx": ["vignette"], "sfx": [["static", 0.6]]},
    {"set": "tunnel", "flicker": True, "light": False, "text": "Le train repart et plonge dans un tunnel. Le réseau grésille.",
     "actors": [], "cam": {"z": [1.0, 1.25], "y": [1150, 1200]}, "fx": ["vignette", "shake"], "sfx": [["horn", 0.05], ["static", 0.5]]},
    {"set": "phone", "call": True, "glitch": True, "bars": 0, "caller": "Maman", "status": "En ligne",
     "lines": [{"text": "Yuki… descends au prochain arrêt…", "voice": "creepy", "who": "« Maman »"}],
     "actors": [], "cam": {"z": [1.0, 1.2]}, "fx": ["vignette", "red"], "sfx": [["static", 0.05], ["heartbeat", 0.4]]},
    {"set": "phone", "ended": True, "bars": 0, "caller": "Maman", "status": "Durée de l'appel : 0:00",
     "text": "Ce n'était pas sa voix. Et l'écran dit que l'appel n'a jamais commencé.",
     "actors": [], "cam": {"z": [1.2, 1.35], "y": [900, 880]}, "fx": ["vignette", "dark"], "sfx": [["boom", 0.1]]},
    {"set": "tunnel", "flicker": True, "text": "Le train s'arrête en plein tunnel. Une silhouette marche vers moi sur les rails…",
     "overlay": "ELLE ARRIVE !", "overlay_red": True,
     "actors": [SH(x=540, y=1400, scale=0.28, to=[540, 1520], act="walk", face="neutral")], "cam": {"z": [1.0, 1.7], "y": [1250, 1280]}, "fx": ["red", "shake"], "sfx": [["creak", 0.1], ["heartbeat", 0.4], ["heartbeat", 0.7]]},
    {"set": "train", "flicker": True, "stopped": True, "trainSign": "きさらぎ",
     "text": "Alors… tu fais quoi ? Réponds un, deux ou trois en commentaire, ou propose ta propre idée. Le choix le plus voté décide de la suite. Abonne-toi pour voir l'épisode trois !",
     "choices": ["Je rappelle maman", "Je sors dans le tunnel", "Je me cache au fond"], "choices_at": 0.04, "choices_cta": "RÉPONDS 1, 2 OU 3 !",
     "countdown": 3, "hold": 3.2,
     "actors": [Y(x=540, y=2620, scale=1.4, act="phone", prop="phone", face="scared")], "cam": {"z": [1.0, 1.04]}, "fx": ["vignette"], "sfx": [["heartbeat", 0.1], ["heartbeat", 0.45], ["tick", 0.75]]},
]}
json.dump(story, open("stories/kisaragi2.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes", sum(len(s.get("text", "")) + sum(len(l["text"]) for l in s.get("lines", [])) for s in story["scenes"]), "caractères")
