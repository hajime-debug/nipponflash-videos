import json
# Sumimasen : format TUTO ABSURDE 16h (modèle reverence.py). Moteur toon (toon/src/shorts/sumimasen.tsx). Voix narr (Yuki).
# FAIT RÉEL : au restaurant au Japon, le serveur ne passe pas spontanément demander si tout va bien ; c'est le client qui l'appelle,
#   en levant la main et en disant « sumimasen ! » (« excusez-moi »), ou en appuyant sur le bouton d'appel posé sur la table
#   (yobidashi, sonnerie « pinpon »). Héler le serveur, jugé impoli ailleurs, est normal là-bas.
#   Sources : Explore.com « This Rude Approach To Getting Your Waiter's Attention In America Is Very Common In Japan »
#   explore.com/1867299 ; Tofugu « Japanese restaurant culture » tofugu.com/japan/japanese-restaurant-culture ;
#   Boing Boing (13/08/2026) « In Japan, press the button on your table and a server appears ».
# Le reste (bouton à chaque grain de riz, cri vers le mont Fuji, tout le Japon qui accourt) est volontairement absurde.
S = "Soumimassène"
L = [
    ("Si tu attends qu'un serveur japonais vienne à ta table…", None),
    ("la plupart des gens attendent poliment, en souriant.", None),
    ("Ils cherchent son regard. Ils font un petit signe timide.", None),
    ("Dix minutes passent. Puis vingt.", None),
    ("Mais c'est une erreur.", None),
    ("Au Japon, le serveur ne viendra pas te déranger.", None),
    ("Il attend que tu l'appelles.", None),
    ("Ici, on lève la main et on dit : sumimasen !", f"Ici, on lève la main et on dit : {S} !"),
    ("Ou on appuie sur le petit bouton posé sur la table.", None),
    ("Donc, il y a trois étapes.", None),
    ("Premièrement, lève la main et dis sumimasen.", f"Premièrement, lève la main et dis {S}."),
    ("Pas de réponse ? Plus fort. Debout sur ta chaise.", None),
    ("Tout le restaurant se retourne. Salue-les poliment.", None),
    ("Deuxièmement, appuie sur le bouton.", None),
    ("Une fois pour l'eau. Une fois par bouchée.", None),
    ("Puis une fois pour chaque grain de riz.", None),
    ("La sonnerie résonne dans toute la rue.", None),
    ("Les serveurs des restaurants voisins arrivent en courant.", None),
    ("Troisièmement, monte sur le toit le plus haut de la ville.", None),
    ("Lève la main vers le ciel. Crie sumimasen vers le mont Fuji.", f"Lève la main vers le ciel. Crie {S} vers le mont Fuji."),
    ("Dans tout le Japon, des serveurs lâchent leur plateau.", None),
    ("Les trains s'arrêtent. Les chats lèvent la patte.", None),
    ("Un serveur arrive enfin en hélicoptère, avec ton verre d'eau.", None),
    ("Toi, tu t'arrêtes à quelle étape ? Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
    ("Et surtout, n'oublie jamais une chose.", None),
]
story = {"name": "sumimasen", "engine": "toon", "music": "upbeat",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/sumimasen.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len((s or t).split()) for t, s in L), "mots")
