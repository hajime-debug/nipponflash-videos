import json
# Série interactive (12h) — arc « L'hôtel hanté », épisode 2 (moteur 2D), pour le 2026-12-15.
# Commentaires de l'épisode 1 lus le 2026-12-14 au soir : TikTok 0 commentaire (5 crédits remboursés) ;
# YouTube 3 commentaires : « Je bloque la porte » (1 like), « 2 », « 2 » -> gagnant : 2 Je bloque la porte (3 votes).
# Aucune autre idée ou théorie proposée dans les commentaires.
# Fiction pure (hôtel Tsubaki inventé) : aucun fait réel affirmé dans cet épisode.
Y = lambda **kw: {"id": "yuki", "style": "yuki_coat", **kw}
FAKE = lambda **kw: {"id": "fakeyuki", "style": "yuki_coat", **kw}   # le double de Yuki (voix creepy)
MIKA = lambda **kw: {"id": "mika", "style": "mika", **kw}
REC = lambda **kw: {"id": "recep", "style": "man", **kw}
LOB = {"set": "lobby", "clock": "00:05", "clockStopped": True}
COR = {"set": "corridor", "floor": "4", "nums": ["441", "442", "443", "444"]}
ROOM = {"set": "hotel_room", "roomNo": "444"}

story = {"name": "hotel2", "engine": "2d", "music": "suspense", "scenes": [
    {**ROOM, "clock": "00:02", "handle": True, "under": True, "fadeIn": 0.3,
     "text": "La poignée tourne. Il me reste une seconde pour décider.",
     "badge": "ÉPISODE 2",
     "actors": [Y(x=640, y=1720, scale=1.0, act="cower", face="shock")], "cam": {"z": [1.05, 1.25], "x": [480, 360], "y": [1050, 1000]}, "fx": ["vignette", "red", "shake"], "sfx": [["creak", 0.1], ["heartbeat", 0.5]]},
    {"set": "hotel_ext", "lit": [[0, 3]], "eyes4": True,
     "text": "Précédemment : à l'hôtel Tsubaki, fermé depuis 1994, Mika est sortie juste avant minuit. Puis on a frappé trois fois… avec sa voix.",
     "actors": [], "cam": {"z": [1.0, 1.12], "y": [900, 860]}, "fx": ["rain", "vignette", {"type": "lightning", "at": 0.2}], "sfx": [["thunder", 0.25]]},
    {**ROOM, "clock": "00:02", "handle": True,
     "text": "Vous avez choisi, avec trois votes : je bloque la porte !",
     "actors": [Y(x=560, y=1720, scale=1.0, act="talk", face="determined")], "cam": {"z": [1.05, 1.2], "y": [1100, 1100]}, "fx": ["vignette", {"type": "exclaim", "at": 0.3}], "sfx": [["pop", 0.1]]},
    {**ROOM, "clock": "00:02", "knock": True,
     "text": "Je pousse la table de nuit contre la porte. Puis ma valise. Puis tout mon poids.",
     "actors": [Y(x=470, y=1720, scale=1.0, act="hold", face="determined", flip=True)], "cam": {"z": [1.0, 1.15], "x": [480, 420], "y": [1050, 1050]}, "fx": ["vignette", "shake", "sweat"], "sfx": [["scratch", 0.1], ["boom", 0.55], ["boom", 0.8]]},
    {**ROOM, "clock": "00:03", "under": True,
     "text": "La poignée s'arrête. Silence. Plus un bruit.",
     "actors": [Y(x=520, y=1720, scale=1.0, act="scared", face="scared", flip=True)], "cam": {"z": [1.1, 1.25], "x": [440, 400], "y": [1050, 1050]}, "fx": ["vignette", "dark"], "sfx": [["heartbeat", 0.4]]},
    {**ROOM, "clock": "00:03", "under": True,
     "lines": [{"text": "Yuki… Pourquoi tu ne m'ouvres pas ? On est amies, non ?", "voice": "creepy", "who": "Mika ?"}],
     "actors": [Y(x=640, y=1720, scale=0.95, act="cower", face="scared", flip=True)], "cam": {"z": [1.15, 1.35], "x": [380, 300], "y": [1050, 1100]}, "fx": ["vignette", "red"], "sfx": [["static", 0.05]]},
    {**ROOM, "clock": "00:03", "under": True,
     "lines": [{"text": "Tu n'es pas Mika ! Mika est coincée dans l'ascenseur !", "voice": "narr", "who": "Yuki", "by": "yuki"}],
     "actors": [Y(x=560, y=1720, scale=1.05, act="point", face="angry", flip=True)], "cam": {"z": [1.1, 1.2], "x": [520, 520], "y": [1100, 1100]}, "fx": ["vignette"], "sfx": []},
    {**ROOM, "clock": "00:04",
     "text": "Les ombres sous la porte disparaissent. Des pas s'éloignent dans le couloir… vers l'ascenseur.",
     "actors": [Y(x=620, y=1720, scale=0.95, act="think", face="think")], "cam": {"z": [1.0, 1.12], "x": [440, 400], "y": [1050, 1050]}, "fx": ["vignette"], "sfx": [["step", 0.3], ["step", 0.45], ["step", 0.6], ["step", 0.75]]},
    {**ROOM, "clock": "00:04",
     "lines": [{"text": "Non… Elle va chercher Mika !", "voice": "narr", "who": "Yuki", "by": "yuki"}],
     "actors": [Y(x=540, y=1720, scale=1.1, act="shock", face="shock")], "cam": {"z": [1.15, 1.35], "y": [1100, 1050]}, "fx": ["vignette", {"type": "exclaim", "at": 0.2}], "sfx": [["boom", 0.15]]},
    {"set": "phone", "bars": 0, "clock": "00:05", "caller": "Réception", "status": "Appel entrant…", "call": True, "glitch": True,
     "text": "Soudain, le téléphone de la chambre sonne. Alors qu'il n'y a plus de ligne ici depuis trente ans.",
     "actors": [], "cam": {"z": [1.0, 1.15]}, "fx": ["vignette", "shake"], "sfx": [["ding", 0.05], ["ding", 0.3], ["ding", 0.55]]},
    {**LOB,
     "lines": [{"text": "Bravo, Yuki. Vous avez respecté la règle numéro deux. Vous êtes une très bonne cliente.", "voice": "mechant", "who": "Le réceptionniste", "by": "recep"}],
     "actors": [REC(x=540, y=1650, scale=1.0, act="phone", prop="phone", face="happy")], "cam": {"z": [1.15, 1.3], "y": [1050, 1000]}, "fx": ["vignette"], "sfx": [["static", 0.05]]},
    {**LOB, "flicker": True,
     "lines": [{"text": "Mais votre amie est sortie après minuit. Et ceux qui sortent après minuit… ne quittent plus jamais l'hôtel.", "voice": "mechant", "who": "Le réceptionniste", "by": "recep"}],
     "actors": [REC(x=540, y=1650, scale=1.1, act="phone", prop="phone", face="laugh")], "cam": {"z": [1.25, 1.45], "y": [1000, 950]}, "fx": ["vignette", "red"], "sfx": [["heartbeat", 0.6]]},
    {**ROOM, "clock": "00:05",
     "lines": [{"text": "Rendez-moi Mika ! Où est-elle ?", "voice": "narr", "who": "Yuki", "by": "yuki"},
               {"text": "Au quatrième étage, bien sûr. Comme vous.", "voice": "mechant", "who": "Le réceptionniste"}],
     "actors": [Y(x=540, y=1720, scale=1.05, act="phone", prop="phone", face="angry")], "cam": {"z": [1.05, 1.2], "y": [1100, 1100]}, "fx": ["vignette"], "sfx": [["click", 0.9]]},
    {"set": "note", "noteTitle": "RÈGLES DE L'HÔTEL", "redLast": True,
     "noteItems": ["1. Ne sortez jamais\\naprès minuit.", "2. Si on frappe trois fois,\\nn'ouvrez pas.", "3. N'allez jamais\\nau 4e étage.", "4. Ne suivez jamais\\nvotre double."],
     "text": "Je relis la feuille des règles. Il y en a maintenant une quatrième, à l'encre rouge : ne suivez jamais votre double.",
     "actors": [], "cam": {"z": [1.0, 1.1], "y": [1000, 1150]}, "fx": ["vignette", {"type": "red", "at": 0.6}], "sfx": [["scratch", 0.1], ["boom", 0.65]]},
    {"set": "phone", "bars": 0, "clock": "00:06", "caller": "Mika", "status": "Il a TA voix !", "call": False, "glitch": True,
     "text": "Mon portable vibre. Mika : « L'ascenseur s'est ouvert. Quelqu'un m'appelle dans le couloir… avec ta voix, Yuki. »",
     "actors": [], "cam": {"z": [1.0, 1.2]}, "fx": ["vignette", "red", "shake"], "sfx": [["static", 0.05], ["heartbeat", 0.5]]},
    {**ROOM, "clock": "00:06",
     "text": "Règle un : ne jamais sortir après minuit. Tant pis. Je n'abandonne pas mon amie.",
     "actors": [Y(x=500, y=1720, scale=1.05, act="walk", to=[300, 1720], face="determined")], "cam": {"z": [1.05, 1.15], "x": [520, 440], "y": [1100, 1100]}, "fx": ["vignette"], "sfx": [["scratch", 0.3], ["door", 0.85]]},
    {**COR, "flicker": True,
     "text": "Le couloir est glacé. Tout au fond, l'ascenseur est ouvert. Mika est là, toute seule.",
     "actors": [MIKA(x=540, y=1040, scale=0.32, act="scared", face="scared"), Y(x=230, y=2000, scale=1.15, act="idle", face="scared")], "cam": {"z": [1.0, 1.1], "y": [1000, 980]}, "fx": ["vignette", "dark"], "sfx": [["static", 0.2], ["ding", 0.6]]},
    {**COR, "flicker": True,
     "text": "Et devant elle… il y a moi. Mon manteau. Mon visage. Mais ce n'est pas moi.",
     "actors": [MIKA(x=520, y=1040, scale=0.32, act="cower", face="scared"), FAKE(x=640, y=1300, scale=0.55, act="walk", to=[580, 1150], face="neutral")], "cam": {"z": [1.2, 1.5], "x": [560, 560], "y": [1000, 900]}, "fx": ["vignette", "dark", {"type": "red", "at": 0.5}], "sfx": [["heartbeat", 0.3], ["heartbeat", 0.55]]},
    {**COR, "flicker": True,
     "lines": [{"text": "Mika, viens. C'est moi, Yuki. Viens avec moi.", "voice": "creepy", "who": "L'autre Yuki", "by": "fakeyuki"}],
     "actors": [FAKE(x=560, y=1500, scale=0.75, act="beckon", face="happy")], "cam": {"z": [1.25, 1.45], "x": [560, 560], "y": [1000, 950]}, "fx": ["vignette", "dark"], "sfx": [["static", 0.05]]},
    {**COR,
     "lines": [{"text": "Deux Yuki ?! Laquelle est la vraie ?!", "voice": "high", "who": "Mika", "by": "mika"}],
     "actors": [MIKA(x=540, y=1700, scale=0.85, act="shock", face="shock")], "cam": {"z": [1.1, 1.25], "y": [1050, 1050]}, "fx": ["vignette", {"type": "question", "at": 0.2, "target": "mika"}], "sfx": [["gasp", 0.1]]},
    {**COR, "flicker": True,
     "text": "Alors l'autre moi se retourne, lentement… et me sourit.",
     "actors": [FAKE(x=540, y=1800, scale=1.05, act="idle", face="neutral", face2="happy", faceAt=0.6)], "cam": {"z": [1.1, 1.5], "y": [1050, 950]}, "fx": ["vignette", "red", {"type": "shake", "at": 0.6}], "sfx": [["creak", 0.2], ["boom", 0.6], ["heartbeat", 0.8]]},
    {**COR, "flicker": True,
     "text": "Tu fais quoi ? Réponds un, deux ou trois en commentaire, ou propose ta propre idée. Le choix le plus voté décide de la suite. Abonne-toi pour voir l'épisode trois !",
     "choices": ["Je crie : cours, Mika !", "Je prouve que c'est moi", "Je retourne m'enfermer"], "choices_at": 0.04, "choices_cta": "RÉPONDS 1, 2 OU 3 !",
     "countdown": 3, "hold": 3.2,
     "actors": [Y(x=540, y=2620, scale=1.4, act="think", face="scared")], "cam": {"z": [1.0, 1.04]}, "fx": ["vignette"], "sfx": [["tick", 0.75]]},
]}
json.dump(story, open("stories/hotel2.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes", sum(len(s.get("text", "")) + sum(len(l["text"]) for l in s.get("lines", [])) for s in story["scenes"]), "caractères")
