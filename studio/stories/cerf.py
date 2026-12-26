import json
# Cerf : format TUTO ABSURDE (16h). « Si un cerf te rackette au Japon… » (cerfs du parc de Nara). Moteur toon (toon/src/shorts/cerf.tsx), voix narr (Yuki).
# FAITS RÉELS (vérifiés le 2026-12-26) :
#  - 1 687 cerfs comptés dans le parc de Nara en juillet 2026 (record, +222 en un an ; 1 465 en 2025) : mediadogs.jp/2026/07/17/nara-deer-record-population-1687 ; Kansai TV et Yomiuri TV via news.yahoo.co.jp
#  - Légende : le dieu Takemikazuchi est arrivé de Kashima à Nara sur un cerf blanc ; cerfs = messagers divins, protégés depuis plus de 1 000 ans,
#    « monument naturel » du Japon ; biscuits « shika senbei » (200 yens les 10, sans sucre) à donner vite, sans taquiner ;
#    quand il n'y en a plus, écarter les bras / montrer ses mains vides ; ils essaient de manger plans, brochures, sacs :
#    narashikanko.or.jp/en/deer (office de tourisme de Nara) ; city.nara.lg.jp/uploaded/attachment/184909.pdf
#  - Ils baissent la tête (« saluent ») pour réclamer un biscuit : aol.com/lifestyle/place-japan-where-wild-deer-173654216.html
#    (les consignes officielles ne demandent PAS de s'incliner ; ne jamais toucher ni monter un cerf, mâles agressifs en automne).
# Le reste (contrat, avocat cerf, Yuki cheffe du troupeau) est volontairement absurde.
L = [
    ("Si un cerf te rackette au Japon…", None),
    ("la plupart des gens partent en courant.", None),
    ("Mais c'est une erreur.", None),
    ("Il court plus vite que toi.", None),
    ("À Nara, plus de mille cerfs se promènent en liberté.", None),
    ("Selon la légende, un dieu est arrivé sur un cerf blanc.", None),
    ("Depuis, ils sont protégés. Et ils le savent.", None),
    ("Ils baissent même la tête pour réclamer un biscuit.", None),
    ("Donc, il y a trois étapes.", None),
    ("Premièrement, incline-toi aussi.", None),
    ("Donne vite tes biscuits. Tous.", None),
    ("Puis montre tes deux mains vides.", None),
    ("C'est le vrai signal : il n'y a plus rien.", None),
    ("Sauf qu'il regarde ton sac.", None),
    ("Deuxièmement, négocie.", None),
    ("Il mange ton plan. Puis ton billet de train.", None),
    ("Propose-lui un contrat. Il mange le contrat.", None),
    ("Appelle un avocat.", None),
    ("L'avocat est un cerf.", None),
    ("Troisièmement, change de camp.", None),
    ("Attache deux branches sur ta tête.", None),
    ("Marche à quatre pattes. Broute un peu.", None),
    ("Incline-toi devant un touriste. Il te donne un biscuit.", None),
    ("Ça a un goût de carton. Redemandes-en.", None),
    ("Le soir, dors avec le troupeau.", None),
    ("Un mois plus tard, c'est toi la cheffe.", None),
    ("Tu as un trône en biscuits. Et douze avocats.", None),
    ("Toi, tu donnes ton biscuit, ou tu cours ? Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
    ("Car demain, un touriste te demandera : que faire…", None),
]
story = {"name": "cerf", "engine": "toon", "music": "island",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/cerf.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len((s or t).split()) for t, s in L), "mots")
