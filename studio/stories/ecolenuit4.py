import json
# Série interactive (12h) — arc « L'école la nuit », épisode 4 sur 4 = FINAL (moteur 2D), pour le 2026-12-22.
# Vote de l'épisode 3 (ecolenuit3, lu le 2026-12-21 au soir) :
#  - YouTube f0TOAkd-B4A : 0 commentaire (API YouTube Data v3, gratuit).
#  - TikTok 7721710817435028775 : 0 commentaire (5 crédits remboursés).
#  -> aucun vote : Yuki choisit seule l'option la plus prenante, 1 « Je monte au clocher » (dit honnêtement dans la vidéo).
# Fin : HEUREUSE (vérité de l'arc) — l'horloge est remontée avec la clé dorée, la vraie sonnerie de fin de journée retentit,
# le Surveillant termine sa ronde (« La journée est finie. Rentrez chez vous. ») et disparaît ; les élèves d'ombre et Hiro sont libérés.
# Retournement : Tanabe, qui s'était enfui en 1987, fait exprès du bruit pour attirer le Surveillant loin du clocher.
# Fiction (collège Hoshizora inventé) ; aucun fait réel nouveau affirmé dans cet épisode (1987 -> 2026 = 39 ans).
Y = lambda **kw: {"id": "yuki", "style": "yuki_coat", **kw}
GAR = lambda **kw: {"id": "gardien", "style": "gardien", **kw}
SUR = lambda **kw: {"id": "surv", "style": "surveillant", **kw}
KEN = lambda **kw: {"id": "ken", "style": "ken", **kw}
HIRO = lambda **kw: {"id": "hiro", "style": "hiro", **kw}
COR = {"set": "school_corridor", "plates": ["3-Z", "3-B"], "redPlate": 0, "lampsOff": True, "dark": True}
CLS = {"set": "classroom", "clock": "23:59", "shadows": 5, "board": "APPEL : 3-Z\\nABSENTS : 1", "dark": True}
BEL = {"set": "belfry", "clock": "23:59"}

story = {"name": "ecolenuit4", "engine": "2d", "music": "suspense", "scenes": [
    {**CLS,
     "text": "Le sifflet approche. J'ai la clé dorée. Ce soir, l'horloge doit sonner… ou on reste ici pour toujours.",
     "badge": "ÉPISODE 4 – FINAL",
     "actors": [Y(x=540, y=1950, scale=1.2, act="hold", prop="key", face="determined")], "cam": {"z": [1.05, 1.2], "y": [1150, 1200]}, "fx": ["vignette", "red"], "sfx": [["whistle", 0.1], ["heartbeat", 0.5]]},
    {**CLS,
     "text": "Précédemment : j'ai libéré Ken. Mais Hiro refuse de partir sans les autres : seule l'horloge du clocher peut finir la journée.",
     "actors": [KEN(x=760, y=1850, scale=0.95, act="idle", face="scared", flip=True), HIRO(x=330, y=1900, scale=0.9, act="sit", face="sad")], "cam": {"z": [1.0, 1.06], "y": [1150, 1150]}, "fx": ["vignette"], "sfx": []},
    {**CLS,
     "text": "Personne n'a voté… alors je choisis seule : je monte au clocher !",
     "actors": [Y(x=540, y=1850, scale=1.05, act="point", face="determined")], "cam": {"z": [1.05, 1.15], "y": [1150, 1150]}, "fx": ["vignette", {"type": "exclaim", "at": 0.5}], "sfx": [["pop", 0.5]]},
    {**CLS,
     "lines": [{"text": "L'escalier du clocher est au bout du couloir. Marche au bord des marches : le bois ne grince pas.", "voice": "oldman", "who": "M. Tanabe", "by": "gardien"}],
     "actors": [GAR(x=720, y=1800, scale=1.0, act="talk", face="determined", flip=True), KEN(x=330, y=1850, scale=0.95, act="idle", face="scared")], "cam": {"z": [1.0, 1.06], "y": [1150, 1150]}, "fx": ["vignette"], "sfx": []},
    {**COR,
     "text": "Je marche lentement. Cette fois, je ne cours pas.",
     "actors": [Y(x=420, y=1860, scale=0.95, act="walk", to=[640, 1770], face="scared")], "cam": {"z": [1.0, 1.1], "y": [1100, 1100]}, "fx": ["vignette"], "sfx": [["heartbeat", 0.5]]},
    {**COR,
     "text": "Il passe juste à côté de moi. Je ne respire plus. Il continue sa ronde.",
     "actors": [SUR(x=700, y=1760, scale=0.9, act="walk", to=[880, 1700], prop="whistle", face="angry"), Y(x=300, y=1880, scale=0.95, act="cower", face="scared")], "cam": {"z": [1.0, 1.12], "y": [1100, 1100]}, "fx": ["vignette", "red"], "sfx": [["whistle", 0.2], ["heartbeat", 0.6]]},
    {**BEL, "dark": True,
     "text": "La porte du clocher. La clé dorée entre parfaitement. Clic.",
     "actors": [Y(x=540, y=1900, scale=1.1, act="hold", prop="key", face="surprised")], "cam": {"z": [1.0, 1.1], "y": [1150, 1150]}, "fx": ["vignette"], "sfx": [["click", 0.6], ["creak", 0.8]]},
    {**BEL, "dark": True,
     "text": "Je monte au bord des marches. Pas un seul grincement.",
     "actors": [Y(x=140, y=1700, scale=0.95, act="walk", to=[300, 1780], face="scared")], "cam": {"z": [1.0, 1.08], "y": [1150, 1150]}, "fx": ["vignette"], "sfx": [["step", 0.3], ["step", 0.6]]},
    {**BEL,
     "text": "En haut, derrière la grande horloge, une serrure gravée d'une horloge. Comme ma clé !",
     "actors": [Y(x=560, y=1880, scale=1.0, act="point", face="surprised")], "cam": {"z": [1.0, 1.15], "x": [540, 560], "y": [900, 1050]}, "fx": ["vignette", {"type": "exclaim", "at": 0.6}], "sfx": [["sparkle", 0.6]]},
    {**BEL,
     "text": "Je tourne la clé. Les engrenages grincent. Crrr… Beaucoup trop fort !",
     "turning": True,
     "actors": [Y(x=560, y=1880, scale=1.0, act="hold", prop="key", face="shock")], "cam": {"z": [1.05, 1.2], "y": [1100, 1100]}, "fx": ["vignette", "shake"], "sfx": [["creak", 0.3], ["creak", 0.6]]},
    {**COR, "far": True,
     "lines": [{"text": "Quelqu'un… touche à mon horloge.", "voice": "mechant", "who": "Le Surveillant"}],
     "actors": [], "cam": {"z": [1.0, 1.4], "y": [1000, 900]}, "fx": ["vignette", "red"], "sfx": [["whistle", 0.1]]},
    {**BEL, "dark": True, "turning": True,
     "text": "Le sifflet monte l'escalier. Il me reste huit tours !",
     "actors": [Y(x=560, y=2150, scale=1.5, act="cower", face="scared")], "cam": {"z": [1.0, 1.12], "y": [1250, 1300]}, "fx": ["vignette", "red", "shake"], "sfx": [["whistle", 0.15], ["step", 0.4], ["step", 0.6], ["heartbeat", 0.8]]},
    {**COR,
     "lines": [{"text": "Surveillant ! C'est moi, Tanabe ! En quatre-vingt-sept, je me suis sauvé. C'est moi que vous cherchez !", "voice": "oldman", "who": "M. Tanabe", "by": "gardien"}],
     "actors": [GAR(x=540, y=1830, scale=1.05, act="shock", face="determined")], "cam": {"z": [1.0, 1.1], "y": [1100, 1100]}, "fx": ["vignette", "red"], "sfx": [["step", 0.2], ["step", 0.35], ["step", 0.5], ["squeak", 0.7]]},
    {**BEL, "turning": True,
     "text": "Le sifflet redescend. Cette fois, Tanabe ne s'enfuit pas. Je tourne. Dix. Onze. Douze !",
     "actors": [Y(x=560, y=1880, scale=1.0, act="hold", prop="key", face="determined")], "cam": {"z": [1.0, 1.15], "y": [1100, 1100]}, "fx": ["vignette"], "sfx": [["click", 0.5], ["click", 0.7], ["click", 0.9]]},
    {**BEL, "clockTo": "00:00", "turning": True, "ring": True, "glow": True,
     "text": "Les aiguilles avancent. Minuit ! La vraie sonnerie de fin de journée résonne dans tout le collège.",
     "actors": [Y(x=560, y=1880, scale=1.0, act="cheer", face="happy")], "cam": {"z": [1.0, 1.1], "y": [900, 1000]}, "fx": ["vignette", {"type": "flash", "at": 0.3}], "sfx": [["chime", 0.25], ["bell_far", 0.6]]},
    {**COR,
     "lines": [{"text": "La journée est finie. Rentrez chez vous.", "voice": "mechant", "who": "Le Surveillant", "by": "surv"}],
     "actors": [SUR(x=760, y=1780, scale=0.95, act="talk", prop="whistle", face="neutral", flip=True), GAR(x=330, y=1850, scale=1.0, act="cower", face="scared")], "cam": {"z": [1.0, 1.08], "y": [1250, 1250]}, "fx": ["vignette", {"type": "flash", "at": 0.1}], "sfx": [["whistle", 0.05]]},
    {**COR,
     "text": "Ce n'était pas un monstre : juste un surveillant bloqué dans la nuit de l'orage, qui refaisait sa ronde depuis trente-neuf ans.",
     "actors": [SUR(x=540, y=1800, scale=1.0, act="nod", face="sad")], "cam": {"z": [1.0, 1.12], "y": [1100, 1100]}, "fx": ["vignette"], "sfx": [["bell_far", 0.4]]},
    {**COR,
     "text": "Il salue Tanabe… et disparaît. Sa ronde est finie.",
     "actors": [GAR(x=540, y=1850, scale=1.0, act="idle", face="surprised")], "cam": {"z": [1.0, 1.06], "y": [1100, 1100]}, "fx": [{"type": "flash", "at": 0.2}, "vignette"], "sfx": [["sparkle", 0.25]]},
    {"set": "classroom", "clock": "00:01", "shadows": 0, "board": "FIN DE LA\\nJOURNÉE",
     "text": "Dans la trois-Z, les ombres redeviennent des élèves, perdus pendant ses rondes. Ils rentrent enfin chez eux.",
     "actors": [HIRO(x=330, y=1880, scale=0.9, act="idle", face="happy"), KEN(x=760, y=1850, scale=0.95, act="cheer", face="happy", flip=True)], "cam": {"z": [1.0, 1.06], "y": [1150, 1150]}, "fx": ["vignette", {"type": "confetti", "at": 0.1}], "sfx": [["sparkle", 0.2]]},
    {"set": "classroom", "clock": "00:01", "shadows": 0, "board": "FIN DE LA\\nJOURNÉE",
     "lines": [{"text": "Tu es revenu, Tanabe. Cette fois, on rentre ensemble.", "voice": "boy", "who": "Hiro", "by": "hiro"},
               {"text": "Ensemble, Hiro. Promis.", "voice": "oldman", "who": "M. Tanabe", "by": "gardien"}],
     "actors": [HIRO(x=330, y=1880, scale=0.9, act="talk", face="happy"), GAR(x=740, y=1800, scale=1.0, act="cry", face="cry", flip=True)], "cam": {"z": [1.0, 1.06], "y": [1150, 1150]}, "fx": ["vignette"], "sfx": []},
    {"set": "school_ext", "dawn": True, "gateOpen": True, "clock": "07:30",
     "text": "Le lendemain, l'horloge marchait. Hiro a repris la troisième, trente-neuf ans en retard. Chaque soir, Tanabe l'attend au portail.",
     "actors": [HIRO(x=380, y=1880, scale=0.85, act="wave", face="happy"), GAR(x=700, y=1860, scale=0.95, act="wave", face="happy", flip=True)], "cam": {"z": [1.0, 1.05], "y": [1100, 1150]}, "fx": [], "sfx": [["chime", 0.6]]},
    {"set": "school_ext", "dawn": True, "gateOpen": True, "clock": "07:31",
     "lines": [{"text": "Ken ne quitte plus ses chaussons.", "voice": "narr", "who": "Yuki"},
               {"text": "Et mon téléphone ? Sur mon pupitre, depuis le début.", "voice": "narr", "who": "Yuki", "by": "yuki"}],
     "actors": [KEN(x=330, y=1880, scale=0.9, act="idle", prop="slippers", face="happy"), Y(x=720, y=1880, scale=0.95, act="phone", prop="phone", face="laugh", flip=True)], "cam": {"z": [1.0, 1.06], "y": [1150, 1150]}, "fx": [], "sfx": [["ding", 0.8]]},
    {"set": "school_ext", "dawn": True, "gateOpen": True, "clock": "07:32",
     "text": "Fin de l'histoire ! Demain : une nouvelle histoire. Laquelle ? Réponds un, deux ou trois en commentaire, ou propose ta propre idée. Abonne-toi !",
     "choices": ["L'île du typhon", "Le village oublié", "Perdus dans la neige"], "choices_at": 0.04, "choices_cta": "RÉPONDS 1, 2 OU 3 !",
     "countdown": 3, "hold": 3.2,
     "actors": [Y(x=540, y=2620, scale=1.4, act="wave", face="happy")], "cam": {"z": [1.0, 1.04]}, "fx": [], "sfx": [["tick", 0.75]]},
]}
json.dump(story, open("stories/ecolenuit4.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes", sum(len(s.get("text", "")) + sum(len(l["text"]) for l in s.get("lines", [])) for s in story["scenes"]), "caractères")
