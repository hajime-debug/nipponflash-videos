import json
# Petitdej : format LISTE (3 petits-déjeuners japonais qui choquent). Moteur toon ; dessin : toon/src/shorts/petitdej.tsx.
# FAITS RÉELS :
# - Tamago kake gohan : œuf cru sur riz chaud + sauce soja. Au Japon les œufs sont lavés, contrôlés (centres GP), et la date
#   inscrite (shōmi kigen) est la période pendant laquelle on peut les manger crus (Tokyo Food Safety Information Center,
#   hokeniryo1.metro.tokyo.lg.jp/shokuhin/eng/tamago/tama01.html ; JETRO japan-food.jetro.go.jp).
# - Petit-déjeuner japonais classique (ryokan) : riz, soupe miso, poisson grillé, légumes marinés (tsukemono)
#   (nippon.com ; japan-guide.com « Ryokan »).
# - Natto : graines de soja fermentées, filaments gluants, odeur forte (nippon.com « Natto: Japan's sticky superfood » jg00116).
#   Le gourmet Kitaōji Rosanjin recommandait de le remuer 424 fois (SoraNews24 2014/01/08 ; Gigazine 2014-01-22).
L = [
    ("Au Japon, le petit-déjeuner ne ressemble pas du tout au nôtre.", None),
    ("Moi, j'ai testé trois plats du matin. Un vrai choc.", None),
    ("Numéro un. Le chef me sert du riz… et un œuf cru.", None),
    ("Pas cuit. Cru. Directement sur le riz chaud.", None),
    ("On mélange avec un peu de sauce soja.", None),
    ("Ça s'appelle tamago kake gohan.", "Ça s'appelle tamago kaké gohane."),
    ("Mais un œuf cru, ce n'est pas dangereux ?", None),
    ("En fait, au Japon, les œufs sont lavés et contrôlés.", None),
    ("Leur date dit jusqu'à quand on peut les manger crus !", None),
    ("Numéro deux. Du poisson grillé… à 7 heures du matin.", "Numéro deux. Du poisson grillé… à sept heures du matin."),
    ("Avec du riz, une soupe miso et des légumes marinés.", None),
    ("C'est le petit-déjeuner classique des auberges japonaises.", None),
    ("Moi, je cherchais encore mon croissant.", None),
    ("Numéro trois, le boss final : le natto.", "Numéro trois, le boss final : le nattô."),
    ("Ce sont des graines de soja fermentées.", None),
    ("Je lève mes baguettes… et des fils gluants me suivent !", None),
    ("Ça sent fort. Ça colle partout.", None),
    ("Le monsieur à côté de moi remue, remue, remue.", None),
    ("Un grand gourmet conseillait de le remuer 424 fois !", "Un grand gourmet conseillait de le remuer quatre cent vingt-quatre fois !"),
    ("Plus on remue, plus il devient onctueux, paraît-il.", None),
    ("Moi, j'ai tenu dix tours. Puis j'ai abandonné.", None),
    ("Bilan : un œuf cru, un poisson, et des fils partout.", None),
    ("Et toi, tu goûterais lequel ? Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
]
story = {"name": "petitdej", "engine": "toon", "music": "upbeat",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/petitdej.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len(t.split()) for t, _ in L), "mots")
