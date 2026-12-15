import json
# Gares : format LISTE (« 3 choses dans les gares japonaises qui devraient exister partout »). Moteur toon,
# dessin : studio/toon/src/shorts/gares.tsx ; ce fichier = la voix off (OmniVoice, une ligne par phrase).
# FAITS RÉELS :
# - Certificat de retard (遅延証明書, chien shōmeisho) : délivré gratuitement aux voyageurs quand le train a du retard
#   (JR East : à partir de 5 minutes, aussi en ligne), à montrer à l'école ou au travail
#   (en.wikipedia.org/wiki/Delay_certificate ; jreast.co.jp/press/2012/20120812.pdf).
# - Ekiben (駅弁) : bentos vendus dans les gares, spécialités locales propres à chaque région ; le premier est traditionnellement
#   daté de 1885 à Utsunomiya (boulettes de riz et radis mariné) (en.wikipedia.org/wiki/Ekiben ; web-japan.org « Ekiben: Train Bento Boxes »).
# - Tampons de gare (eki stamp, 駅スタンプ) : tampons encreurs gratuits en libre-service dans de nombreuses gares, un dessin
#   différent par gare, que les voyageurs collectionnent dans un carnet (en.wikipedia.org/wiki/Eki_stamp ; JR East).
L = [
    ("Au Japon, un retard de train te donne… un papier officiel.", None),
    ("Et ce n'est même pas le plus étrange dans les gares.", None),
    ("Voici trois choses des gares japonaises qui devraient exister partout.", None),
    ("Numéro un. Mon train arrive avec dix minutes de retard.", None),
    ("À la sortie, un employé distribue des petits papiers.", None),
    ("C'est un certificat de retard. Gratuit.", None),
    ("Je le montre à mon professeur… et je ne suis pas punie !", None),
    ("Chez JR East, il existe dès cinq minutes de retard.", "Chez JR Iste, il existe dès cinq minutes de retard."),
    ("Numéro deux. J'ai faim, juste avant le train.", None),
    ("Pas de sandwich triste ici.", None),
    ("Le quai vend des bentos de gare : les ekiben.", "Le quai vend des bentos de gare : les ékibenne."),
    ("Chaque région a les siens. Bœuf, crabe, poulpe…", None),
    ("On les mange assis, en regardant le paysage.", None),
    ("Le premier ekiben date de 1885 !", "Le premier ékibenne date de mille huit cent quatre-vingt-cinq !"),
    ("Numéro trois. Près du guichet, je vois un gros tampon.", None),
    ("Il est là, en libre service. Avec de l'encre.", None),
    ("Je tamponne mon carnet. Un dessin unique de la gare !", None),
    ("En fait, beaucoup de gares ont leur propre tampon.", None),
    ("Et des voyageurs font tout le pays pour les collectionner.", None),
    ("Moi, j'en ai déjà trois. Il m'en reste des centaines…", None),
    ("Alors, laquelle tu voudrais chez toi ? Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
]
story = {"name": "gares", "engine": "toon", "music": "upbeat",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/gares.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len(t.split()) for t, _ in L), "mots")
