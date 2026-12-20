import json
# Ōsōji : format TUTO ABSURDE (modèle nengajo.py). Moteur toon (toon/src/shorts/osoji.tsx). Voix narr (Yuki).
# FAIT RÉEL : au Japon, le grand ménage de l'année (大掃除, ōsōji) se fait fin décembre, avant le Nouvel An : maisons, bureaux
#   et écoles sont nettoyés de fond en comble pour accueillir Toshigami, le dieu de la nouvelle année, dans une maison propre.
#   Sources : Japan Times « Osoji: year-end cleaning » japantimes.co.jp/life/2020/12/13/lifestyle/osoji-year-end-cleaning ;
#   Tokyo Weekender « Oosoji: Japan's traditional year-end deep clean » tokyoweekender.com/art_and_culture/oosoji-japans-traditional-year-end-deep-clean/ ;
#   Penn Today « Oosouji » penntoday.upenn.edu/news/oosouji-japan-new-years ; Seattle Japanese Garden « Oosoji (大掃除) ».
# Le reste (nettoyer chez les voisins, laver le chat, astiquer le mont Fuji) est volontairement absurde.
L = [
    ("Si tu veux faire le grand ménage au Japon…", None),
    ("la plupart des gens attendent le printemps.", None),
    ("Les fenêtres ouvertes, les oiseaux qui chantent.", None),
    ("Mais c'est une erreur.", None),
    ("Au printemps, au Japon, c'est déjà trop tard.", None),
    ("Ici, le grand ménage se fait fin décembre : l'ōsōji.", "Ici, le grand ménage se fait fin décembre : l'ôsôdji."),
    ("Maisons, bureaux, écoles : tout le monde frotte.", None),
    ("Même les enfants nettoient leur classe.", None),
    ("On accueille le dieu de la nouvelle année dans une maison propre.", None),
    ("Donc, il y a trois étapes.", None),
    ("Premièrement, nettoie toute ta maison.", None),
    ("Les vitres. Le frigo. Derrière le canapé.", None),
    ("Tu retrouves une chaussette perdue depuis trois ans.", None),
    ("Ta maison brille. Ta mère pleure de joie.", None),
    ("Deuxièmement, nettoie aussi chez les voisins.", None),
    ("Leur salon. Leur balcon. Leur chat.", None),
    ("Le chat n'est pas d'accord.", None),
    ("Il ressort quand même tout propre.", None),
    ("Troisièmement, nettoie tout le Japon.", None),
    ("Les rues. Les trains. Les temples.", None),
    ("Tu astiques le mont Fuji avec une éponge.", None),
    ("Il te faut un escabeau. Un très, très grand escabeau.", None),
    ("Le 31 décembre, le dieu de la nouvelle année arrive.", "Le trente et un décembre, le dieu de la nouvelle année arrive."),
    ("Tout brille tellement qu'il met des lunettes de soleil.", None),
    ("Toi, tu t'arrêtes à quelle étape ? Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
    ("Et surtout, n'oublie jamais une chose.", None),
]
story = {"name": "osoji", "engine": "toon", "music": "upbeat",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/osoji.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len((s or t).split()) for t, s in L), "mots")
