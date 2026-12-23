import json
# Parapluies oubliés à Tokyo : format TUTO ABSURDE (modèle yuzuyu.py). Moteur toon. Voix narr (Yuki).
# FAIT RÉEL : au Japon les objets oubliés sont rapportés à la police (Tokyo : centre des objets trouvés de la police métropolitaine,
#   Iidabashi). Tokyo reçoit des millions d'objets par an, dont des centaines de milliers de parapluies (surtout des parapluies
#   transparents en vinyle, tous pareils) ; très peu sont réclamés, la plupart sont gardés trois mois puis recyclés ou revendus.
#   Sources : AFP « Tokyo police care for lost umbrellas, keys, flying squirrels » (nov. 2024), repris par Japan Today
#   japantoday.com/category/national/tokyo-police-care-for-lost-umbrellas-keys-flying-squirrels et Dawn dawn.com/news/1874476 ;
#   nippon.com Japan Data nippon.com/en/japan-data/h01799/ ; Borneo Post/Jiji 2017 « police plan to dispose of lost umbrellas sooner ».
# Le reste (l'entrepôt, ouvrir les parapluies un par un, tout le Japon en file) est volontairement absurde.
L = [
    ("Si tu oublies ton parapluie dans le train à Tokyo…", None),
    ("la plupart des gens en rachètent un au konbini.", None),
    ("Mais c'est une erreur.", None),
    ("Au Japon, les objets oubliés sont rapportés.", None),
    ("Ton parapluie part aux objets trouvés de la police.", None),
    ("À Tokyo, ils reçoivent des millions d'objets par an.", None),
    ("Et des centaines de milliers de parapluies.", None),
    ("Presque tous transparents. Presque tous identiques.", None),
    ("Et presque personne ne vient les chercher.", None),
    ("Au bout de trois mois, ils sont recyclés.", None),
    ("Donc, il y a trois étapes.", None),
    ("Premièrement, va chercher ton parapluie.", None),
    ("On t'ouvre un entrepôt rempli de parapluies.", None),
    ("Tu dis : il est transparent.", None),
    ("Le policier soupire, très poliment.", None),
    ("Deuxièmement, ouvre-les un par un.", None),
    ("Pour trouver le tien.", None),
    ("Tu en ouvres un. Pas le tien. Un autre. Pas le tien.", None),
    ("Le matin passe. Puis l'hiver.", None),
    ("Il commence à pleuvoir dans l'entrepôt.", None),
    ("Troisièmement, rends tous les autres à leurs propriétaires.", None),
    ("Tout Tokyo fait la queue devant toi.", None),
    ("Puis tout le Japon.", None),
    ("Les policiers font des révérences à chaque parapluie.", None),
    ("Chacun repart avec un parapluie transparent.", None),
    ("Le ciel s'ouvre. Il ne pleut plus jamais.", None),
    ("Et toi, tu as encore les mains vides.", None),
    ("Toi, tu as déjà perdu un parapluie ? Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
    ("Et surtout, n'oublie jamais une chose.", None),
]
story = {"name": "parapluie", "engine": "toon", "music": "upbeat",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/parapluie.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len((s or t).split()) for t, s in L), "mots")
