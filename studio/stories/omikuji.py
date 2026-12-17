import json
# Omikuji : format TUTO ABSURDE (modèle oshaku.py). Moteur toon (toon/src/shorts/omikuji.tsx). Voix narr (Yuki).
# FAIT RÉEL : au sanctuaire (ou au temple), on tire un papier de prédiction, l'omikuji. Si la prédiction est mauvaise (kyō),
#   on ne l'emporte pas : on la plie et on la noue sur une corde ou un support prévu (souvent près d'un pin, « matsu » = attendre),
#   pour laisser la malchance au sanctuaire ; une bonne prédiction peut être gardée.
#   Sources : Wikipedia « O-mikuji » en.wikipedia.org/wiki/O-mikuji ; JNTO « Draw an Omikuji Fortune Slip at Japan's Temples or Shrines »
#   japan.travel/en/japan-magazine/2007_omikuji/ ; Rakuten Travel « Omikuji » travel.rakuten.com/contents/usa/en-us/guide/omikuji/ ;
#   JW Web Magazine « Omikuji: Understanding Japanese fortune slips » jw-webmagazine.com/tips/omikuji.
# Le reste (corde autour de la ville puis du Japon emballé comme un cadeau) est volontairement absurde.
L = [
    ("Si tu tires « malchance » au sanctuaire…", "Si tu tires malchance au sanctuaire…"),
    ("la plupart des gens froissent le papier.", None),
    ("Et ils le jettent à la poubelle, vite.", None),
    ("Mais c'est une erreur.", None),
    ("Ta malchance te suit alors jusqu'à la maison.", None),
    ("Au Japon, ce papier s'appelle un omikuji.", "Au Japon, ce papier s'appelle un omikoudji."),
    ("Si la prédiction est mauvaise, on ne l'emporte pas.", None),
    ("On l'attache sur une corde, au sanctuaire.", None),
    ("Comme ça, la malchance reste là-bas.", None),
    ("Donc, il y a trois étapes.", None),
    ("Premièrement, plie ton papier et noue-le sur la corde.", None),
    ("Bien serré. Double nœud. Triple nœud.", None),
    ("La malchance tire, mais elle ne peut plus te suivre.", None),
    ("Deuxièmement, attache aussi tout ce qui porte malheur.", None),
    ("Ton réveil cassé. Ton parapluie retourné.", None),
    ("La lettre de ton patron. Ton bulletin de notes.", None),
    ("La corde du sanctuaire commence à plier.", None),
    ("Troisièmement, tends une corde à travers toute la ville.", None),
    ("Les passants y nouent leurs papiers. Le facteur aussi.", None),
    ("Le bus passe dessous. Puis la corde fait le tour du Japon.", None),
    ("Bientôt, tout le pays est emballé comme un cadeau.", None),
    ("Plus aucune malchance ne peut entrer.", None),
    ("Seulement, personne ne peut plus sortir non plus.", None),
    ("Toi, tu t'arrêtes à quelle étape ? Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
    ("Et surtout, n'oublie jamais une chose.", None),
]
story = {"name": "omikuji", "engine": "toon", "music": "upbeat",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/omikuji.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len((s or t).split()) for t, s in L), "mots")
