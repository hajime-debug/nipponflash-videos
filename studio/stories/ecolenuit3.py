import json
# Série interactive (12h) — arc « L'école la nuit », épisode 3 sur 4 (moteur 2D), pour le 2026-12-21.
# Vote de l'épisode 2 (ecolenuit2, lu le 2026-12-20 au soir) :
#  - YouTube iTSZprA_gNo : 1 commentaire (« 1 », 2 j'aime) via l'API YouTube Data v3 (gratuit).
#  - TikTok 7721339773171879201 : 0 commentaire (5 crédits remboursés).
#  -> gagnant : 1 « On ne bouge plus » (1 vote). Choix prudent mais lent : le Surveillant s'en va, mais Ken devient plus gris.
# Règle révélée (vérité de l'arc) : un élève de la 3-Z est libéré si on entre sans bruit, qu'on l'appelle par son prénom
# et qu'on lui met des chaussons. Hiro refuse de partir sans les autres : seule l'horloge du clocher libère tout le monde.
# Fiction (collège Hoshizora inventé) ; aucun fait réel nouveau affirmé dans cet épisode.
Y = lambda **kw: {"id": "yuki", "style": "yuki_coat", **kw}
GAR = lambda **kw: {"id": "gardien", "style": "gardien", **kw}
SUR = lambda **kw: {"id": "surv", "style": "surveillant", **kw}
KEN = lambda **kw: {"id": "ken", "style": "ken", **kw}
KENG = lambda **kw: {"id": "ken", "style": "ken_grey", **kw}
HIRO = lambda **kw: {"id": "hiro", "style": "hiro", **kw}
GET = {"set": "getabako", "dark": True}
COR = {"set": "school_corridor", "plates": ["3-Z", "3-B"], "redPlate": 0, "glowDoor": 0, "lampsOff": True, "dark": True}
LOG = {"set": "loge", "clock": "00:12", "photo": "3e B - 1987"}
CLS = {"set": "classroom", "clock": "23:59", "shadows": 5, "board": "APPEL : 3-Z\\nABSENTS : 1", "dark": True}

story = {"name": "ecolenuit3", "engine": "2d", "music": "suspense", "scenes": [
    {**LOG, "doorShadow": True, "handle": True, "dark": True, "fadeIn": 0.3,
     "text": "La poignée tourne. Il est juste derrière la porte. Interdit de faire le moindre bruit.",
     "badge": "ÉPISODE 3",
     "actors": [Y(x=540, y=1820, scale=1.05, act="cower", face="scared")], "cam": {"z": [1.1, 1.25], "y": [1150, 1150]}, "fx": ["vignette", "red"], "sfx": [["creak", 0.1], ["heartbeat", 0.5]]},
    {**LOG, "dark": True,
     "text": "Précédemment : le gardien, monsieur Tanabe, m'a cachée dans sa loge. Son ami Hiro est prisonnier de la trois-Z depuis mille neuf cent quatre-vingt-sept.",
     "actors": [GAR(x=720, y=1780, scale=1.0, act="scared", face="scared", flip=True), Y(x=330, y=1830, scale=0.95, act="cower", face="scared")], "cam": {"z": [1.0, 1.06], "y": [1150, 1150]}, "fx": ["vignette"], "sfx": []},
    {**LOG, "dark": True,
     "text": "Vous avez choisi le un : on ne bouge plus. Pas un geste. Pas un souffle.",
     "actors": [Y(x=540, y=1800, scale=1.0, act="idle", face="determined")], "cam": {"z": [1.05, 1.15], "y": [1150, 1150]}, "fx": ["vignette", {"type": "exclaim", "at": 0.5}], "sfx": [["pop", 0.4]]},
    {**LOG, "dark": True,
     "text": "La porte s'ouvre lentement. Deux yeux rouges fouillent le noir.",
     "actors": [SUR(x=540, y=1600, scale=0.85, act="idle", prop="whistle", face="angry")], "cam": {"z": [1.0, 1.25], "y": [1050, 950]}, "fx": ["vignette", "red"], "sfx": [["creak", 0.1], ["heartbeat", 0.6]]},
    {**LOG, "dark": True,
     "text": "Je retiens ma respiration. Ma cheville me brûle. Je ne bouge pas.",
     "actors": [Y(x=540, y=2150, scale=1.6, act="cower", face="scared")], "cam": {"z": [1.0, 1.1], "y": [1250, 1300]}, "fx": ["vignette", {"type": "sweat", "target": "yuki"}], "sfx": [["heartbeat", 0.2], ["heartbeat", 0.5], ["heartbeat", 0.8]]},
    {**LOG, "dark": True,
     "lines": [{"text": "Silence… Tous les élèves sont en classe.", "voice": "mechant", "who": "Le Surveillant", "by": "surv"}],
     "actors": [SUR(x=540, y=1600, scale=0.85, act="talk", prop="whistle", face="angry")], "cam": {"z": [1.2, 1.4], "y": [1000, 950]}, "fx": ["vignette", "red"], "sfx": [["tick", 0.6]]},
    {**LOG, "dark": True,
     "text": "Il reste là. Une minute. Deux minutes. Le tic-tac de l'horloge me paraît énorme.",
     "actors": [], "cam": {"z": [1.0, 1.7], "x": [540, 540], "y": [1000, 700]}, "fx": ["vignette"], "sfx": [["tick", 0.15], ["tick", 0.35], ["tick", 0.55], ["tick", 0.75]]},
    {**LOG,
     "text": "Enfin, la porte se referme. Le sifflet s'éloigne vers l'étage.",
     "actors": [Y(x=330, y=1830, scale=0.95, act="sit", face="sad"), GAR(x=740, y=1780, scale=1.0, act="idle", face="surprised", flip=True)], "cam": {"z": [1.0, 1.05], "y": [1150, 1150]}, "fx": ["vignette"], "sfx": [["door", 0.1], ["whistle", 0.5]]},
    {**LOG,
     "lines": [{"text": "Il ne nous a pas vus. Il n'a rien entendu. Le silence, c'est notre seule arme.", "voice": "oldman", "who": "M. Tanabe", "by": "gardien"}],
     "actors": [GAR(x=700, y=1780, scale=1.0, act="talk", face="determined", flip=True), Y(x=330, y=1830, scale=0.95, act="idle", face="surprised")], "cam": {"z": [1.0, 1.08], "y": [1150, 1150]}, "fx": ["vignette"], "sfx": []},
    {"set": "phone", "bars": 1, "clock": "00:19", "caller": "Ken", "status": "appel en cours", "call": True, "glitch": True,
     "lines": [{"text": "Yuki… le gris monte jusqu'à mes coudes. J'ai du mal… à parler.", "voice": "mid", "who": "Ken"}],
     "actors": [], "cam": {"z": [1.0, 1.15]}, "fx": ["vignette", "red"], "sfx": [["static", 0.05], ["heartbeat", 0.7]]},
    {**LOG,
     "text": "On a attendu trop longtemps. Il faut sortir Ken de là. Tout de suite.",
     "actors": [Y(x=540, y=1800, scale=1.05, act="point", face="determined")], "cam": {"z": [1.05, 1.15], "y": [1150, 1150]}, "fx": ["vignette", "shake"], "sfx": [["drum", 0.4]]},
    {**LOG,
     "lines": [{"text": "Il y a un moyen. Entrer sans bruit. L'appeler par son prénom. Et lui mettre des chaussons.", "voice": "oldman", "who": "M. Tanabe", "by": "gardien"},
               {"text": "Un élève en règle ne peut pas rester dans la trois-Z.", "voice": "oldman", "who": "M. Tanabe", "by": "gardien"}],
     "actors": [GAR(x=700, y=1780, scale=1.0, act="talk", face="sad", flip=True), Y(x=330, y=1830, scale=0.95, act="think", face="surprised")], "cam": {"z": [1.0, 1.06], "y": [1150, 1150]}, "fx": ["vignette"], "sfx": [["bell_far", 0.6]]},
    {**GET, "open": [4, 2], "label": "3-Z",
     "text": "À l'entrée, je récupère mon chausson sous les casiers. Et dans le casier trois-Z… les chaussons de Hiro.",
     "actors": [Y(x=540, y=1820, scale=1.05, act="hold", prop="slippers", face="determined")], "cam": {"z": [1.0, 1.1], "y": [1100, 1100]}, "fx": ["vignette"], "sfx": [["swish", 0.3], ["click", 0.7]]},
    {**COR,
     "text": "On avance pas à pas. Au bout du couloir, la plaque brille en rouge : trois-Z.",
     "actors": [Y(x=560, y=1840, scale=0.95, act="walk", to=[700, 1760], face="scared"), GAR(x=160, y=1860, scale=0.95, act="walk", to=[300, 1780], face="scared")], "cam": {"z": [1.0, 1.1], "y": [1100, 1100]}, "fx": ["vignette", "red"], "sfx": [["heartbeat", 0.5]]},
    {**CLS,
     "text": "Dans la classe, cinq ombres assises. Et au milieu… Ken. Tout gris.",
     "actors": [KENG(x=540, y=1900, scale=0.95, act="sit", face="sad")], "cam": {"z": [1.0, 1.15], "y": [1150, 1200]}, "fx": ["vignette"], "sfx": [["static", 0.2], ["heartbeat", 0.6]]},
    {**CLS,
     "lines": [{"text": "Ken. C'est moi, Yuki.", "voice": "whisper", "who": "Yuki", "by": "yuki"},
               {"text": "Je lui glisse les chaussons aux pieds.", "voice": "narr", "who": "Yuki"}],
     "actors": [KENG(x=640, y=1900, scale=0.95, act="sit", face="sad"), Y(x=330, y=1840, scale=0.95, act="hold", prop="slippers", face="sad")], "cam": {"z": [1.05, 1.12], "y": [1150, 1150]}, "fx": ["vignette"], "sfx": [["swish", 0.6]]},
    {**CLS,
     "lines": [{"text": "Regarde mes mains ! Elles reprennent leur couleur ! Je peux bouger !", "voice": "mid", "who": "Ken", "by": "ken"}],
     "actors": [KEN(x=640, y=1900, scale=0.95, act="sit+shock", face="surprised"), Y(x=330, y=1840, scale=0.95, act="cheer", face="happy")], "cam": {"z": [1.0, 1.08], "y": [1150, 1150]}, "fx": ["vignette", {"type": "flash", "at": 0.1}], "sfx": [["sparkle", 0.1]]},
    {**CLS,
     "lines": [{"text": "Tanabe ? C'est toi ? Pourquoi tu es devenu si vieux ?", "voice": "boy", "who": "Hiro", "by": "hiro"},
               {"text": "Pardon, Hiro. Je suis enfin revenu te chercher.", "voice": "oldman", "who": "M. Tanabe", "by": "gardien"}],
     "actors": [HIRO(x=330, y=1900, scale=0.9, act="sit", face="surprised"), GAR(x=760, y=1800, scale=1.0, act="cry", face="cry", flip=True)], "cam": {"z": [1.0, 1.06], "y": [1150, 1150]}, "fx": ["vignette"], "sfx": [["bell_far", 0.3]]},
    {**CLS,
     "lines": [{"text": "Je ne pars pas sans les autres. Seule l'horloge du clocher peut finir la journée.", "voice": "boy", "who": "Hiro", "by": "hiro"}],
     "actors": [HIRO(x=540, y=2050, scale=1.3, act="sit+talk", face="determined")], "cam": {"z": [1.0, 1.1], "y": [1200, 1250]}, "fx": ["vignette"], "sfx": [["tick", 0.5]]},
    {**CLS,
     "text": "Ken se lève d'un coup. Sa chaise racle le sol. Criiic !",
     "actors": [KEN(x=540, y=1850, scale=1.0, act="shock", face="shock")], "cam": {"z": [1.0, 1.2], "y": [1150, 1150]}, "fx": ["vignette", "red", "shake"], "sfx": [["creak", 0.2], ["squeak", 0.3], ["boom", 0.7]]},
    {**COR, "far": True,
     "lines": [{"text": "Un élève… debout… pendant l'appel.", "voice": "mechant", "who": "Le Surveillant"}],
     "actors": [], "cam": {"z": [1.0, 1.4], "y": [1000, 900]}, "fx": ["vignette", "red"], "sfx": [["whistle", 0.05], ["whistle", 0.6]]},
    {**CLS,
     "text": "Le sifflet revient, de plus en plus près. Monsieur Tanabe me met la clé dorée dans la main.",
     "actors": [GAR(x=540, y=2100, scale=1.5, act="hold", prop="key", face="scared")], "cam": {"z": [1.0, 1.12], "y": [1250, 1300]}, "fx": ["vignette", "red", "shake"], "sfx": [["whistle", 0.1], ["heartbeat", 0.5], ["heartbeat", 0.75]]},
    {**CLS,
     "text": "Tu fais quoi ? Réponds un, deux ou trois en commentaire, ou propose ta propre idée. Le prochain épisode est le dernier : ton choix décide de la fin ! Abonne-toi pour voir l'épisode quatre !",
     "choices": ["Je monte au clocher", "On attend l'aube", "Ken fait diversion"], "choices_at": 0.04, "choices_cta": "RÉPONDS 1, 2 OU 3 !",
     "countdown": 3, "hold": 3.2,
     "actors": [Y(x=540, y=2620, scale=1.4, act="hold", prop="key", face="scared")], "cam": {"z": [1.0, 1.04]}, "fx": ["vignette"], "sfx": [["tick", 0.75]]},
]}
json.dump(story, open("stories/ecolenuit3.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes", sum(len(s.get("text", "")) + sum(len(l["text"]) for l in s.get("lines", [])) for s in story["scenes"]), "caractères")
