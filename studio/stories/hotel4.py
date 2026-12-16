import json
# Série interactive (12h) — arc « L'hôtel hanté », épisode 4 – FINAL (moteur 2D), pour le 2026-12-17.
# Commentaires de l'épisode 3 lus le 2026-12-16 au soir : TikTok 0 commentaire (5 crédits remboursés) ;
# YouTube (API YouTube Data, gratuit) 1 commentaire : « Je fonce au comptoir » (1 like) -> gagnant : 1 Je fonce au comptoir (1 vote).
# Aucune autre idée ou théorie proposée dans les commentaires.
# Vote 1 = bon choix -> FIN HEUREUSE prévue dans serie12.arc.verite : la clé 444 posée sur le comptoir par Yuki elle-même annule la réservation,
# elles prennent l'ascenseur (seul chemin vers le hall), franchissent la porte avant l'aube sans se retourner ; l'hôtel s'éteint pour de bon.
# Vérité révélée : le réceptionniste, gardien de l'hôtel, a promis en 1994 de ne plus laisser partir aucun client ; l'hôtel fabrique des doubles
# qui sortent à la place des clients qui enfreignent ses règles. Sort de chacun : Yuki et Mika libres ; les doubles disparaissent ;
# le réceptionniste s'efface avec l'hôtel ; le client de la 443 (1994) est enfin libéré.
# Fait réel cité : au Japon, le chiffre 4 se lit aussi « shi », comme le mot « mort », et beaucoup d'hôtels et d'hôpitaux évitent les chambres
# ou étages numérotés 4 (tétraphobie ; cf. Wikipédia « Tétraphobie »). L'hôtel Tsubaki est inventé.
Y = lambda **kw: {"id": "yuki", "style": "yuki_coat", **kw}
FAKE = lambda **kw: {"id": "fakeyuki", "style": "yuki_coat", **kw}   # le double de Yuki (voix creepy)
MIKA = lambda **kw: {"id": "mika", "style": "mika", **kw}
REC = lambda **kw: {"id": "recep", "style": "man", **kw}
LOB = {"set": "lobby", "clock": "05:58", "clockStopped": False}
COR = {"set": "corridor", "floor": "4", "nums": ["441", "442", "443", "444"]}
R443 = {"set": "hotel_room", "roomNo": "443", "clock": "05:40"}
ELV = {"set": "elevator"}
DAWN = {"set": "hotel_ext", "dawn": True, "lit": []}

story = {"name": "hotel4", "engine": "2d", "music": "suspense", "scenes": [
    {**R443,
     "text": "Il veut ma clé. Jamais je ne la lui donnerai.",
     "badge": "ÉPISODE 4 – FINAL",
     "actors": [REC(x=300, y=1720, scale=1.05, act="beckon", face="happy"), Y(x=790, y=1720, scale=0.95, act="hold", prop="key", face="determined", flip=True)],
     "cam": {"z": [1.1, 1.3], "x": [540, 520], "y": [1050, 1000]}, "fx": ["vignette", "red"], "sfx": [["heartbeat", 0.2], ["heartbeat", 0.5]]},
    {"set": "hotel_ext", "lit": [[3, 2]], "eyes4": True,
     "text": "Précédemment : dans la 443, on a trouvé comment fuir. Mais l'aube arrive à six heures.",
     "actors": [], "cam": {"z": [1.0, 1.12], "y": [900, 860]}, "fx": ["rain", "vignette", {"type": "lightning", "at": 0.3}], "sfx": [["thunder", 0.3]]},
    {**R443,
     "text": "Vous avez choisi : je fonce au comptoir !",
     "actors": [Y(x=540, y=1800, scale=1.05, act="point", face="determined")], "cam": {"z": [1.05, 1.2], "y": [1100, 1050]}, "fx": ["vignette", {"type": "exclaim", "at": 0.3}], "sfx": [["pop", 0.1]]},
    {**R443,
     "lines": [{"text": "Jamais ! Cette clé, je la rendrai moi-même !", "voice": "narr", "who": "Yuki", "by": "yuki"}],
     "actors": [Y(x=540, y=1800, scale=1.1, act="hold", prop="key", face="angry")], "cam": {"z": [1.05, 1.2], "y": [1100, 1050]}, "fx": ["vignette", "shake"], "sfx": []},
    {**COR, "flicker": True,
     "lines": [{"text": "Courez, mesdemoiselles. L'escalier vous ramènera toujours ici.", "voice": "mechant", "who": "Le réceptionniste", "by": "recep"}],
     "actors": [REC(x=540, y=1800, scale=1.1, act="idle", face="happy")], "cam": {"z": [1.15, 1.35], "y": [1000, 950]}, "fx": ["vignette", "red"], "sfx": [["static", 0.05]]},
    {**COR,
     "text": "Seul son ascenseur descend au hall. Il est ouvert, au bout du couloir.",
     "actors": [Y(x=360, y=1950, scale=1.1, act="point", face="think"), MIKA(x=760, y=1900, scale=1.0, act="scared", face="scared", flip=True)], "cam": {"z": [1.0, 1.1], "y": [1050, 1000]}, "fx": ["vignette"], "sfx": [["ding", 0.6]]},
    {**COR, "flicker": True,
     "text": "Mais devant les portes… mon double, avec mon sourire.",
     "actors": [FAKE(x=540, y=1300, scale=0.6, act="beckon", face="happy")], "cam": {"z": [1.2, 1.5], "x": [540, 540], "y": [950, 900]}, "fx": ["vignette", "dark", "red"], "sfx": [["static", 0.2], ["heartbeat", 0.6]]},
    {**COR,
     "lines": [{"text": "L'ascenseur a des portes ! Il faut les claquer trois fois !", "voice": "high", "who": "Mika", "by": "mika"}],
     "actors": [MIKA(x=540, y=1750, scale=0.95, act="point", face="determined")], "cam": {"z": [1.1, 1.25], "y": [1050, 1000]}, "fx": ["vignette", {"type": "exclaim", "at": 0.2, "target": "mika"}], "sfx": []},
    {**COR,
     "text": "Mika pousse mon double. On saute dans l'ascenseur.",
     "actors": [FAKE(x=560, y=1450, scale=0.7, act="fall", face="surprised"), MIKA(x=200, y=1900, scale=1.0, act="run", to=[460, 1500], face="angry"), Y(x=860, y=1900, scale=1.0, act="run", to=[620, 1500], face="determined", flip=True)],
     "cam": {"z": [1.0, 1.15], "y": [1050, 950]}, "fx": ["vignette", {"type": "shake", "at": 0.4}], "sfx": [["punch", 0.4], ["step", 0.6], ["step", 0.8]]},
    {**ELV, "doors": "closing", "floor": "4",
     "text": "Les portes claquent. Une, deux, trois fois.",
     "actors": [Y(x=820, y=1850, scale=1.05, act="point", face="determined")], "cam": {"z": [1.0, 1.1], "y": [1050, 1050]}, "fx": ["vignette", "shake"], "sfx": [["door", 0.35], ["door", 0.55], ["door", 0.75]]},
    {**ELV, "doors": "closed", "floors": ["4", "3", "2", "1"], "flicker": True,
     "text": "Quatre. Trois. Deux… Le haut-parleur grésille.",
     "actors": [Y(x=360, y=1850, scale=1.0, act="scared", face="scared"), MIKA(x=720, y=1850, scale=0.95, act="cower", face="scared", flip=True)], "cam": {"z": [1.0, 1.1], "y": [1000, 950]}, "fx": ["vignette"], "sfx": [["ding", 0.2], ["ding", 0.45], ["ding", 0.7], ["static", 0.9]]},
    {**ELV, "doors": "closed", "floor": "1", "dark": True,
     "lines": [{"text": "En 1994, la nuit de la fermeture, j'ai promis : plus aucun client ne repartirait.", "voice": "mechant", "who": "Le réceptionniste", "by": "recep"}],
     "actors": [], "cam": {"z": [1.1, 1.3], "y": [500, 450]}, "fx": ["vignette", "red"], "sfx": [["static", 0.05]]},
    {"set": "note", "noteTitle": "LA VÉRITÉ", "redLast": True,
     "noteItems": ["Ceux qui enfreignent\\nles règles restent ici.", "Leur double sort\\nà leur place à l'aube.", "La clé 444 rendue\\nau comptoir les libère."],
     "text": "Tout s'éclaire : l'hôtel garde ceux qui brisent ses règles, et leur double rentre à leur place.",
     "actors": [], "cam": {"z": [1.0, 1.1], "y": [1000, 1100]}, "fx": ["vignette"], "sfx": [["scratch", 0.1], ["boom", 0.8]]},
    {**LOB, "flicker": True,
     "text": "Ding. Le hall. Il est déjà derrière le comptoir. Six heures moins deux.",
     "actors": [REC(x=540, y=1650, scale=1.1, act="idle", face="happy")], "cam": {"z": [1.0, 1.2], "y": [1000, 950]}, "fx": ["vignette", "red"], "sfx": [["ding", 0.05], ["heartbeat", 0.6]]},
    {**LOB,
     "lines": [{"text": "Rendez cette clé, et vous perdez votre chambre. Restez donc.", "voice": "mechant", "who": "Le réceptionniste", "by": "recep"}],
     "actors": [REC(x=540, y=1650, scale=1.1, act="beckon", face="happy")], "cam": {"z": [1.2, 1.4], "y": [1000, 950]}, "fx": ["vignette", "dark"], "sfx": []},
    {**LOB,
     "lines": [{"text": "On ne restera pas. Je rends la clé 444.", "voice": "narr", "who": "Yuki", "by": "yuki", "say": "On ne restera pas. Je rends la clé quatre cent quarante-quatre."}],
     "actors": [REC(x=540, y=1650, scale=1.1, act="shock", face="shock"), Y(x=880, y=1900, scale=1.0, act="hold", prop="key", face="determined", flip=True)], "cam": {"z": [1.0, 1.1], "y": [1050, 1050]}, "fx": ["vignette"], "sfx": [["click", 0.85]]},
    {**LOB,
     "text": "Je pose la clé sur le comptoir, moi-même. Son sourire se fissure.",
     "actors": [REC(x=540, y=1650, scale=1.1, act="scared", face="angry", opacity=[1, 0.5])], "cam": {"z": [1.1, 1.3], "y": [1000, 950]}, "fx": ["vignette", "dark", "shake"], "sfx": [["boom", 0.4], ["static", 0.6]]},
    {**LOB, "desk": False,
     "text": "Dernière règle : sortir sans se retourner.",
     "actors": [Y(x=440, y=1800, scale=1.0, act="walk", face="determined"), MIKA(x=680, y=1800, scale=0.95, act="walk", face="scared")], "cam": {"z": [1.0, 1.1], "y": [1050, 1050]}, "fx": ["vignette"], "sfx": [["step", 0.3], ["step", 0.6]]},
    {**LOB, "desk": False, "flicker": True,
     "lines": [{"text": "Yuki, attends ! C'est moi, la vraie !", "voice": "creepy", "who": "Une voix", "by": "none"}],
     "actors": [Y(x=440, y=1800, scale=1.0, act="scared", face="scared"), MIKA(x=680, y=1800, scale=0.95, act="cower", face="scared")], "cam": {"z": [1.1, 1.3], "y": [1050, 1000]}, "fx": ["vignette", "red", "shake"], "sfx": [["heartbeat", 0.5]]},
    {**LOB, "desk": False,
     "text": "Mais la vraie Mika me tient la main. Je ne me retourne pas.",
     "actors": [Y(x=440, y=1800, scale=1.05, act="walk", face="determined"), MIKA(x=680, y=1800, scale=1.0, act="walk", face="determined")], "cam": {"z": [1.1, 1.25], "y": [1100, 1050]}, "fx": ["vignette"], "sfx": [["heartbeat", 0.3], ["door", 0.85]]},
    {**DAWN, "off": True,
     "text": "On franchit la porte. Le soleil se lève. Derrière nous, l'hôtel s'éteint. Pour toujours.",
     "actors": [Y(x=420, y=1750, scale=0.8, act="cheer", face="happy"), MIKA(x=660, y=1750, scale=0.78, act="cheer", face="cry")], "cam": {"z": [1.0, 1.08], "y": [950, 950]}, "fx": [{"type": "flash", "at": 0.05}], "sfx": [["sparkle", 0.3], ["bell_far", 0.7]]},
    {**DAWN, "off": True,
     "text": "Promesse brisée : le réceptionniste disparaît avec son hôtel, les doubles fondent au soleil, et le client de 1994 est enfin libre.",
     "actors": [REC(x=540, y=1330, scale=0.35, act="wave", face="sad", opacity=[0.6, 0])], "cam": {"z": [1.1, 1.3], "y": [1000, 1050]}, "fx": [], "sfx": [["poof", 0.6]]},
    {"set": "street", "time": "day",
     "lines": [{"text": "Le car est réparé ! L'an prochain : un hôtel sans quatrième étage. Promis ?", "voice": "high", "who": "Mika", "by": "mika"},
               {"text": "Promis !", "voice": "narr", "who": "Yuki", "by": "yuki"}],
     "actors": [MIKA(x=380, y=1700, scale=1.0, act="talk", face="laugh"), Y(x=700, y=1700, scale=1.0, act="cheer", face="laugh", flip=True)], "cam": {"z": [1.05, 1.15], "y": [1050, 1050]}, "fx": ["confetti"], "sfx": [["pop", 0.8]]},
    {"set": "room", "time": "night", "overlay": "FIN",
     "text": "Depuis ce jour, quand on frappe trois fois chez moi, je demande : qu'est-ce qu'on a enterré sous le toboggan ? Fin. Au Japon, beaucoup d'hôtels évitent vraiment le chiffre quatre. Demain : une nouvelle histoire !",
     "actors": [Y(x=540, y=1700, scale=1.0, act="wave", face="happy")], "cam": {"z": [1.0, 1.1], "y": [1050, 1050]}, "fx": [], "sfx": [["knock", 0.08], ["sparkle", 0.6]]},
    {"set": "street", "time": "day",
     "text": "Quelle histoire ensuite ? Réponds un, deux ou trois en commentaire, ou propose ta propre idée. Le choix le plus voté décide de la suite. Abonne-toi pour voir la nouvelle histoire !",
     "choices": ["Évasion d'une île", "L'école la nuit", "Perdue en montagne"], "choices_at": 0.04, "choices_cta": "RÉPONDS 1, 2 OU 3 !",
     "countdown": 3, "hold": 3.2,
     "actors": [Y(x=540, y=2620, scale=1.4, act="think", face="happy")], "cam": {"z": [1.0, 1.04]}, "fx": ["vignette"], "sfx": [["tick", 0.75]]},
]}
json.dump(story, open("stories/hotel4.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes", sum(len(s.get("text", "")) + sum(len(l["text"]) for l in s.get("lines", [])) for s in story["scenes"]), "caractères")
