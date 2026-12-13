import json
# Oshiya : format TUTO ABSURDE 16h (modèle reverence.py / omiyage.py). Moteur toon (studio/toon/src/shorts/oshiya.tsx). Voix narr (Yuki).
# FAIT RÉEL : aux heures de pointe, dans certaines grandes gares de Tokyo (Shinjuku notamment), des employés appelés « oshiya »
#   (押し屋, pousseurs), souvent en gants blancs, poussent les passagers dans les wagons bondés pour que les portes puissent se fermer.
#   Le métier existe depuis des décennies (d'abord des étudiants à temps partiel, à la gare de Shinjuku) et se voit encore sur certaines lignes.
#   Sources : Wikipedia « Passenger pusher » en.wikipedia.org/wiki/Passenger_pusher ;
#   JRPass « Oshiya: the true story of Japan's train pushers » www.jrpass.com/blog/oshiya-the-true-story-of-japan-s-train-pushers ;
#   SoraNews24 (2017-12-04) « One passenger pusher isn't enough for Tokyo-area train that needs three-man team ».
# Le reste (devenir pousseur, pousser tout Tokyo dans un wagon) est volontairement absurde.
L = [
    ("Si tu veux monter dans un train bondé, à Tokyo…", None),
    ("la plupart des gens attendent le suivant.", None),
    ("Poliment. Sur le quai. Pendant des heures.", None),
    ("Mais c'est une erreur.", None),
    ("Regarde : le suivant est bondé aussi.", None),
    ("Aux heures de pointe, certaines gares ont des pousseurs.", None),
    ("On les appelle les oshiya.", "On les appelle les ochiya."),
    ("En gants blancs, ils poussent les passagers dans le wagon.", None),
    ("Pour que les portes puissent se fermer.", None),
    ("Et ce métier existe depuis des dizaines d'années.", None),
    ("Donc, il y a trois étapes.", None),
    ("Premièrement, entre dans le wagon dos en premier.", None),
    ("Respire un grand coup. Après, ce ne sera plus possible.", None),
    ("Les pousseurs poussent. Toi, tu deviens tout plat.", None),
    ("Ton sac, lui, reste dehors.", None),
    ("Deuxièmement, deviens pousseur toi-même.", None),
    ("Mets des gants blancs. Pousse ton voisin.", None),
    ("Ton voisin pousse le sien. Tout le monde dit pardon.", None),
    ("Mais le quai, lui, est toujours plein.", None),
    ("Troisièmement, ne t'arrête plus jamais de pousser.", None),
    ("Pousse le quai. Puis la gare. Puis tout le quartier.", None),
    ("Les pousseurs poussent les pousseurs.", None),
    ("Bientôt, tout Tokyo tient dans un seul wagon.", None),
    ("Et les portes se ferment enfin.", None),
    ("Toi, tu t'arrêtes à quelle étape ? Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
    ("Et surtout, n'oublie jamais une chose.", None),
]
story = {"name": "oshiya", "engine": "toon", "music": "upbeat",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/oshiya.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len((s or t).split()) for t, s in L), "mots")
