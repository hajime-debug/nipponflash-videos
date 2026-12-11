import json
# Série interactive (12h) « La gare qui n'existe pas » — épisode 4 (moteur 2D), pour le 2026-12-12.
# Commentaires de l'épisode 3 lus le 2026-12-11 au soir : TikTok 0 commentaire ; YouTube 3 commentaires :
# « J'envoie ma position », « 2 stp » (2 votes pour le 2) et « Le 1stppp » (1 vote pour le 1).
# Gagnant : 2 J'envoie ma position (2 votes). Clin d'œil au vote 1 : Yuki pense à sauter, mais la voiture roule trop vite.
# Fiction inspirée de la légende Internet de la « gare de Kisaragi » : aucun fait réel affirmé.
Y = lambda **kw: {"id": "yuki", "style": "yuki_coat", **kw}
OLD = lambda **kw: {"id": "vieux", "style": "oldman", **kw}
SH = lambda **kw: {"id": "ombre", "style": "shadow", **kw}
DRV = lambda **kw: {"id": "chauffeur", "style": "man", **kw}
YC = lambda **kw: Y(**{"x": 780, "y": 1430, "scale": 0.85, "act": "sit", **kw})
DC = lambda **kw: DRV(**{"x": 300, "y": 1430, "scale": 0.85, "act": "sit", **kw})
CAR = {"set": "car", "clock": "00:00", "locked": True}

story = {"name": "kisaragi4", "engine": "2d", "music": "suspense", "scenes": [
    {**CAR, "mirrorEyes": True, "fadeIn": 0.3,
     "text": "Enfermée dans la voiture d'un inconnu… il me reste une seule chance.",
     "badge": "ÉPISODE 4", "actors": [DC(face="angry"), YC(face="scared")], "cam": {"z": [1.3, 1.05], "y": [1000, 980]}, "fx": ["vignette", "red"], "sfx": [["heartbeat", 0.1], ["heartbeat", 0.5]]},
    {"set": "tracks", "headlights": True, "lanterns": False,
     "text": "Précédemment : un chauffeur qui connaissait mon prénom m'a fait monter. Papa ne l'avait jamais envoyé.",
     "actors": [DRV(x=760, y=1700, scale=0.9, act="beckon", face="happy"), Y(x=320, y=1700, scale=0.9, act="think", face="think")], "cam": {"z": [1.0, 1.1], "y": [1050, 1050]}, "fx": ["vignette", "dark"], "sfx": [["engine", 0.6]]},
    {**CAR,
     "text": "Vous avez choisi, avec deux votes : j'envoie ma position à papa !",
     "actors": [DC(face="neutral"), YC(face="determined", act="sit+phone", prop="phone")], "cam": {"z": [1.05, 1.25], "x": [600, 760], "y": [1000, 1000]}, "fx": ["vignette", {"type": "exclaim", "at": 0.5}], "sfx": [["pop", 0.1]]},
    {**CAR,
     "text": "Je cache le téléphone sous ma manche. Écran au minimum. Pas un bruit.",
     "actors": [DC(face="neutral"), YC(face="scared", act="sit+phone", prop="phone")], "cam": {"z": [1.3, 1.5], "x": [760, 780], "y": [1100, 1100]}, "fx": ["vignette", {"type": "sweat"}], "sfx": [["click", 0.5]]},
    {"set": "phone", "map": True, "bars": 1, "mapLabel": "Ma position", "status": "Envoi…", "pinTo": [80, -40],
     "text": "Ma position… envoyée. Mais sur la carte, le point est au milieu de nulle part.",
     "actors": [], "cam": {"z": [1.0, 1.15]}, "fx": ["vignette"], "sfx": [["pop", 0.4], ["static", 0.7]]},
    {**CAR, "mirrorEyes": True,
     "lines": [{"text": "Tu écris à qui, Yuki ?", "voice": "mechant", "who": "Le chauffeur", "by": "chauffeur"},
               {"text": "À… personne. Je regarde l'heure.", "voice": "whisper", "who": "Yuki", "by": "yuki"}],
     "actors": [DC(face="angry"), YC(face="scared")], "cam": {"z": [1.0, 1.2], "y": [980, 1000]}, "fx": ["vignette"], "sfx": [["heartbeat", 0.3]]},
    {"set": "phone", "call": True, "bars": 1, "caller": "Papa", "status": "En ligne",
     "lines": [{"text": "J'ai ta position ! Mais Yuki… il n'y a aucune route à cet endroit.", "voice": "deep", "who": "Papa"}],
     "actors": [], "cam": {"z": [1.0, 1.12]}, "fx": ["vignette"], "sfx": [["static", 0.05]]},
    {**CAR,
     "text": "La voiture accélère. Dehors, les arbres défilent de plus en plus vite.",
     "actors": [DC(face="angry"), YC(face="scared")], "cam": {"z": [1.0, 1.1], "y": [900, 950]}, "fx": ["vignette", "shake"], "sfx": [["engine", 0.1], ["drum", 0.5], ["drum", 0.75]]},
    {**CAR,
     "text": "Sauter en marche ? J'y pense. Mais à cette vitesse… impossible.",
     "actors": [DC(face="neutral"), YC(face="think", face2="scared", faceAt=0.6)], "cam": {"z": [1.2, 1.45], "x": [700, 780], "y": [1050, 1050]}, "fx": ["vignette", {"type": "question", "at": 0.3}], "sfx": [["click", 0.3]]},
    {**CAR, "mirrorEyes": True,
     "lines": [{"text": "Ne t'inquiète pas. Là-bas, tout le monde t'attend.", "voice": "mechant", "who": "Le chauffeur", "by": "chauffeur"}],
     "actors": [DC(face="angry"), YC(face="scared")], "cam": {"z": [1.1, 1.3], "x": [420, 360], "y": [1000, 1000]}, "fx": ["vignette", "red"], "sfx": [["bell_far", 0.2]]},
    {"set": "tracks", "headlights": True, "lanterns": False,
     "text": "Soudain, dans les phares… le vieil homme, debout au milieu du chemin !",
     "actors": [OLD(x=380, y=1650, scale=0.95, act="idle", face="angry")], "cam": {"z": [1.0, 1.2], "x": [540, 420], "y": [1100, 1050]}, "fx": ["vignette", {"type": "flash", "at": 0.35}, {"type": "exclaim", "at": 0.4}], "sfx": [["horn", 0.3]]},
    {**CAR,
     "text": "Le chauffeur pile. Choc. Et la portière… se déverrouille !",
     "locked": False,
     "actors": [DC(face="shock"), YC(face="shock")], "cam": {"z": [1.15, 1.0], "y": [1000, 1000]}, "fx": ["shake", {"type": "flash", "at": 0.1}], "sfx": [["boom", 0.1], ["click", 0.75]]},
    {"set": "tracks", "headlights": True, "lanterns": False,
     "text": "Je saute dehors et je cours vers lui.",
     "actors": [Y(x=900, y=1750, scale=0.95, to=[680, 1700], act="run_scared", face="scared"), OLD(x=240, y=1660, scale=0.9, act="beckon", face="angry")], "cam": {"z": [1.0, 1.1], "y": [1100, 1100]}, "fx": ["vignette"], "sfx": [["door", 0.05], ["step", 0.4], ["step", 0.6]]},
    {"set": "tracks", "headlights": True, "lanterns": False,
     "lines": [{"text": "Je t'avais dit : aucune voiture ! Ceux d'ici ne ramènent jamais personne.", "voice": "oldman", "who": "Le vieil homme", "by": "vieux"}],
     "actors": [OLD(x=540, y=1700, scale=1.05, act="point", face="angry")], "cam": {"z": [1.1, 1.35], "y": [1100, 1050]}, "fx": ["vignette"]},
    {"set": "tracks", "lanterns": False,
     "text": "Je me retourne. La voiture a disparu. Les phares, le moteur… plus rien.",
     "actors": [Y(x=540, y=1700, scale=0.95, act="shock", face="shock", flip=True)], "cam": {"z": [1.0, 1.15], "y": [1050, 1000]}, "fx": ["vignette", {"type": "question", "at": 0.5}], "sfx": [["whoosh", 0.3]]},
    {"set": "phone", "map": True, "bars": 2, "mapLabel": "Ma position", "status": "Gare de Kisaragi ?", "pinTo": [-120, 140], "glitch": True,
     "lines": [{"text": "Yuki, c'est bizarre… ton point vient de revenir sur la gare.", "voice": "deep", "who": "Papa"}],
     "actors": [], "cam": {"z": [1.0, 1.15]}, "fx": ["vignette"], "sfx": [["static", 0.1], ["static", 0.6]]},
    {"set": "platform", "signJp": "きさらぎ", "signRo": "KISARAGI", "flicker": True,
     "text": "Il a raison. Je suis de nouveau sur le quai de Kisaragi. La voiture tournait en rond.",
     "actors": [Y(x=360, y=1650, scale=0.9, act="scared", face="scared"), OLD(x=760, y=1650, scale=0.9, act="idle", face="neutral")], "cam": {"z": [1.0, 1.1], "y": [1050, 1050]}, "fx": ["vignette"], "sfx": [["bell_far", 0.3]]},
    {"set": "platform", "signJp": "きさらぎ", "signRo": "KISARAGI", "flicker": True,
     "lines": [{"text": "Le dernier train arrive. Monte, et surtout… ne te retourne pas.", "voice": "oldman", "who": "Le vieil homme", "by": "vieux"}],
     "actors": [OLD(x=540, y=1700, scale=1.05, act="point", face="neutral")], "cam": {"z": [1.1, 1.35], "y": [1100, 1050]}, "fx": ["vignette"], "sfx": [["horn", 0.6]]},
    {"set": "train_side", "doors": "opening",
     "text": "Le train s'arrête. Les portes s'ouvrent. La lumière, enfin.",
     "actors": [Y(x=540, y=1700, scale=0.9, act="idle", face="surprised")], "cam": {"z": [1.0, 1.1], "y": [1000, 1000]}, "fx": ["vignette"], "sfx": [["door", 0.3]]},
    {"set": "train_side", "doors": "open",
     "lines": [{"text": "Yuki ! C'est maman ! Je suis derrière toi, retourne-toi !", "voice": "creepy", "who": "Maman ?"}],
     "overlay": "NE TE RETOURNE PAS", "overlay_red": True,
     "actors": [Y(x=540, y=1700, scale=1.0, act="scared", face="scared"), SH(x=230, y=1700, scale=0.9, act="walk")], "cam": {"z": [1.0, 1.25], "y": [1000, 1050]}, "fx": ["red", "shake", {"type": "eyes", "at": 0.3, "pos": [[230, 1180]]}], "sfx": [["heartbeat", 0.1], ["heartbeat", 0.4], ["heartbeat", 0.7]]},
    {"set": "train_side", "doors": "open",
     "text": "Alors… tu fais quoi ? Réponds un, deux ou trois en commentaire, ou propose ta propre idée. Le choix le plus voté décide de la suite. Abonne-toi pour voir l'épisode cinq !",
     "choices": ["Je monte sans regarder", "Je regarde maman", "J'emmène le vieil homme"], "choices_at": 0.04, "choices_cta": "RÉPONDS 1, 2 OU 3 !",
     "countdown": 3, "hold": 3.2,
     "actors": [Y(x=540, y=2620, scale=1.4, act="scared", face="scared")], "cam": {"z": [1.0, 1.04]}, "fx": ["vignette"], "sfx": [["heartbeat", 0.1], ["heartbeat", 0.45], ["tick", 0.75]]},
]}
json.dump(story, open("stories/kisaragi4.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes", sum(len(s.get("text", "")) + sum(len(l["text"]) for l in s.get("lines", [])) for s in story["scenes"]), "caractères")
