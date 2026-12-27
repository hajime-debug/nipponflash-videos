import json
# Fauxramen : format TUTO ABSURDE (16h). « Si tu croques dans un ramen en plastique au Japon… » (sampuru, les faux plats des vitrines).
# Moteur toon (toon/src/shorts/fauxramen.tsx), voix narr (Yuki).
# 3 idées / accroches comparées : (1) « Si tu croques dans un ramen en plastique au Japon… » GARDÉE (« attends, quoi ? » immédiat, image unique, vraie boucle) ;
#  (2) « Si tu traverses le restaurant avec les chaussons des toilettes… » (drôle, mais un seul gag) ; (3) « Si un corbeau vole ton petit-déjeuner… » (trop proche de cerf, la veille).
# FAITS RÉELS (vérifiés le 2026-12-27) :
#  - Faux plats (shokuhin sampuru) en vitrine de beaucoup de restaurants ; ateliers à Gujō Hachiman (préfecture de Gifu), premier atelier Iwasaki ouvert en 1932,
#    plus de la moitié du marché : japan-guide.com/e/e5933.html ; jetro.go.jp/biz/areareports/2019/3218d34a788f92cf.html (entreprise fondée en 1932)
#  - Faits à la main par des spécialistes : thejakartapost.com/culture/2022/08/22/truly-tasteless-japans-plastic-food-artists-get-creative (AFP) ; en PVC depuis les années 1970, en cire avant :
#    japanhousela.com/articles/ramen-bowl-faux-real-delicious/
#  - « 70 dollars et plus, ou 10 fois le prix du vrai plat » : yahoo.com/now/meet-father-japans-90-million-001955768.html (Business Insider)
#  - Takizō Iwasaki (1895-1965), pionnier : idée venue de gouttes de cire de bougie sur le tatami ; après des mois d'essais, une fausse omelette que sa femme a prise
#    pour une vraie au premier regard ; exposée dans un grand magasin d'Osaka en 1932 : en.wikipedia.org/wiki/Takizo_Iwasaki
#    (d'autres faux plats existaient déjà dans les années 1920 : on dit « un pionnier », pas « l'inventeur »).
# Le reste (dormir dans la vitrine, les plats qui sont des gens) est volontairement absurde. Ne jamais croquer dans un faux plat.
L = [
    ("Si tu croques dans un ramen en plastique au Japon…", "Si tu croques dans un ramène en plastique au Japon…"),
    ("la plupart des gens recrachent et s'excusent.", None),
    ("Mais c'est une erreur.", None),
    ("Tu viens de mordre une œuvre d'art.", None),
    ("Au Japon, beaucoup de restaurants exposent de faux plats en vitrine.", None),
    ("Ils sont fabriqués et peints à la main.", None),
    ("Et un faux peut coûter dix fois le vrai.", None),
    ("Un pionnier a même trompé sa femme… avec une omelette en cire.", None),
    ("Donc, il y a trois étapes.", None),
    ("Premièrement, ne recrache rien.", None),
    ("Mâche. Souris.", None),
    ("Dis que c'est délicieux.", None),
    ("Ta dent reste dans l'œuf.", None),
    ("Commande quand même un dessert.", None),
    ("Deuxièmement, remplace le plat.", None),
    ("Car il y a un trou dans la vitrine.", None),
    ("Allonge-toi dans un grand bol.", None),
    ("Pose un œuf sur ton ventre.", None),
    ("Et ne cligne plus jamais des yeux.", None),
    ("Le patron te colle un prix : neuf cents yens.", "Le patron te colle un prix : neuf cents yènes."),
    ("C'est vexant. Le curry coûte plus cher.", None),
    ("Troisièmement, attends la nuit.", None),
    ("La lumière s'éteint. Et là, le sushi éternue.", None),
    ("Lui aussi, il avait croqué.", None),
    ("Le curry est coincé ici depuis vingt ans.", None),
    ("Et l'omelette ? C'est la femme du pionnier.", None),
    ("À minuit, tout le menu danse.", None),
    ("Au lever du soleil, plus personne ne bouge.", None),
    ("Et toi, tu serais quel plat ?", None),
    ("Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
    ("Attention, un touriste arrive. Il a très faim.", None),
    ("Dis-lui vite quoi faire…", None),
]
story = {"name": "fauxramen", "engine": "toon", "music": "island",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/fauxramen.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len((s or t).split()) for t, s in L), "mots")
