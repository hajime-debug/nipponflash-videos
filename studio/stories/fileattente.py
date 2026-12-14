import json
# File d'attente : format TUTO ABSURDE 16h (modèle reverence.py). Moteur toon (toon/src/shorts/fileattente.tsx). Voix narr (Yuki).
# FAIT RÉEL : au Japon, faire la queue (gyōretsu, 行列) est très courant ; une longue file devant un restaurant est vue comme
#   un gage de qualité, et beaucoup de gens rejoignent une file justement parce qu'elle est longue (parfois des heures pour un ramen).
#   Sur les quais de gare, des marques au sol indiquent où se mettre en file, et on attend en rang que les passagers descendent.
#   Sources : Time Out Tokyo « How to queue in line like a Tokyoite » ; Toyo Keizai (même article) ;
#   Tokyo Girls' Update « Line Life: Why Are People in Japan Willing to Wait? » ; Guidable « The Art of Standing in Lines in Japan » ;
#   Afar « Tokyo's Long Lines Lead to Magic (and Life-Changing Ramen) ».
# Le reste (retourner au bout de la file, la file dans le Shinkansen, tout le Japon) est volontairement absurde.
L = [
    ("Si tu vois une longue file devant un restaurant au Japon…", None),
    ("la plupart des gens passent leur chemin.", None),
    ("Ils cherchent un restaurant vide, pour manger tout de suite.", None),
    ("Mais c'est une erreur.", None),
    ("Regarde : le restaurant vide, personne n'y entre.", None),
    ("Même le chef s'ennuie.", None),
    ("Au Japon, une longue file, c'est un signe de qualité.", None),
    ("Ça s'appelle le gyôretsu. Certains attendent des heures pour un ramen.", "Ça s'appelle le guiyorétsou. Certains attendent des heures pour un ramène."),
    ("Même sur le quai, on fait la queue sur des lignes au sol.", None),
    ("Donc, il y a trois étapes.", None),
    ("Premièrement, entre dans la file, même sans savoir pourquoi.", None),
    ("Ne demande rien. Attends. Souris.", None),
    ("Derrière toi, la file grandit déjà.", None),
    ("Deuxièmement, quand ton tour arrive, ne rentre pas.", None),
    ("Retourne tranquillement à la fin de la file.", None),
    ("Les gens te suivent. Ils pensent que c'est encore meilleur.", None),
    ("La file fait le tour du quartier, puis le tour de la ville.", None),
    ("Troisièmement, ne t'arrête plus jamais.", None),
    ("La file monte dans le Shinkansen, en rang, bien sûr.", None),
    ("Elle descend à Osaka. Elle continue jusqu'à la mer.", None),
    ("Bientôt, tout le Japon fait la queue.", None),
    ("Et plus personne ne sait pourquoi.", None),
    ("Toi, tu t'arrêtes à quelle étape ? Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
    ("Et surtout, n'oublie jamais une chose.", None),
]
story = {"name": "fileattente", "engine": "toon", "music": "upbeat",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/fileattente.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len(t.split()) for t, s in L), "mots")
