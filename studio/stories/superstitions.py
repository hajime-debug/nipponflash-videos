import json
# Superstitions : format JAMAIS (« Ne fais JAMAIS ça au Japon », 3 erreurs de Yuki). Moteur toon (studio/toon/src/shorts/superstitions.tsx).
# FAITS RÉELS :
# - Nom écrit en rouge : associé à la mort (noms des défunts gravés/peints en rouge sur les tombes, y compris celui du conjoint
#   encore vivant) ; écrire le nom de quelqu'un à l'encre rouge est mal vu (Wikipedia « Japanese superstitions » ; Tofugu
#   « Japanese Superstitions » ; skdesu.com « Social taboos of Japan – red ink »).
# - Chiffre 4 : 四 se lit « shi », comme 死 (la mort) ; certains hôpitaux et hôtels évitent les chambres n° 4, et on évite d'offrir
#   des cadeaux par lot de quatre (Wikipedia « Japanese superstitions » / « Tetraphobia » ; Tofugu).
# - Dormir la tête au nord (kitamakura, 北枕) : position des défunts, car le Bouddha serait mort couché la tête vers le nord ;
#   on y place les corps pendant les veillées (Wikipedia « Japanese superstitions » ; JapanesePod101 « Sleeping facing north »).
L = [
    ("Au Japon, j'ai porté malheur trois fois en une journée.", None),
    ("Et pourtant, je voulais juste être gentille.", None),
    ("Numéro un. J'écris une carte pour mon amie Aiko.", None),
    ("Je prends mon plus beau stylo. Rouge, évidemment.", None),
    ("J'écris son nom en grand, avec un cœur.", None),
    ("Aiko lit la carte… et devient toute blanche.", None),
    ("Au Japon, on écrit les noms des morts en rouge sur les tombes.", None),
    ("Alors un nom écrit en rouge, ça porte malheur.", None),
    ("Numéro deux. Pour me faire pardonner, j'offre des gâteaux.", None),
    ("Une jolie boîte de quatre gâteaux.", None),
    ("Aiko recule d'un pas.", None),
    ("En japonais, quatre se dit « shi ». Comme le mot « mort ».", "En japonais, quatre se dit « chi ». Comme le mot « mort »."),
    ("Certains hôpitaux n'ont même pas de chambre numéro quatre !", None),
    ("Numéro trois. Le soir, je dors chez elle.", None),
    ("Je pose mon oreiller du côté de la fenêtre. Vers le nord.", None),
    ("Sa grand-mère entre… et pousse un cri.", None),
    ("En fait, au Japon, on couche les défunts la tête au nord.", None),
    ("Comme le Bouddha, à la fin de sa vie.", None),
    ("Alors dormir comme ça, c'est faire le mort.", None),
    ("Bilan : un nom rouge, quatre gâteaux, un oreiller au nord.", None),
    ("Aiko m'aime toujours. Mais elle a acheté un porte-bonheur.", None),
    ("Et toi, laquelle tu aurais faite ? Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
]
story = {"name": "superstitions", "engine": "toon", "music": "upbeat",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/superstitions.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len(t.split()) for t, _ in L), "mots")
