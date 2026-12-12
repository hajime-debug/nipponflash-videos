import json
# Omiyage : format TUTO ABSURDE 16h (modèle reverence.py). Moteur toon (studio/toon/src/shorts/omiyage.tsx). Voix narr (Yuki).
# FAIT RÉEL : au Japon, après un voyage (vacances ou déplacement), on rapporte des omiyage à ses collègues : souvent des douceurs
#   spécialité de la région visitée, en boîte, emballées une par une pour en distribuer une à chacun ; on en vend partout dans les gares
#   et les aéroports. Un cadeau reçu appelle souvent un cadeau en retour (okaeshi).
#   Sources : Wikipedia « Omiyage » en.wikipedia.org/wiki/Omiyage ; Tofugu « Omiyage » tofugu.com/japan/omiyage ;
#   Coto Academy « Omiyage: A Thoughtful Gesture to Share Your Travels » ; Japan Today « Japan's omiyage culture ».
# Le reste (gâteau pour un pigeon, tout le Japon en voyage) est volontairement absurde.
L = [
    ("Si tu rentres de vacances au bureau, au Japon…", None),
    ("la plupart des gens racontent juste leur voyage.", None),
    ("Avec des photos. Beaucoup de photos.", None),
    ("Mais c'est une erreur.", None),
    ("Regarde : tes collègues fixent tes mains vides.", None),
    ("Au Japon, après un voyage, on rapporte des omiyage.", "Au Japon, après un voyage, on rapporte des omiyagué."),
    ("Des douceurs de la région visitée.", None),
    ("Emballées une par une, pour en donner à chaque collègue.", None),
    ("On en vend partout, dans les gares et les aéroports.", None),
    ("Donc, il y a trois étapes.", None),
    ("Premièrement, achète une boîte par collègue.", None),
    ("Puis une pour le patron. Et une pour le patron du patron.", None),
    ("Ta valise déborde. Porte tes vêtements sur toi.", None),
    ("Deuxièmement, distribue-les. À tout le monde.", None),
    ("Le gardien. Le chauffeur de taxi. Un pigeon.", None),
    ("Chacun reçoit son gâteau, à deux mains, avec un merci.", None),
    ("Mais au Japon, un cadeau appelle souvent un cadeau.", None),
    ("Troisièmement, quand on te rend un omiyage, rends-en un aussi.", "Troisièmement, quand on te rend un omiyagué, rends-en un aussi."),
    ("Pour ça, tu dois repartir en voyage.", None),
    ("Tu reviens, ils repartent. Ils reviennent, tu repars.", None),
    ("Bientôt, tout le Japon est en voyage.", None),
    ("Les trains débordent de boîtes de gâteaux.", None),
    ("Et plus personne ne sait qui doit un gâteau à qui.", None),
    ("Toi, tu t'arrêtes à quelle étape ? Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
    ("Et surtout, n'oublie jamais une chose.", None),
]
story = {"name": "omiyage", "engine": "toon", "music": "upbeat",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/omiyage.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len((s or t).split()) for t, s in L), "mots")
