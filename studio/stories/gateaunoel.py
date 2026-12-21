import json
# Gâteau de Noël (クリスマスケーキ) : format TUTO ABSURDE (modèle osoji.py). Moteur toon (toon/src/shorts/gateaunoel.tsx). Voix narr (Yuki).
# FAIT RÉEL : au Japon, le gâteau de Noël n'est pas une bûche : c'est le « Christmas cake », une génoise à la crème fouettée
#   et aux fraises (shortcake, blanc et rouge), popularisé par la pâtisserie Fujiya dès les années 1910-1920 puis dans les années 1950-60.
#   On le mange le soir du 24 décembre (soirée en famille ou en amoureux) et on le réserve longtemps à l'avance (précommandes dès l'automne).
#   Sources : Atlas Obscura « Every December, Japan Is Awash in Elegant Christmas Cakes » atlasobscura.com/articles/japanese-christmas-cake ;
#   Japan Today « Christmas cakes in Japan: an affectionate history » japantoday.com/category/features/food/christmas-cakes-in-japan-an-affectionate-history ;
#   JNTO « Christmas in Japan: 5 fun facts » japan.travel/en/uk/inspiration/christmas-in-japan-5-fun-facts/ ;
#   Time Out Tokyo « Best Christmas cakes in Tokyo » timeout.com/tokyo/shopping/best-christmas-cakes-in-tokyo
# Le reste (réserver en juillet, mille fraises, un gâteau pour tout le Japon) est volontairement absurde.
L = [
    ("Si tu veux un gâteau de Noël au Japon…", None),
    ("la plupart des gens pensent à la bûche au chocolat.", None),
    ("Mais c'est une erreur.", None),
    ("Au Japon, le gâteau de Noël, c'est le shortcake.", "Au Japon, le gâteau de Noël, c'est le chorte-kéïk."),
    ("Une génoise, de la crème fouettée, des fraises.", None),
    ("Blanc et rouge, comme le Père Noël.", None),
    ("On le mange le soir du 24 décembre.", "On le mange le soir du vingt-quatre décembre."),
    ("En famille, ou en amoureux.", None),
    ("Et il faut le réserver des semaines à l'avance.", None),
    ("Le 24 au soir, les vitrines sont vides.", "Le vingt-quatre au soir, les vitrines sont vides."),
    ("Donc, il y a trois étapes.", None),
    ("Premièrement, réserve ton gâteau.", None),
    ("En octobre. Non. En juillet.", None),
    ("La pâtissière te donne le ticket numéro un.", None),
    ("Tu dors avec, sous ton oreiller.", None),
    ("Deuxièmement, ajoute des fraises.", None),
    ("Une fraise. Dix fraises. Mille fraises.", None),
    ("Ton gâteau est plus grand que ta cuisine.", None),
    ("Tes voisins viennent goûter par la fenêtre.", None),
    ("Troisièmement, fais un gâteau pour tout le Japon.", None),
    ("La crème recouvre Tokyo comme de la neige.", None),
    ("Le mont Fuji porte une fraise géante au sommet.", None),
    ("Le 24 décembre, tout le Japon prend une cuillère.", "Le vingt-quatre décembre, tout le Japon prend une cuillère."),
    ("Trois secondes plus tard, il ne reste plus une miette.", None),
    ("Toi, tu en manges combien de parts ? Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
    ("Et surtout, n'oublie jamais une chose.", None),
]
story = {"name": "gateaunoel", "engine": "toon", "music": "upbeat",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/gateaunoel.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len((s or t).split()) for t, s in L), "mots")
