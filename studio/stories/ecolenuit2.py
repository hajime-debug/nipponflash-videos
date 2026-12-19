import json
# Série interactive (12h) — arc « L'école la nuit », épisode 2 (moteur 2D), pour le 2026-12-20.
# Vote de l'épisode 1 (ecolenuit1, lu le 2026-12-19 au soir) :
#  - YouTube DkUWcKBhmaI : 0 commentaire (API YouTube Data v3, gratuit).
#  - TikTok 7720969160284572961 : 2 commentaires (« 3 », « 🔥🔥🔥🔥🔥🔥 ») -> gagnant : 3 « Je cours vers la sortie » (1 vote).
#  Choix piégé : courir = faire du bruit -> le Surveillant entend Yuki ; elle perd un chausson et se tord la cheville ;
#  le gardien Tanabe la cache dans sa loge et révèle 1987 (horloge arrêtée par la foudre, son ami Hiro resté en 3-Z).
# Fiction (collège Hoshizora inventé) ; aucun fait réel nouveau affirmé dans cet épisode.
Y = lambda **kw: {"id": "yuki", "style": "yuki_coat", **kw}
GAR = lambda **kw: {"id": "gardien", "style": "gardien", **kw}
SUR = lambda **kw: {"id": "surv", "style": "surveillant", **kw}
EXT = {"set": "school_ext", "clock": "23:59"}
GET = {"set": "getabako", "dark": True}
COR = {"set": "school_corridor", "plates": ["2-A", "2-B"], "lampsOff": True, "dark": True}
LOG = {"set": "loge", "clock": "00:07", "photo": "3e B - 1987"}

story = {"name": "ecolenuit2", "engine": "2d", "music": "suspense", "scenes": [
    {**COR, "fadeIn": 0.3,
     "text": "J'ai couru. Et à l'école, la nuit… il ne faut jamais courir.",
     "badge": "ÉPISODE 2",
     "actors": [Y(x=540, y=1820, scale=1.05, act="run_scared", face="scared")], "cam": {"z": [1.15, 1.3], "y": [1150, 1150]}, "fx": ["vignette", "red"], "sfx": [["step", 0.1], ["step", 0.25], ["step", 0.4], ["whistle", 0.7]]},
    {**COR,
     "text": "Précédemment : Ken a couru en baskets. Il est prisonnier de la classe trois-Z, incapable de se lever.",
     "actors": [Y(x=540, y=1820, scale=1.0, act="cower", face="scared")], "cam": {"z": [1.0, 1.08], "y": [1100, 1100]}, "fx": ["vignette"], "sfx": [["heartbeat", 0.5]]},
    {**COR,
     "text": "Vous avez choisi le trois : je cours vers la sortie. Un seul vote… mais il a décidé de tout.",
     "actors": [Y(x=540, y=1800, scale=1.0, act="talk", face="determined")], "cam": {"z": [1.05, 1.15], "y": [1150, 1150]}, "fx": ["vignette", {"type": "exclaim", "at": 0.5}], "sfx": [["pop", 0.5]]},
    {**COR,
     "text": "Je fonce dans le couloir. Mes chaussons claquent sur le sol. Clac ! Clac !",
     "actors": [Y(x=300, y=1820, scale=1.0, act="run_scared", to=[820, 1700], face="scared")], "cam": {"z": [1.0, 1.05], "y": [1100, 1100]}, "fx": ["vignette", "shake"], "sfx": [["step", 0.15], ["step", 0.3], ["step", 0.45], ["step", 0.6], ["step", 0.75]]},
    {**COR,
     "lines": [{"text": "Interdit… de courir… dans les couloirs.", "voice": "mechant", "who": "Le Surveillant", "by": "surv"}],
     "actors": [SUR(x=540, y=1350, scale=0.55, act="point", prop="whistle", face="angry")], "cam": {"z": [1.2, 1.5], "y": [1050, 1000]}, "fx": ["vignette", "red"], "sfx": [["whistle", 0.05], ["boom", 0.8]]},
    {**GET,
     "text": "L'entrée ! Je pousse la porte… Fermée. Impossible de sortir.",
     "actors": [Y(x=540, y=1800, scale=1.05, act="shock", face="shock")], "cam": {"z": [1.0, 1.1], "y": [1100, 1100]}, "fx": ["vignette", "shake"], "sfx": [["door", 0.3], ["door", 0.55]]},
    {**GET,
     "text": "Je glisse. Ma cheville se tord. Un de mes chaussons part sous les casiers.",
     "actors": [Y(x=820, y=1800, scale=1.0, act="fall", face="cry")], "cam": {"z": [1.0, 1.12], "y": [1150, 1200]}, "fx": ["vignette", {"type": "flash", "at": 0.3}], "sfx": [["punch", 0.3], ["swish", 0.55]]},
    {**GET,
     "text": "Le sifflet se rapproche. Je ne peux même plus marcher.",
     "actors": [Y(x=540, y=1950, scale=1.1, act="sit+cower", face="cry")], "cam": {"z": [1.05, 1.2], "y": [1200, 1250]}, "fx": ["vignette", "red", {"type": "sweat", "target": "yuki"}], "sfx": [["whistle", 0.2], ["heartbeat", 0.5], ["heartbeat", 0.75]]},
    {**GET,
     "text": "Une main m'attrape par le bras… et me tire dans le noir.",
     "actors": [], "cam": {"z": [1.0, 1.3], "y": [1100, 1100]}, "fx": ["vignette", {"type": "blackout", "at": 0.55}], "sfx": [["swish", 0.4], ["door", 0.7]]},
    {**LOG,
     "lines": [{"text": "Chut ! Je t'avais dit de ne jamais courir.", "voice": "oldman", "who": "Le gardien", "by": "gardien"}],
     "actors": [GAR(x=760, y=1780, scale=1.0, act="talk", prop="flashlight", face="angry", flip=True), Y(x=330, y=1830, scale=0.95, act="scared", face="scared")], "cam": {"z": [1.0, 1.08], "y": [1150, 1150]}, "fx": ["vignette"], "sfx": []},
    {**LOG, "doorShadow": True,
     "text": "Derrière la vitre de la porte, une silhouette à casquette passe… et s'arrête.",
     "actors": [], "cam": {"z": [1.0, 1.5], "x": [540, 330], "y": [1000, 800]}, "fx": ["vignette", "red"], "sfx": [["whistle", 0.15], ["heartbeat", 0.55], ["heartbeat", 0.8]]},
    {**LOG,
     "lines": [{"text": "Il est aveugle. Il chasse au bruit. Ne respire même pas.", "voice": "oldman", "who": "Le gardien", "by": "gardien"}],
     "actors": [GAR(x=700, y=1780, scale=1.0, act="talk", face="scared", flip=True), Y(x=330, y=1830, scale=0.95, act="cower", face="scared")], "cam": {"z": [1.05, 1.12], "y": [1150, 1150]}, "fx": ["vignette", {"type": "sweat", "target": "gardien"}], "sfx": [["tick", 0.5]]},
    {**LOG,
     "text": "Le sifflet s'éloigne. Au mur, une vieille photo de classe : mille neuf cent quatre-vingt-sept.",
     "actors": [], "cam": {"z": [1.0, 1.8], "x": [540, 950], "y": [1000, 470]}, "fx": ["vignette"], "sfx": [["whistle", 0.1]]},
    {**LOG, "photoMark": True,
     "lines": [{"text": "Je m'appelle Tanabe. Le garçon de droite, c'est moi. Celui de gauche… c'est Hiro, mon meilleur ami.", "voice": "oldman", "who": "M. Tanabe"}],
     "actors": [], "cam": {"z": [1.8, 1.9], "x": [950, 950], "y": [470, 470]}, "fx": ["vignette"], "sfx": []},
    {**LOG,
     "lines": [{"text": "Cette nuit-là, la foudre a frappé le clocher. L'horloge s'est arrêtée à vingt-trois heures cinquante-neuf.", "voice": "oldman", "who": "M. Tanabe", "by": "gardien"}],
     "actors": [GAR(x=700, y=1780, scale=1.05, act="sit+talk", face="sad", flip=True)], "cam": {"z": [1.0, 1.1], "y": [1150, 1150]}, "fx": ["vignette", {"type": "lightning", "at": 0.3}], "sfx": [["thunder", 0.3]]},
    {**LOG,
     "lines": [{"text": "Le surveillant faisait sa dernière ronde. Pour lui, la journée d'école ne s'est jamais terminée.", "voice": "oldman", "who": "M. Tanabe", "by": "gardien"}],
     "actors": [GAR(x=700, y=1780, scale=1.05, act="sit+talk", face="sad", flip=True), Y(x=320, y=1830, scale=0.95, act="idle", face="surprised")], "cam": {"z": [1.0, 1.05], "y": [1150, 1150]}, "fx": ["vignette"], "sfx": [["bell_far", 0.5]]},
    {**LOG,
     "lines": [{"text": "Hiro a couru. Il a été pris. Et moi… je me suis enfui. Je l'ai laissé.", "voice": "oldman", "who": "M. Tanabe", "by": "gardien"},
               {"text": "Les chaussons du casier trois-Z… c'étaient les siens ?", "voice": "narr", "who": "Yuki", "by": "yuki"}],
     "actors": [GAR(x=720, y=1780, scale=1.05, act="sit+cry", face="cry", flip=True), Y(x=320, y=1830, scale=0.95, act="talk", face="sad")], "cam": {"z": [1.0, 1.08], "y": [1150, 1150]}, "fx": ["vignette"], "sfx": []},
    {"set": "phone", "bars": 1, "clock": "00:09", "caller": "Ken", "status": "appel en cours", "call": True, "glitch": True,
     "lines": [{"text": "Yuki ! À côté de moi, il y a un garçon en vieil uniforme. Il s'appelle Hiro… et il croit qu'on est en quatre-vingt-sept !", "voice": "mid", "who": "Ken"}],
     "actors": [], "cam": {"z": [1.0, 1.15]}, "fx": ["vignette", "red"], "sfx": [["static", 0.05], ["heartbeat", 0.8]]},
    {**LOG,
     "lines": [{"text": "Mon ami Hiro a toujours quatorze ans. Il m'attend depuis tout ce temps.", "voice": "oldman", "who": "M. Tanabe", "by": "gardien"}],
     "actors": [GAR(x=620, y=2100, scale=1.6, act="hold", prop="key", face="cry")], "cam": {"z": [1.0, 1.1], "y": [1200, 1250]}, "fx": ["vignette"], "sfx": [["bell_far", 0.4]]},
    {**LOG,
     "text": "Il serre sa clé dorée, gravée d'une horloge. « Elle ouvre le clocher. Je n'ai jamais osé y monter. »",
     "actors": [GAR(x=540, y=2100, scale=1.6, act="hold", prop="key", face="sad")], "cam": {"z": [1.1, 1.3], "y": [1250, 1300]}, "fx": ["vignette"], "sfx": [["tick", 0.4], ["tick", 0.6]]},
    {"set": "phone", "bars": 0, "clock": "00:11", "caller": "Ken", "status": "appel en cours", "call": True, "glitch": True,
     "lines": [{"text": "Yuki… mes mains deviennent grises. Comme les ombres.", "voice": "mid", "who": "Ken"}],
     "actors": [], "cam": {"z": [1.1, 1.25]}, "fx": ["vignette", "red", "shake"], "sfx": [["static", 0.05], ["static", 0.6]]},
    {**LOG, "doorShadow": True, "handle": True, "under": True, "dark": True,
     "lines": [{"text": "Le sifflet s'arrête juste derrière la porte. La poignée tourne.", "voice": "narr", "who": "Yuki"},
               {"text": "L'élève Yuki… est absente.", "voice": "mechant", "who": "Le Surveillant"}],
     "actors": [Y(x=760, y=1800, scale=0.9, act="cower", face="shock", flip=True)], "cam": {"z": [1.0, 1.15], "x": [540, 500], "y": [1100, 1000]}, "fx": ["vignette", "red", "shake"], "sfx": [["whistle", 0.05], ["creak", 0.35], ["heartbeat", 0.6], ["boom", 0.85]]},
    {**LOG, "doorShadow": True, "dark": True,
     "text": "Tu fais quoi ? Réponds un, deux ou trois en commentaire, ou propose ta propre idée. Le choix le plus voté décide de la suite. Abonne-toi pour voir l'épisode trois !",
     "choices": ["On ne bouge plus", "Je lance mon chausson", "Je saute par la fenêtre"], "choices_at": 0.04, "choices_cta": "RÉPONDS 1, 2 OU 3 !",
     "countdown": 3, "hold": 3.2,
     "actors": [Y(x=540, y=2620, scale=1.4, act="think", face="scared")], "cam": {"z": [1.0, 1.04]}, "fx": ["vignette"], "sfx": [["tick", 0.75]]},
]}
json.dump(story, open("stories/ecolenuit2.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes", sum(len(s.get("text", "")) + sum(len(l["text"]) for l in s.get("lines", [])) for s in story["scenes"]), "caractères")
