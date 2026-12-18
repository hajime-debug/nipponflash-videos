import json
# Série interactive (12h) — nouvel arc « L'école la nuit », épisode 1 (moteur 2D), pour le 2026-12-19.
# Vote de fin de l'arc « L'hôtel hanté » (hotel4, lu le 2026-12-18 au soir) : YouTube 0 commentaire (API YouTube Data v3) ;
# TikTok : la publication de hotel4 a échoué (« TikTok never published the video »), donc aucun commentaire à lire.
# Personne n'a voté -> Yuki choisit seule « L'école la nuit » (dit honnêtement dans la vidéo).
# Fiction (collège Hoshizora inventé). Faits réels affirmés :
#  - beaucoup d'écoles japonaises ont leurs « sept mystères » (gakkō no nana fushigi) : piano de la salle de musique qui joue seul,
#    portrait dont les yeux suivent, escalier qui gagne une marche la nuit — https://ja.wikipedia.org/wiki/学校の七不思議
#  - à l'entrée (getabako), les élèves enlèvent leurs chaussures et mettent des chaussons d'intérieur, les uwabaki — https://fr.wikipedia.org/wiki/Uwabaki
#  - la sonnerie de beaucoup d'écoles japonaises reprend la mélodie de Westminster (Big Ben) — https://en.wikipedia.org/wiki/Westminster_Quarters
Y = lambda **kw: {"id": "yuki", "style": "yuki_coat", **kw}
KEN = lambda **kw: {"id": "ken", "style": "ken", **kw}
GAR = lambda **kw: {"id": "gardien", "style": "gardien", **kw}
SUR = lambda **kw: {"id": "surv", "style": "surveillant", **kw}
EXT = {"set": "school_ext", "clock": "23:59"}
GET = {"set": "getabako"}
COR = {"set": "school_corridor", "plates": ["2-A", "2-B"]}
CLS = {"set": "classroom", "clock": "23:55"}

story = {"name": "ecolenuit1", "engine": "2d", "music": "suspense", "scenes": [
    {**EXT, "eyes": [2, 6], "fadeIn": 0.5,
     "text": "Dans mon collège, il y a sept mystères. Cette nuit, j'ai découvert le septième.",
     "badge": "ÉPISODE 1", "overlay": "L'ÉCOLE\\NLA NUIT", "overlay_red": True,
     "actors": [], "cam": {"z": [1.0, 1.15], "y": [900, 820]}, "fx": ["vignette"], "sfx": [["bell_far", 0.15]]},
    {**EXT,
     "text": "Personne n'a voté… alors j'ai choisi : l'école la nuit !",
     "actors": [Y(x=540, y=1760, scale=1.0, act="talk", face="determined")], "cam": {"z": [1.05, 1.2], "y": [1150, 1200]}, "fx": ["vignette", {"type": "exclaim", "at": 0.6}], "sfx": [["pop", 0.6]]},
    {**COR, "lampsOff": False,
     "text": "Au Japon, beaucoup d'écoles ont leurs sept mystères : un piano qui joue seul, un escalier qui gagne une marche la nuit…",
     "actors": [Y(x=540, y=1820, scale=1.1, act="think", face="think")], "cam": {"z": [1.0, 1.12], "y": [1100, 1100]}, "fx": ["vignette"], "sfx": [["creak", 0.6]]},
    {**EXT,
     "text": "Vingt-trois heures. J'ai oublié mon téléphone en classe. Avec Ken, on escalade le portail.",
     "actors": [Y(x=380, y=1880, scale=0.9, act="walk", to=[460, 1700], face="determined"), KEN(x=700, y=1880, scale=0.95, act="walk", to=[640, 1700], face="neutral")], "cam": {"z": [1.0, 1.1], "y": [1050, 1100]}, "fx": ["vignette"], "sfx": [["creak", 0.2], ["step", 0.5], ["step", 0.7]]},
    {**EXT,
     "lines": [{"text": "Entrer à l'école la nuit pour un téléphone ? T'es pas bien, Yuki !", "voice": "mid", "who": "Ken", "by": "ken"}],
     "actors": [Y(x=300, y=1780, scale=1.0, act="talk", face="determined"), KEN(x=780, y=1780, scale=1.02, act="talk", face="neutral", flip=True)], "cam": {"z": [1.1, 1.15], "y": [1200, 1200]}, "fx": ["vignette"], "sfx": []},
    {**GET,
     "text": "À l'entrée, au Japon, on enlève ses chaussures et on met ses chaussons d'école : les uwabaki.",
     "say": "À l'entrée, au Japon, on enlève ses chaussures et on met ses chaussons d'école : les ou-wa-baki.",
     "actors": [Y(x=540, y=1800, scale=1.1, act="hold", prop="slippers", face="happy")], "cam": {"z": [1.0, 1.1], "y": [1100, 1150]}, "fx": ["vignette"], "sfx": [["click", 0.3]]},
    {**GET,
     "lines": [{"text": "Des chaussons ? Je garde mes baskets, moi.", "voice": "mid", "who": "Ken", "by": "ken"}],
     "actors": [Y(x=300, y=1800, scale=0.95, act="idle", face="sad"), KEN(x=760, y=1800, scale=1.0, act="talk", face="laugh", flip=True)], "cam": {"z": [1.05, 1.15], "y": [1150, 1150]}, "fx": ["vignette"], "sfx": [["squeak", 0.6]]},
    {**GET, "open": [4, 3], "label": "3-Z",
     "text": "Un casier est ouvert. Étiquette : classe trois-Z. Mais il n'y a pas de classe trois-Z.",
     "actors": [], "cam": {"z": [1.0, 1.6], "x": [540, 790], "y": [960, 740]}, "fx": ["vignette", "red"], "sfx": [["creak", 0.1], ["heartbeat", 0.6]]},
    {**COR, "flicker": True,
     "text": "Le couloir est désert. Au loin, un piano se met à jouer… tout seul.",
     "actors": [Y(x=400, y=1800, scale=0.95, act="walk", to=[470, 1700], face="scared"), KEN(x=680, y=1800, scale=0.98, act="walk", to=[630, 1700], face="scared")], "cam": {"z": [1.0, 1.12], "y": [1000, 980]}, "fx": ["vignette"], "sfx": [["piano", 0.25]]},
    {**CLS, "phoneDesk": True, "dark": True,
     "text": "Mon téléphone est sur mon pupitre. Douze appels manqués.",
     "actors": [Y(x=300, y=1760, scale=1.0, act="point", face="surprised")], "cam": {"z": [1.0, 1.1], "y": [1050, 1050]}, "fx": ["vignette"], "sfx": [["ding", 0.4]]},
    {"set": "phone", "bars": 0, "clock": "23:56", "caller": "CLASSE 3-Z", "status": "12 appels manqués", "glitch": True,
     "lines": [{"text": "Tous de la classe trois-Z. Un message :", "voice": "narr", "who": "Yuki"},
               {"text": "Il manque un élève à l'appel.", "voice": "mechant", "who": "Message vocal"}],
     "actors": [], "cam": {"z": [1.0, 1.15]}, "fx": ["vignette", "red"], "sfx": [["static", 0.1], ["heartbeat", 0.7]]},
    {**COR,
     "lines": [{"text": "Vous deux ! Qu'est-ce que vous faites ici ?", "voice": "oldman", "who": "Le gardien", "by": "gardien"}],
     "actors": [GAR(x=540, y=1700, scale=1.0, act="point", prop="flashlight", face="angry")], "cam": {"z": [1.1, 1.25], "y": [1100, 1050]}, "fx": ["vignette", "flash"], "sfx": [["click", 0.05]]},
    {**COR,
     "lines": [{"text": "Toi, enlève tes chaussures ! La nuit, quelqu'un écoute le bruit des pas.", "voice": "oldman", "who": "Le gardien", "by": "gardien"}],
     "actors": [KEN(x=230, y=1780, scale=0.95, act="idle", face="surprised"), GAR(x=600, y=1720, scale=1.0, act="talk", face="angry", flip=True), Y(x=900, y=1800, scale=0.92, act="idle", face="scared", flip=True)], "cam": {"z": [1.0, 1.05], "y": [1100, 1100]}, "fx": ["vignette", {"type": "question", "at": 0.6, "target": "ken"}], "sfx": [["heartbeat", 0.7]]},
    {**COR,
     "text": "À sa ceinture, il y a une grosse clé dorée, gravée d'une horloge.",
     "actors": [GAR(x=540, y=2100, scale=1.6, act="hold", prop="key", face="sad")], "cam": {"z": [1.0, 1.1], "y": [1200, 1250]}, "fx": ["vignette"], "sfx": [["bell_far", 0.3]]},
    {**EXT,
     "lines": [{"text": "Sortez avant minuit. Et ne courez jamais.", "voice": "oldman", "who": "Le gardien"},
               {"text": "Mais l'horloge du clocher est bloquée sur vingt-trois heures cinquante-neuf.", "voice": "narr", "who": "Yuki"}],
     "actors": [], "cam": {"z": [1.4, 1.7], "x": [540, 540], "y": [500, 430]}, "fx": ["vignette"], "sfx": [["tick", 0.4], ["tick", 0.6]]},
    {**COR,
     "text": "Le gardien s'éloigne. Ken rigole… et garde ses baskets.",
     "actors": [GAR(x=520, y=1300, scale=0.5, act="walk", to=[540, 1150], face="neutral"), KEN(x=300, y=1800, scale=1.0, act="talk", face="laugh"), Y(x=780, y=1800, scale=0.96, act="idle", face="sad", flip=True)], "cam": {"z": [1.0, 1.05], "y": [1100, 1100]}, "fx": ["vignette"], "sfx": [["squeak", 0.5], ["squeak", 0.7]]},
    {**COR, "lampsOff": True, "dark": True,
     "text": "Minuit. La sonnerie retentit : la mélodie de Big Ben, comme dans beaucoup d'écoles japonaises. Personne ne l'a déclenchée.",
     "actors": [Y(x=420, y=1800, scale=1.0, act="scared", face="shock"), KEN(x=680, y=1800, scale=1.0, act="scared", face="scared")], "cam": {"z": [1.0, 1.12], "y": [1050, 1050]}, "fx": ["vignette", "dark"], "sfx": [["chime", 0.05]]},
    {**COR, "lampsOff": True, "dark": True,
     "lines": [{"text": "Fin de la récréation. Tous les élèves… en classe.", "voice": "mechant", "who": "Le Surveillant", "by": "surv"}],
     "actors": [SUR(x=540, y=1180, scale=0.38, act="talk", prop="whistle", face="angry")], "cam": {"z": [1.2, 1.6], "y": [1000, 980]}, "fx": ["vignette", "red"], "sfx": [["whistle", 0.05], ["boom", 0.7]]},
    {**COR, "lampsOff": True, "dark": True,
     "text": "Ken panique et court. Ses baskets crissent. La silhouette tourne la tête… vers lui.",
     "actors": [SUR(x=540, y=1220, scale=0.45, act="point", face="angry"), KEN(x=760, y=1800, scale=1.0, act="run_scared", to=[1000, 1600], face="scared"), Y(x=300, y=1820, scale=1.0, act="cower", face="scared")], "cam": {"z": [1.0, 1.05], "y": [1050, 1050]}, "fx": ["vignette", "shake"], "sfx": [["squeak", 0.15], ["squeak", 0.3], ["squeak", 0.45], ["whistle", 0.7]]},
    {**COR, "lampsOff": True, "dark": True,
     "text": "Moi, en chaussons, je ne fais aucun bruit. Il passe… sans me voir.",
     "actors": [Y(x=260, y=1820, scale=1.0, act="cower", face="scared"), SUR(x=820, y=1700, scale=0.9, act="walk", to=[980, 1680], face="angry", flip=False)], "cam": {"z": [1.0, 1.05], "y": [1100, 1100]}, "fx": ["vignette", {"type": "sweat", "target": "yuki"}], "sfx": [["heartbeat", 0.2], ["heartbeat", 0.5], ["step", 0.6]]},
    {"set": "school_corridor", "plates": ["3-A", "3-Z"], "redPlate": 1, "glowDoor": 1, "lampsOff": True, "dark": True,
     "text": "Ken s'est caché dans une classe. La plaque a changé : trois-Z.",
     "actors": [Y(x=300, y=1820, scale=1.0, act="idle", face="shock")], "cam": {"z": [1.0, 1.7], "x": [540, 900], "y": [1050, 560]}, "fx": ["vignette", "red"], "sfx": [["boom", 0.5]]},
    {**CLS, "clock": "00:00", "shadows": 5, "board": "CLASSE 3-Z\\nPRÉSENTS : 6", "boardRed": True, "writing": True, "dark": True,
     "text": "Par la vitre : des élèves d'ombre, immobiles. Et au milieu… Ken.",
     "actors": [KEN(x=570, y=1300, scale=0.42, act="sit+scared", face="scared")], "cam": {"z": [1.0, 1.1], "y": [1000, 1000]}, "fx": ["vignette"], "sfx": [["scratch", 0.2], ["heartbeat", 0.7]]},
    {"set": "phone", "bars": 0, "clock": "00:01", "caller": "Ken", "status": "appel en cours", "call": True, "glitch": True,
     "lines": [{"text": "Yuki… je n'arrive plus à me lever de ma chaise.", "voice": "mid", "who": "Ken"}],
     "actors": [], "cam": {"z": [1.0, 1.15]}, "fx": ["vignette", "red"], "sfx": [["static", 0.05]]},
    {**COR, "lampsOff": True, "dark": True,
     "lines": [{"text": "Il manque encore une élève.", "voice": "mechant", "who": "Le Surveillant", "by": "surv"},
               {"text": "Le sifflet se rapproche… de moi.", "voice": "narr", "who": "Yuki"}],
     "actors": [SUR(x=540, y=1500, scale=0.75, act="walk", to=[540, 1640], face="angry"), Y(x=200, y=1900, scale=1.05, act="cower", face="shock")], "cam": {"z": [1.0, 1.2], "y": [1100, 1150]}, "fx": ["vignette", "red", "shake"], "sfx": [["whistle", 0.1], ["heartbeat", 0.6], ["heartbeat", 0.8]]},
    {**COR, "lampsOff": True, "dark": True,
     "text": "Tu fais quoi ? Réponds un, deux ou trois en commentaire, ou propose ta propre idée. Le choix le plus voté décide de la suite. Abonne-toi pour voir l'épisode deux !",
     "choices": ["J'entre dans la 3-Z", "Je cherche le gardien", "Je cours vers la sortie"], "choices_at": 0.04, "choices_cta": "RÉPONDS 1, 2 OU 3 !",
     "countdown": 3, "hold": 3.2,
     "actors": [Y(x=540, y=2620, scale=1.4, act="think", face="scared")], "cam": {"z": [1.0, 1.04]}, "fx": ["vignette"], "sfx": [["tick", 0.75]]},
]}
json.dump(story, open("stories/ecolenuit1.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes", sum(len(s.get("text", "")) + sum(len(l["text"]) for l in s.get("lines", [])) for s in story["scenes"]), "caractères")
