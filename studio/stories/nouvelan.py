import json
# Nouvel An : format PRIX (« Combien ça coûte au Japon ? », 3 prix du Nouvel An à deviner). Moteur toon ; dessin : toon/src/shorts/nouvelan.tsx.
# FAITS RÉELS (vérifiés le 2026-12-20) :
# - Hatsumode (1re visite au sanctuaire de l'année) : on jette une offrande (saisen) ; beaucoup donnent 5 yens car « go-en » (5 yens)
#   se prononce comme ご縁 « lien, destin » (Wikipedia « Saisen » et « 5 yen coin » ; SoraNews24 09/01/2020, qui rappelle que c'est un jeu de mots, pas une règle).
# - Osechi (repas du Nouvel An en boîtes empilées, jūbako) : prix moyen 29 296 yens pour le Nouvel An 2027, contre 29 098 pour 2026
#   (Teikoku Databank, via ecnomikata.com « 2027年正月おせち平均価格は2万9296円 » ; nippon.com h02617). Crevette = longue vie, kazunoko (œufs de hareng) = descendance.
# - Premier thon de l'année au marché de Toyosu, 5 janvier 2026 : 510,3 millions de yens, record (nippon.com gu900316 « ¥510 Million the Winning Tuna Bid » ;
#   AP/NBC « Bluefin tuna sells for record $3.2 million » ; Euronews 05/01/2026 : 2,78 millions d'euros). Acheteur : chaîne de sushis (Kiyomura), publicité.
#   Conversion ≈ 180 yens par euro fin 2026.
L = [
    ("Au Japon, un seul poisson a coûté plus cher qu'une maison.", None),
    ("Mais d'abord, devine trois prix du Nouvel An avec moi.", None),
    ("Prix numéro un. Le premier janvier, tout le monde va au sanctuaire.", None),
    ("Ça s'appelle hatsumode. Et on y jette une pièce.", "Ça s'appelle hatsoumodé. Et on y jette une pièce."),
    ("Alors, combien on donne ? Réponds dans ta tête.", None),
    ("Souvent… cinq yens. Même pas trois centimes !", "Souvent… cinq yènes. Même pas trois centimes !"),
    ("Pourquoi si peu ? Cinq yens, ça se dit go-en.", "Pourquoi si peu ? Cinq yènes, ça se dit go-enne."),
    ("Et go-en veut aussi dire « lien ». Un jeu de mots porte-bonheur !", "Et go-enne veut aussi dire lien. Un jeu de mots porte-bonheur !"),
    ("Prix numéro deux. Le repas du Nouvel An.", None),
    ("Des boîtes empilées, pleines de petits plats.", None),
    ("Ça s'appelle l'osechi. Chaque plat porte un vœu.", "Ça s'appelle l'ossétchi. Chaque plat porte un vœu."),
    ("Les crevettes, pour vivre très vieux.", None),
    ("Les œufs de hareng, pour avoir beaucoup d'enfants.", None),
    ("Tu dirais combien, pour une boîte ?", None),
    ("En moyenne, presque 30 000 yens.", "En moyenne, presque trente mille yènes."),
    ("Environ cent soixante euros. Et le prix grimpe encore !", None),
    ("Prix numéro trois. Un seul poisson. Un thon rouge.", None),
    ("Le tout premier vendu de l'année, au marché de Toyosu.", "Le tout premier vendu de l'année, au marché de Toyossou."),
    ("Alors ? Mille euros ? Dix mille euros ?", None),
    ("En fait… le 5 janvier 2026, le marteau tombe.", "En fait… le cinq janvier deux mille vingt-six, le marteau tombe."),
    ("510 millions de yens. Pour un seul thon !", "Cinq cent dix millions de yènes. Pour un seul thon !"),
    ("Près de trois millions d'euros. Un record absolu !", None),
    ("Pourquoi ? C'est le premier thon de l'année. Il porte bonheur.", None),
    ("Et la chaîne de sushis qui l'achète gagne une pub géante.", None),
    ("Moi, je garde mes cinq yens. Pour le lien !", None),
    ("Et toi, tu avais deviné lequel ? Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
]
story = {"name": "nouvelan", "engine": "toon", "music": "upbeat",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/nouvelan.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len(t.split()) for t, _ in L), "mots")
