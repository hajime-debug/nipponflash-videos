import json
# Nengajō : format TUTO ABSURDE (modèle omikuji.py). Moteur toon (toon/src/shorts/nengajo.tsx). Voix narr (Yuki).
# FAIT RÉEL : au Japon, on souhaite la bonne année avec des cartes postales, les nengajō (年賀状). Postées avant le 25 décembre
#   environ, la poste japonaise (Japan Post) les garde et les livre toutes le matin du 1er janvier. On en envoie à la famille,
#   aux amis, aux collègues, aux professeurs.
#   Sources : nippon.com « Nengajō » nippon.com/en/articles/-/19487 ; Ambassade du Japon aux États-Unis (JICC) « Nengajo »
#   us.emb-japan.go.jp/jicc/nengajo-about.html ; Kids Web Japan « Nengajo » web-japan.org/kidsweb/explore/calendar/december/nengajo.html ;
#   Time Out Tokyo « How to nengajo 101 » timeout.com/tokyo/things-to-do/how-to-nengajo-101. Population : environ 123 millions d'habitants.
# Le reste (cartes au chat du voisin, une carte par habitant, cartes qui tombent du ciel) est volontairement absurde.
L = [
    ("Si tu veux souhaiter la bonne année au Japon…", None),
    ("la plupart des gens envoient un message le 1er janvier.", "la plupart des gens envoient un message le premier janvier."),
    ("Un petit emoji, et c'est fini.", "Un petit émoji, et c'est fini."),
    ("Mais c'est une erreur.", None),
    ("Ton message se perd au milieu de mille autres.", None),
    ("Au Japon, on envoie des cartes : les nengajō.", "Au Japon, on envoie des cartes : les nenga-djo."),
    ("On les poste avant le 25 décembre.", "On les poste avant le vingt-cinq décembre."),
    ("Et la poste les livre toutes le matin du 1er janvier.", "Et la poste les livre toutes le matin du premier janvier."),
    ("Même jour, même heure, dans tout le pays.", None),
    ("Donc, il y a trois étapes.", None),
    ("Premièrement, écris une carte à chaque personne que tu connais.", None),
    ("Ta famille. Tes amis. Ton professeur.", None),
    ("Deuxièmement, écris aussi à tous ceux que tu as croisés.", None),
    ("Le vendeur du konbini. Le chauffeur de bus.", "Le vendeur du konbini. Le chauffeur de bus."),
    ("Le chat du voisin. Le pigeon de la gare.", None),
    ("Ta table de cuisine disparaît sous les cartes.", None),
    ("Troisièmement, écris à tout le Japon.", None),
    ("Une carte par habitant. 120 millions de cartes.", "Une carte par habitant. Cent vingt millions de cartes."),
    ("Le facteur arrive à vélo. Puis en camion.", None),
    ("Le 1er janvier, les cartes tombent du ciel sur tout le pays.", "Le premier janvier, les cartes tombent du ciel sur tout le pays."),
    ("Et tout le Japon te répond. Ta boîte aux lettres explose.", None),
    ("Toi, tu t'arrêtes à quelle étape ? Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
    ("Et surtout, n'oublie jamais une chose.", None),
]
story = {"name": "nengajo", "engine": "toon", "music": "upbeat",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/nengajo.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len((s or t).split()) for t, s in L), "mots")
