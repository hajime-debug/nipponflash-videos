import json
# Argent : format JAMAIS (« Ne fais JAMAIS ça au Japon avec l'argent », 3 erreurs de Yuki). Moteur toon ; dessin : toon/src/shorts/argent.tsx.
# FAITS RÉELS :
# - Plateau à monnaie (karuton / cash tray) : en caisse, on pose l'argent sur le petit plateau au lieu de le tendre de la main à la main ;
#   le vendeur rend la monnaie en la comptant devant le client (Japan Times « Dear Alice : change trays », 2015 ;
#   fun-japan.jp « Manners when checking out in Japan » 11607 ; SoraNews24 2018, manières au konbini).
# - Shūgi (argent offert au mariage) : billets NEUFS (shinsatsu, on va les chercher à la banque), dans une enveloppe shūgi-bukuro ;
#   montant impair (30 000 yens est l'usage pour un ami), car un nombre pair se divise par deux = le couple pourrait se séparer
#   (nippon.com « Shūgi and Kōden: Money Gifts Expressing Congratulations or Condolences » gu020005 ; Wikipedia « Shūgi-bukuro »).
# - Kōden (funérailles) : l'inverse, on évite les billets neufs, qui donneraient l'impression d'avoir préparé l'argent en attendant
#   le décès ; si on n'a que du neuf, on le plie d'abord (nippon.com gu020005 et gu020007 « Funeral etiquette in Japan »).
L = [
    ("Au Japon, même un billet de banque a ses règles secrètes.", None),
    ("Et moi, je les ai toutes ratées. En une semaine.", None),
    ("Numéro un. Au restaurant de ramen, je paie l'addition.", None),
    ("Je tends mon billet au chef, bien droit, la main tendue.", None),
    ("Il ne le prend pas. Il regarde un petit plateau.", None),
    ("Au Japon, on pose l'argent sur ce plateau.", None),
    ("Et le chef compte la monnaie devant toi, pièce par pièce.", None),
    ("Numéro deux. Mon amie Aiko se marie.", None),
    ("Au Japon, on offre de l'argent dans une belle enveloppe.", None),
    ("Moi, j'y glisse mes billets tout froissés.", None),
    ("La mariée sourit… mais son sourire tremble.", None),
    ("Pour un mariage, il faut des billets neufs, pris exprès à la banque.", None),
    ("Numéro trois. J'ai mis vingt mille yens. Un beau chiffre rond.", "Numéro trois. J'ai mis vingt mille yènes. Un beau chiffre rond."),
    ("Toute la table se tait.", None),
    ("Vingt mille, ça se coupe en deux. Comme un couple qui se sépare !", "Vingt mille, ça se coupe en deux. Comme un couple qui se sépare !"),
    ("Alors on donne un montant impair. Souvent trente mille yens.", "Alors on donne un montant impair. Souvent trente mille yènes."),
    ("Donc, des billets neufs, partout, tout le temps ? Non !", None),
    ("En fait, aux funérailles, c'est l'inverse.", None),
    ("Des billets neufs, ça voudrait dire que tu avais préparé l'argent… en attendant le décès.", None),
    ("Alors, si tu n'as que du neuf, tu le plies d'abord.", None),
    ("Bilan : un billet, trois pièges.", None),
    ("Et toi, tu aurais fait laquelle ? Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
]
story = {"name": "argent", "engine": "toon", "music": "upbeat",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/argent.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len(t.split()) for t, _ in L), "mots")
