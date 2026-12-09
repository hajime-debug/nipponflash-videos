import json
# Troischoses : format LISTE « 3 choses au Japon qui devraient exister partout » (voix ElevenLabs vidIQ, narration seule).
# Décors : street (toggles taxi / taxiDoor, fx rain), konbini (toggle kasa = support à housses de parapluie), house (toggle washlet).
# FAITS RÉELS :
# - Taxis : la plupart des taxis japonais ont une porte arrière gauche automatique, ouverte et refermée par le chauffeur
#   avec un levier depuis son siège ; on ne la claque pas (japan-guide.com « Taxis » e2021 ; Japan Times 2019-09-20
#   « Getting around Japan: taxis » ; explore.com « The Unexpected Taxi Rule Every Tourist Should Know In Japan »).
# - Parapluies : à l'entrée de nombreux magasins et bâtiments, un support distribue des housses en plastique pour les
#   parapluies mouillés (kasa-bukuro) (SoraNews24 2019-06-29 « etiquette of using Japan's plastic umbrella covers » ;
#   nippon.com « Umbrellas and Parasols in Japan »).
# - Toilettes : sièges chauffants et jets d'eau (Washlet de TOTO, 1980) ; l'Otohime (« princesse du son »), lancé par TOTO
#   en 1988, joue un bruit de chasse d'eau pour masquer les bruits, car beaucoup de femmes tiraient la chasse plusieurs fois
#   et gaspillaient l'eau (Kids Web Japan, web-japan.org « Toilets » ; Wikipédia « Sound Princess » ; TOTO, historique).
TAXI_CAM = {"type": "free", "from": [0, 8.5, 26], "to": [1, 8.0, 23], "look": [4.0, 4.0, 0]}
WC = {"type": "free", "from": [-10, 6.8, 4.0], "to": [-10, 6.5, 2.0], "look": [-10, 3.4, -10]}
Y = lambda **kw: {"id": "yuki", "style": "yuki_out", **kw}

story = {"name": "troischoses", "music": "upbeat", "scenes": [
    {"set": "street", "text": "Trois choses au Japon qui devraient exister partout. La numéro un va te surprendre !",
     "overlay": "3 CHOSES AU JAPON", "fx": ["petals"],
     "actors": [Y(pos=[0, 8], act="wave", face="laugh"), {"crowd": 8, "area": [-10, -12, 10, -2], "act": "walk", "seed": 5}],
     "cam": {"type": "orbit", "target": "yuki", "angle": [20, -5], "dist": [14, 11], "height": [5.5, 5], "lookY": 4.6}, "sfx": [["ding", 0.1], ["pop", 0.4]]},
    {"set": "street", "taxi": True, "taxiDoor": "closed", "text": "Numéro trois : le taxi. Il s'arrête, et je cherche la poignée…",
     "overlay": "N°3 : LE TAXI",
     "actors": [Y(pos=[8.0, 6.5], to=[5.2, 3.8], move=[0, 0.45], ry=210, act="walk", act2="think", act2At=0.5, face="happy", face2="think", faceAt=0.5)],
     "cam": TAXI_CAM, "sfx": [["swish", 0.2], ["tick", 0.6]]},
    {"set": "street", "taxi": True, "taxiDoor": "opening", "text": "Mais la porte arrière s'ouvre toute seule ! C'est le chauffeur qui l'ouvre depuis son siège.",
     "actors": [Y(pos=[5.4, 3.6], ry=-40, act="idle", act2="shock", act2At=0.45, face="neutral", face2="shock", faceAt=0.45)],
     "cam": {"type": "free", "from": [1, 7.5, 21], "to": [2, 7.2, 18.5], "look": [4.0, 4.0, 0]}, "sfx": [["swish", 0.3], ["gasp", 0.48]]},
    {"set": "street", "taxi": True, "taxiDoor": "open", "text": "C'est vrai : la plupart des taxis japonais ont cette porte automatique. Ne la claque pas, elle se referme toute seule !",
     "overlay": "FAIT RÉEL", "overlay_green": True,
     "actors": [Y(pos=[5.4, 3.6], ry=-20, act="thumbs", face="laugh")],
     "cam": TAXI_CAM, "sfx": [["bell_shrine", 0.1]]},
    {"set": "street", "fx": ["rain"], "text": "Numéro deux : il pleut, et j'entre au konbini avec mon parapluie trempé.",
     "overlay": "N°2 : LE PARAPLUIE",
     "actors": [Y(pos=[0, 2], to=[0, -8], move=[0, 1], ry=180, act="walk", face="neutral", prop="umbrella_open")],
     "cam": {"type": "free", "from": [6, 7, 16], "to": [5, 7, 8], "look": [0, 4, -6]}, "sfx": [["swish", 0.3]]},
    {"set": "konbini", "kasa": True, "text": "À l'entrée, je glisse le parapluie dans une housse en plastique. Plus une goutte par terre !",
     "actors": [Y(pos=[-3.8, 9.6], ry=-30, act="idle", face="surprised", face2="laugh", faceAt=0.6, prop="umbrella_bag")],
     "cam": {"type": "free", "from": [2, 7.5, 21], "to": [1, 7.0, 19], "look": [-4.5, 4.0, 8]}, "fx": [{"type": "sparkle", "target": "yuki", "at": 0.55}], "sfx": [["pop", 0.4], ["sparkle", 0.6]]},
    {"set": "house", "washlet": True, "tslip": False, "text": "Numéro un : les toilettes. Siège chauffant, jet d'eau, et plein de boutons !",
     "overlay": "N°1 : LES TOILETTES",
     "actors": [{"id": "yuki", "style": "yuki_tslip", "y": 0.9, "pos": [-8.2, -7.6], "ry": 20, "act": "think", "act2": "shock", "act2At": 0.55, "face": "think", "face2": "surprised", "faceAt": 0.55}],
     "cam": WC, "sfx": [["boing", 0.5]]},
    {"set": "house", "washlet": True, "tslip": False, "text": "Et ce bouton-là joue un bruit de chasse d'eau, pour couvrir les petits bruits gênants.",
     "actors": [{"id": "yuki", "style": "yuki_tslip", "y": 0.9, "pos": [-11.8, -7.8], "ry": 30, "act": "point", "act2": "clap", "act2At": 0.6, "face": "surprised", "face2": "laugh", "faceAt": 0.5}],
     "cam": {"type": "free", "from": [-9.5, 6.6, 2.5], "to": [-9.6, 6.4, 0.5], "look": [-9.8, 4.4, -10.5]}, "fx": [{"type": "notes", "target": "yuki"}], "sfx": [["pop", 0.2]]},
    {"set": "house", "washlet": True, "text": "Ça s'appelle l'Otohime, la princesse du son. Lancé en 1988, il évite de tirer la chasse pour rien.",
     "say": "Ça s'appelle l'Otohimé, la princesse du son. Lancé en mille neuf cent quatre-vingt-huit, il évite de tirer la chasse pour rien.",
     "overlay": "FAIT RÉEL", "overlay_green": True, "actors": [],
     "cam": {"type": "free", "from": [-8.0, 5.6, -5.5], "to": [-8.1, 5.3, -7.5], "look": [-8.2, 4.8, -11.6]}, "sfx": [["bell_shrine", 0.1]]},
    {"set": "street", "text": "Et toi, laquelle tu voudrais chez toi ? Un, deux ou trois ? Dis-le en commentaire !",
     "choices": ["Le taxi", "La housse", "Les toilettes"], "choices_at": 0.15, "choices_cta": "RÉPONDS 1, 2 OU 3 !", "hold": 1.5,
     "actors": [Y(pos=[0, 6], ry=0, act="think", act2="point", act2At=0.5, face="think", face2="laugh", faceAt=0.5)],
     "cam": {"type": "orbit", "target": "yuki", "angle": [-10, 10], "dist": [11, 10], "height": [5, 5], "lookY": 4.4}, "sfx": [["ding", 0.15]]},
    {"set": "street", "text": "Abonne-toi pour la suite !", "min": 3, "overlay": "ABONNE-TOI !", "overlay_at": 0.3, "fx": ["petals"],
     "actors": [Y(pos=[0, 6], to=[0, 12], move=[0, 0.7], act="walk", act2="wave", act2At=0.6, face="laugh"),
                {"crowd": 8, "area": [-10, -4, 10, 4], "act": "wave", "seed": 3}],
     "cam": {"type": "orbit", "target": "yuki", "angle": [15, -10], "dist": [13, 10], "height": [5.2, 5], "lookY": 4.6}, "sfx": [["sparkle", 0.5]]},
]}
for sc in story["scenes"]:
    if sc["set"] == "house": sc.setdefault("fov", 58)
json.dump(story, open("stories/troischoses.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes", sum(len(s.get("say", s.get("text", ""))) for s in story["scenes"]), "caractères (voix)")
