import json
# Vraioufaux : format VRAI OU FAUX (3 affirmations, choix VRAI / FAUX + compte à rebours de 3 s, puis la réponse). Voix OmniVoice (narr).
# Décors : street (nouveaux toggles "escalator" + "escCity" tokyo|osaka, "koban"), ninja_village (mont Fuji au fond, torii).
# FAITS RÉELS :
# - Escalators : à Tokyo on se tient à gauche (côté droit laissé libre), dans la région d'Osaka (Kansai) à droite. L'habitude
#   d'Osaka a été encouragée par la gare Hankyu d'Umeda à la fin des années 1960, puis répandue par l'Exposition universelle
#   d'Osaka de 1970 (KCP International 2024-07 « Escalator Etiquette in Japan: A Tale of Two Regions » ; Japan Times
#   2015-04-01 « Osaka minds the nationwide escalator gap » ; Wikipédia « Escalator etiquette »).
# - Mont Fuji : tout ce qui est au-dessus de la 8e station appartient au sanctuaire shinto Fujisan Hongū Sengen Taisha.
#   Tokugawa Ieyasu l'a donné au sanctuaire en 1606 ; nationalisé à l'ère Meiji ; procès gagné par le sanctuaire en 1974
#   (Cour suprême) ; sommet rendu au sanctuaire en 2004 (nippon.com « Japan's Highest Shrine: Fujisan Hongū Sengen Taisha » ;
#   Mental Floss « 13 Facts About Mount Fuji »).
# - Argent perdu : en 2025, environ 4,5 milliards de yens en espèces ont été rapportés comme objets trouvés à la police de
#   Tokyo, dont environ 3,23 milliards (~70 %) rendus aux propriétaires (NHK World Japan, repris par Mothership 2026-03
#   « cash missing tokyo » ; en 2024 : 4,49 milliards, SoraNews24 2025-03-20).
Y = lambda **kw: {"id": "yuki", "style": "yuki", **kw}
ESC_CAM = {"type": "free", "from": [8, 8.5, 25], "to": [7, 8, 22], "look": [0, 5, -6]}

def rider(i, lane, z0, z1, act="idle", style=None, face="neutral"):
    # sur l'escalator : la marche est à y = (2 - z) / 2
    return {"id": f"r{i}", "style": style or f"crowd{(i * 5 + 2) % 12}", "pos": [lane, z0], "to": [lane, z1], "y": (2 - z0) / 2, "yTo": (2 - z1) / 2,
            "ry": 180, "act": act, "face": face, "phase": i * 0.7}

def riders(stand_x, walk_x):
    out = [rider(k, stand_x, 1.2 - k * 2.6, -2.2 - k * 2.6) for k in range(4)]
    out += [rider(10 + k, walk_x, 1.6 - k * 4.5, -6.5 - k * 4.0, act="walk") for k in range(2)]
    return out

story = {"name": "vraioufaux", "music": "upbeat", "scenes": [
    {"set": "street", "text": "Vrai ou faux ? Trois questions sur le Japon. Compte tes bonnes réponses !",
     "overlay": "VRAI OU FAUX ?", "fx": ["petals"],
     "actors": [Y(pos=[0, 8], act="wave", act2="think", act2At=0.6, face="laugh", face2="think", faceAt=0.6), {"crowd": 8, "area": [-10, -12, 10, -2], "act": "walk", "seed": 4}],
     "cam": {"type": "orbit", "target": "yuki", "angle": [20, -5], "dist": [14, 11], "height": [5.5, 5], "lookY": 4.6}, "sfx": [["ding", 0.1], ["pop", 0.5]]},
    # Q1
    {"set": "street", "escalator": True, "escCity": "tokyo",
     "text": "Question un. À Tokyo, sur l'escalator, on reste à gauche. Mais à Osaka, on reste à droite. Vrai ou faux ?",
     "overlay": "N°1", "choices": ["VRAI", "FAUX"], "choices_at": 0.62, "choices_cta": "TA RÉPONSE ?", "countdown": 3, "hold": 3.2,
     "actors": riders(-1.3, 1.3) + [Y(pos=[5.2, 4.5], ry=-25, act="think", face="think")],
     "cam": ESC_CAM, "sfx": [["ding", 0.05], ["tick", 0.8], ["tick", 0.87], ["tick", 0.94]]},
    {"set": "street", "escalator": True, "escCity": "osaka",
     "text": "Vrai ! Tokyo à gauche, Osaka à droite. Cette habitude est née dans une gare d'Osaka, puis l'Exposition universelle de 1970 l'a répandue.",
     "say": "Vrai ! Tokyo à gauche, Osaka à droite. Cette habitude est née dans une gare d'Osaka, puis l'Exposition universelle de mille neuf cent soixante-dix l'a répandue.",
     "overlay": "VRAI !", "overlay_green": True,
     "actors": riders(1.3, -1.3) + [Y(pos=[-5.2, 4.5], ry=25, act="cheer", face="laugh")],
     "cam": {"type": "free", "from": [-8, 8.5, 25], "to": [-7, 8, 22], "look": [0, 5, -6]}, "sfx": [["bell_shrine", 0.05], ["sparkle", 0.1]]},
    # Q2
    {"set": "ninja_village",
     "text": "Question deux. Le sommet du mont Fuji appartient à l'État japonais. Vrai ou faux ?",
     "overlay": "N°2", "choices": ["VRAI", "FAUX"], "choices_at": 0.5, "choices_cta": "TA RÉPONSE ?", "countdown": 3, "hold": 3.2,
     "actors": [Y(pos=[2.2, 16], ry=10, act="think", face="think")],
     "cam": {"type": "free", "from": [4, 4.5, 30], "to": [3.5, 4.8, 27], "look": [-4, 12, -100]}, "sfx": [["ding", 0.05], ["tick", 0.8], ["tick", 0.87], ["tick", 0.94]]},
    {"set": "ninja_village",
     "text": "Faux ! Au-dessus de la huitième station, le sommet appartient à un sanctuaire shinto. Le shogun Tokugawa le lui avait offert en 1606, et l'État le lui a rendu en 2004 !",
     "say": "Faux ! Au-dessus de la huitième station, le sommet appartient à un sanctuaire shinto. Le shogoune Tokugawa le lui avait offert en seize cent six, et l'État le lui a rendu en deux mille quatre !",
     "overlay": "FAUX !", "overlay_red": True,
     "actors": [Y(pos=[1.5, 7], ry=15, act="shock", act2="point", act2At=0.45, face="shock", face2="laugh", faceAt=0.45)],
     "cam": {"type": "free", "from": [3.5, 4.5, 21], "to": [3, 4.8, 18], "look": [-4, 12, -100]}, "sfx": [["boing", 0.05], ["bell_shrine", 0.3]]},
    # Q3
    {"set": "street", "koban": True,
     "text": "Question trois. À Tokyo, si tu perds ton argent dans la rue, tu ne le reverras jamais. Vrai ou faux ?",
     "overlay": "N°3", "choices": ["VRAI", "FAUX"], "choices_at": 0.55, "choices_cta": "TA RÉPONSE ?", "countdown": 3, "hold": 3.2,
     "actors": [Y(pos=[0.5, 3], ry=10, act="think", face="sad", face2="think", faceAt=0.4)],
     "cam": {"type": "free", "from": [4, 6.5, 16], "to": [3.5, 6.2, 13.5], "look": [-4, 4.5, -5]}, "sfx": [["ding", 0.05], ["tick", 0.8], ["tick", 0.87], ["tick", 0.94]]},
    {"set": "street", "koban": True,
     "text": "Faux ! En 2025, les gens ont rapporté 4,5 milliards de yens perdus à la police de Tokyo. Et 70 % ont été rendus à leur propriétaire !",
     "say": "Faux ! En deux mille vingt-cinq, les gens ont rapporté quatre milliards et demi de yens perdus à la police de Tokyo. Et soixante-dix pour cent ont été rendus à leur propriétaire !",
     "overlay": "FAUX !", "overlay_red": True,
     "actors": [{"id": "pol", "style": "police", "pos": [-5.0, -3.5], "ry": 55, "act": "idle", "act2": "wave", "act2At": 0.55, "face": "happy", "prop": "wallet"},
                Y(pos=[-1.4, -2.5], ry=-35, act="shock", act2="cheer", act2At=0.55, face="surprised", face2="laugh", faceAt=0.55)],
     "cam": {"type": "free", "from": [0, 7.5, 17], "to": [-0.8, 7, 14.5], "look": [-3.5, 4.6, -5]}, "fx": [{"type": "sparkle", "target": "pol", "at": 0.5}], "sfx": [["boing", 0.05], ["sparkle", 0.55]]},
    {"set": "street", "text": "Alors, combien de bonnes réponses ? Zéro, une, deux ou trois ? Dis-le en commentaire !",
     "overlay": "TON SCORE ?", "overlay_at": 0.1, "hold": 1.5,
     "actors": [Y(pos=[0, 6], ry=0, act="think", act2="point", act2At=0.5, face="think", face2="laugh", faceAt=0.5)],
     "cam": {"type": "orbit", "target": "yuki", "angle": [-10, 10], "dist": [11, 10], "height": [5, 5], "lookY": 4.4}, "sfx": [["ding", 0.15]]},
    {"set": "street", "text": "Abonne-toi pour la suite !", "min": 3, "overlay": "ABONNE-TOI !", "overlay_at": 0.3, "fx": ["petals"],
     "actors": [Y(pos=[0, 6], to=[0, 12], move=[0, 0.7], act="walk", act2="wave", act2At=0.6, face="laugh"),
                {"crowd": 8, "area": [-10, -4, 10, 4], "act": "wave", "seed": 3}],
     "cam": {"type": "orbit", "target": "yuki", "angle": [15, -10], "dist": [13, 10], "height": [5.2, 5], "lookY": 4.6}, "sfx": [["sparkle", 0.5]]},
]}
json.dump(story, open("stories/vraioufaux.json", "w"), ensure_ascii=False, indent=1)
print(len(story["scenes"]), "scenes", sum(len(s.get("say", s.get("text", ""))) for s in story["scenes"]), "caractères (voix)")
