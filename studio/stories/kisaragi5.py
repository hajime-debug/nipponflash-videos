import json
# Série interactive (12h) « La gare qui n'existe pas » — épisode 5 (FIN de l'arc, moteur 2D), pour le 2026-12-13.
# Commentaires de l'épisode 4 lus le 2026-12-12 au soir : TikTok 0 commentaire ; YouTube 5 commentaires :
# « je monteee sans regarder ! », « Hmje monte sans regarder !!! », « 1 », « 1 », « 1 et 3😂❤❤❤ ».
# Gagnant : 1 Je monte sans regarder (5 votes ; le 3 a 1 voix). Idée retenue : « 1 et 3 » -> Yuki monte sans se retourner
# ET tend la main au vieil homme pour l'emmener avec elle.
# Fiction inspirée de la légende Internet de la « gare de Kisaragi » (きさらぎ駅) : récit publié sur le forum japonais
# 2channel en janvier 2004 par une internaute signant « Hasumi » (https://ja.wikipedia.org/wiki/きさらぎ駅,
# https://en.wikipedia.org/wiki/Kisaragi_Station). Seul fait affirmé dans la vidéo : légende urbaine née sur Internet en 2004.
Y = lambda **kw: {"id": "yuki", "style": "yuki_coat", **kw}
OLD = lambda **kw: {"id": "vieux", "style": "oldman", **kw}
SH = lambda **kw: {"id": "ombre", "style": "shadow", **kw}
PAPA = lambda **kw: {"id": "papa", "style": "papa", **kw}
MAMAN = lambda **kw: {"id": "maman", "style": "maman", **kw}
KIS = {"set": "platform", "signJp": "きさらぎ", "signRo": "KISARAGI", "flicker": True}
DAY = {"set": "platform", "time": "day", "signJp": "あけぼの", "signRo": "AKEBONO"}

story = {"name": "kisaragi5", "engine": "2d", "music": "suspense", "scenes": [
    {"set": "train_side", "doors": "open", "fadeIn": 0.3,
     "text": "Une voix m'appelle dans mon dos. Si je me retourne… je reste ici pour toujours.",
     "badge": "ÉPISODE 5", "actors": [Y(x=540, y=1700, scale=1.0, act="scared", face="scared")], "cam": {"z": [1.3, 1.05], "y": [1050, 1000]}, "fx": ["vignette", "red"], "sfx": [["heartbeat", 0.1], ["heartbeat", 0.5]]},
    {**KIS,
     "text": "Précédemment : le vieil homme m'a sauvée du chauffeur. Me revoilà sur le quai de Kisaragi.",
     "actors": [Y(x=360, y=1650, scale=0.9, act="idle", face="scared"), OLD(x=760, y=1650, scale=0.9, act="point", face="neutral")], "cam": {"z": [1.0, 1.1], "y": [1050, 1050]}, "fx": ["vignette"], "sfx": [["horn", 0.5]]},
    {"set": "train_side", "doors": "open",
     "text": "Vous avez choisi, avec cinq votes : je monte sans regarder ! Et certains ont même dit : un ET trois.",
     "actors": [Y(x=540, y=1700, scale=1.0, act="idle", face="determined")], "cam": {"z": [1.05, 1.25], "y": [1000, 1050]}, "fx": ["vignette", {"type": "exclaim", "at": 0.3}], "sfx": [["pop", 0.1], ["pop", 0.7]]},
    {"set": "train_side", "doors": "open",
     "lines": [{"text": "Yuki… ma chérie… regarde-moi, juste une seconde.", "voice": "creepy", "who": "Maman ?"}],
     "actors": [Y(x=600, y=1700, scale=1.0, act="scared", face="scared"), SH(x=150, y=1700, scale=0.9, act="walk", to=[230, 1700])], "cam": {"z": [1.0, 1.15], "y": [1000, 1050]}, "fx": ["vignette", "red", {"type": "eyes", "at": 0.3, "pos": [[190, 1180]]}], "sfx": [["step", 0.3], ["step", 0.6]]},
    {"set": "train_side", "doors": "open",
     "lines": [{"text": "Non. Tu n'es pas ma mère.", "voice": "narr", "who": "Yuki", "by": "yuki"}],
     "actors": [Y(x=540, y=1720, scale=1.15, act="idle", face="determined")], "cam": {"z": [1.2, 1.4], "y": [1150, 1100]}, "fx": ["vignette"], "sfx": [["drum", 0.2]]},
    {"set": "train_side", "doors": "open",
     "text": "Je fixe les portes. Un pas. Deux pas. Et je tends la main en arrière.",
     "actors": [Y(x=540, y=1700, scale=1.0, act="walk", to=[540, 1640], face="determined"), OLD(x=880, y=1700, scale=0.9, act="idle", face="surprised")], "cam": {"z": [1.0, 1.12], "y": [1050, 1050]}, "fx": ["vignette"], "sfx": [["step", 0.25], ["step", 0.5]]},
    {"set": "train_side", "doors": "open",
     "lines": [{"text": "Vous venez avec moi ! Je ne vous laisse pas ici !", "voice": "narr", "who": "Yuki", "by": "yuki"},
               {"text": "Personne… ne me l'avait jamais proposé.", "voice": "oldman", "who": "Le vieil homme", "by": "vieux"}],
     "actors": [Y(x=420, y=1700, scale=1.0, act="beckon", face="determined"), OLD(x=720, y=1700, scale=0.95, act="idle", face="surprised", face2="happy", faceAt=0.6)], "cam": {"z": [1.1, 1.25], "y": [1050, 1050]}, "fx": ["vignette"], "sfx": [["pop", 0.55]]},
    {"set": "train_side", "doors": "closing",
     "text": "On saute dans le wagon. Les portes claquent. Contre la vitre… deux yeux rouges.",
     "actors": [SH(x=540, y=1700, scale=1.0, act="idle")], "cam": {"z": [1.0, 1.2], "y": [1000, 1050]}, "fx": ["red", "shake", {"type": "eyes", "at": 0.6, "pos": [[540, 1180]]}], "sfx": [["door", 0.45], ["boom", 0.6]]},
    {"set": "train", "flicker": True,
     "text": "Le train démarre. Je respire enfin. Le vieil homme s'assoit à côté de moi.",
     "actors": [Y(x=380, y=1180, act="sit", face="neutral"), OLD(x=720, y=1180, act="sit", face="neutral")], "cam": {"z": [1.0, 1.1], "y": [900, 900]}, "fx": ["vignette"], "sfx": [["creak", 0.2]]},
    {"set": "train", "flicker": True,
     "lines": [{"text": "Moi aussi, j'ai pris un dernier train, il y a très longtemps. Je ne suis jamais rentré.", "voice": "oldman", "who": "Le vieil homme", "by": "vieux"}],
     "actors": [Y(x=380, y=1180, act="sit", face="sad"), OLD(x=720, y=1180, act="sit+think", face="sad")], "cam": {"z": [1.15, 1.3], "x": [540, 560], "y": [880, 880]}, "fx": ["vignette"]},
    {"set": "phone", "call": True, "bars": 3, "caller": "Papa", "status": "En ligne",
     "lines": [{"text": "Yuki ! Ton point bouge ! Tu roules vers une vraie gare. On t'y attend !", "voice": "deep", "who": "Papa"}],
     "actors": [], "cam": {"z": [1.0, 1.12]}, "fx": ["vignette"], "sfx": [["static", 0.05], ["pop", 0.5]]},
    {"set": "tunnel", "flicker": True,
     "text": "Mais le train entre dans un tunnel. Tout s'éteint.",
     "actors": [], "cam": {"z": [1.0, 1.2], "y": [1100, 1150]}, "fx": ["vignette", "dark"], "sfx": [["creak", 0.2], ["heartbeat", 0.6]]},
    {"set": "train", "flicker": True, "trainSign": "きさらぎ",
     "lines": [{"text": "Prochain arrêt… Kisaragi. Tout le monde descend.", "voice": "creepy", "who": "Haut-parleur"}],
     "overlay": "PROCHAIN ARRÊT : KISARAGI", "overlay_red": True,
     "actors": [Y(x=380, y=1180, act="sit+shock", face="shock"), OLD(x=720, y=1180, act="sit", face="angry")], "cam": {"z": [1.0, 1.15], "y": [850, 850]}, "fx": ["red", "shake"], "sfx": [["bell_far", 0.1], ["static", 0.5]]},
    {"set": "train", "flicker": True, "trainSign": "きさらぎ",
     "lines": [{"text": "Elle veut te faire descendre. Ferme les yeux, et pense très fort à ta maison.", "voice": "oldman", "who": "Le vieil homme", "by": "vieux"}],
     "actors": [Y(x=380, y=1180, act="sit+scared", face="scared"), OLD(x=720, y=1180, act="sit+point", face="determined")], "cam": {"z": [1.15, 1.3], "x": [540, 560], "y": [880, 880]}, "fx": ["vignette"]},
    {"set": "train", "flicker": True, "trainSign": "…",
     "text": "Je ferme les yeux. Ma chambre. Le rire de papa.",
     "actors": [Y(x=540, y=1180, act="sit", face="sleep")], "cam": {"z": [1.2, 1.45], "y": [850, 820]}, "fx": ["vignette", "dark"], "sfx": [["heartbeat", 0.2], ["heartbeat", 0.6]]},
    {"set": "tunnel", "light": True,
     "text": "Quand je rouvre les yeux… une lumière blanche, au bout du tunnel !",
     "actors": [], "cam": {"z": [1.0, 1.35], "y": [1150, 1200]}, "fx": ["vignette", {"type": "flash", "at": 0.6}], "sfx": [["whoosh", 0.4]]},
    {"set": "train", "time": "day", "trainSign": "あけぼの",
     "text": "Le soleil se lève. Mais le vieil homme devient… transparent.",
     "actors": [Y(x=380, y=1180, act="sit+shock", face="surprised"), OLD(x=720, y=1180, act="sit", face="happy", opacity=[1, 0.45])], "cam": {"z": [1.0, 1.15], "y": [900, 900]}, "fx": [{"type": "question", "at": 0.5, "target": "yuki"}], "sfx": [["whoosh", 0.3]]},
    {"set": "train", "time": "day", "trainSign": "あけぼの",
     "lines": [{"text": "Je ne peux pas aller plus loin. Mais grâce à toi, j'ai revu le soleil.", "voice": "oldman", "who": "Le vieil homme", "by": "vieux"}],
     "actors": [Y(x=380, y=1180, act="sit+cry", face="cry"), OLD(x=720, y=1180, act="sit+wave", face="happy", opacity=[0.45, 0.2])], "cam": {"z": [1.15, 1.3], "x": [540, 560], "y": [880, 880]}, "fx": [], "sfx": [["bell_far", 0.7]]},
    {**DAY,
     "text": "Les portes s'ouvrent sur une vraie gare. Papa et maman courent vers moi.",
     "actors": [Y(x=540, y=1680, scale=0.9, act="run", face="cry"), PAPA(x=200, y=1650, scale=0.95, act="run", face="cry"), MAMAN(x=880, y=1650, scale=0.9, act="run", face="cry", flip=True)], "cam": {"z": [1.0, 1.1], "y": [1050, 1050]}, "fx": [], "sfx": [["door", 0.05], ["step", 0.4], ["step", 0.6]]},
    {**DAY,
     "lines": [{"text": "Yuki ! Ma chérie ! Tu es là, tu es vraiment là !", "voice": "high", "who": "Maman", "by": "maman"}],
     "actors": [MAMAN(x=420, y=1680, scale=1.0, act="cheer", face="cry"), Y(x=650, y=1680, scale=0.95, act="cheer", face="happy"), PAPA(x=880, y=1650, scale=0.95, act="cheer", face="happy", flip=True)], "cam": {"z": [1.05, 1.2], "y": [1050, 1050]}, "fx": ["confetti"], "sfx": [["pop", 0.2]]},
    {**DAY,
     "text": "Dans ma poche, un vieux ticket jauni. Gare de Kisaragi. Aller simple.",
     "actors": [Y(x=540, y=1720, scale=1.15, act="hold", prop="ticket", face="think")], "cam": {"z": [1.2, 1.45], "y": [1150, 1100]}, "fx": ["vignette"], "sfx": [["click", 0.3]]},
    {"set": "phone", "bars": 0, "caller": "Numéro inconnu", "status": "À bientôt, Yuki.", "glitch": True,
     "text": "Et mon téléphone vibre. Un message. Numéro inconnu… « À bientôt, Yuki. »",
     "actors": [], "cam": {"z": [1.0, 1.2]}, "fx": ["vignette", "red", "shake"], "sfx": [["static", 0.2], ["heartbeat", 0.6], ["boom", 0.85]]},
    {**DAY, "overlay": "FIN",
     "text": "Fin de l'histoire. Kisaragi est une vraie légende urbaine japonaise, née sur Internet en 2004. Demain : une nouvelle histoire !",
     "actors": [Y(x=540, y=1700, scale=1.0, act="wave", face="happy")], "cam": {"z": [1.0, 1.1], "y": [1050, 1050]}, "fx": [], "sfx": [["sparkle", 0.2]]},
    {**DAY,
     "text": "Quelle histoire ensuite ? Réponds un, deux ou trois en commentaire, ou propose ta propre idée. Le choix le plus voté décide de la suite. Abonne-toi pour voir la nouvelle histoire !",
     "choices": ["L'hôtel hanté", "Perdue en montagne", "Évasion d'une île"], "choices_at": 0.04, "choices_cta": "RÉPONDS 1, 2 OU 3 !",
     "countdown": 3, "hold": 3.2,
     "actors": [Y(x=540, y=2620, scale=1.4, act="think", face="happy")], "cam": {"z": [1.0, 1.04]}, "fx": ["vignette"], "sfx": [["tick", 0.75]]},
]}
json.dump(story, open("stories/kisaragi5.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes", sum(len(s.get("text", "")) + sum(len(l["text"]) for l in s.get("lines", [])) for s in story["scenes"]), "caractères")
