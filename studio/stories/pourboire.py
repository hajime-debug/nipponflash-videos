import json
# Pourboire : format TUTO ABSURDE 16h (modèle reverence.py). Moteur toon (toon/src/shorts/pourboire.tsx). Voix narr (Yuki).
# FAIT RÉEL : au Japon, on ne laisse pas de pourboire ; le service est déjà compris dans le prix, un pourboire peut gêner,
#   et le personnel court souvent après le client pour lui rendre l'argent « oublié ». Si on tient vraiment à remercier
#   (ex. ryokan), on glisse l'argent dans une petite enveloppe (kokorozuke / pochibukuro), jamais en billets nus.
#   Sources : Coto Academy « Why You Shouldn't Tip in Japan » cotoacademy.com ; NerdWallet « Should You Tip in Japan? » ;
#   Matador Network « never tip in Japan » ; Japanese Taste « Tipping in Japan: Why It's Uncommon ».
# Le reste (marathon, toute la ville qui court, le Shinkansen) est volontairement absurde.
L = [
    ("Si tu as très bien mangé dans un restaurant au Japon…", None),
    ("la plupart des gens laissent quelques pièces sur la table.", None),
    ("Puis ils sortent, fiers, en se sentant généreux.", None),
    ("Mais c'est une erreur.", None),
    ("Regarde : le serveur court déjà derrière toi.", None),
    ("Il croit que tu as oublié ton argent.", None),
    ("Au Japon, on ne laisse pas de pourboire.", None),
    ("Le service est déjà compris. Le pourboire peut même gêner.", None),
    ("Si tu veux vraiment remercier, on glisse l'argent dans une enveloppe.", None),
    ("Donc, il y a trois étapes.", None),
    ("Premièrement, quand il te rattrape, ne reprends pas l'argent.", None),
    ("Cours. Cours plus vite que lui.", None),
    ("Il s'incline, il te tend les pièces, il court encore.", None),
    ("Deuxièmement, cache ton pourboire dans une enveloppe.", None),
    ("Glisse-la dans sa poche pendant qu'il s'incline.", None),
    ("Il la trouve. Il te la rend. Avec une deuxième enveloppe pour s'excuser.", None),
    ("Maintenant, c'est toi qui lui dois quelque chose.", None),
    ("Troisièmement, ne t'arrête plus jamais.", None),
    ("Le chef vous suit. Puis toute la rue.", None),
    ("Les commerçants courent pour te rendre ta monnaie.", None),
    ("Tu sautes dans le Shinkansen. Le serveur est déjà assis à côté.", None),
    ("Bientôt, tout le Japon court derrière une pièce de cent yens.", "Bientôt, tout le Japon court derrière une pièce de cent yènes."),
    ("Et personne n'accepte de la garder.", None),
    ("Toi, tu t'arrêtes à quelle étape ? Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
    ("Et surtout, n'oublie jamais une chose.", None),
]
story = {"name": "pourboire", "engine": "toon", "music": "upbeat",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/pourboire.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len((s or t).split()) for t, s in L), "mots")
