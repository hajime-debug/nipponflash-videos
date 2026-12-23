import json
# Ecolevf : format VRAI OU FAUX (3 affirmations sur l'école au Japon). Moteur toon ; dessin : toon/src/shorts/ecolevf.tsx.
# (stories/ecole.py est une ancienne histoire 3D, à ne pas confondre.)
# FAITS RÉELS :
# - O-sōji : chaque jour, les élèves nettoient eux-mêmes classes, couloirs et toilettes (la plupart des écoles publiques
#   n'emploient pas d'agents d'entretien pour ça) (Kids Web Japan « On-duty activity », web-japan.org 2021 ; SoraNews24 2015/10/06 ;
#   good.is « Japan children clean schools »).
# - Année scolaire : elle commence en avril (cérémonie d'entrée début avril, saison des cerisiers) ; vacances d'été d'environ
#   40 jours, de fin juillet à fin août (Kids Web Japan « The New School Year » et « Summer Vacation » ; nippon.com ; Japan Times 2022/04/05).
# - Dès l'entrée à l'école (6 ans), les enfants vont à l'école sans leurs parents, à pied, souvent en petit groupe du quartier,
#   cartable randoseru ; certains prennent même le train seuls (CBS News « In Japan, first graders travel solo to school on the train » ;
#   Japan Today « Preparing your child to walk to school in Japan without you »).
# (Le repas servi en classe par les élèves a déjà été fait : kyushoku, 2026-12-08.)
T = "Trois… deux… un…"
L = [
    ("Au Japon, il y a une école sans femme de ménage.", None),
    ("Et pourtant, elle brille. Qui nettoie ?", None),
    ("Vrai ou faux ? Trois affirmations sur l'école japonaise.", None),
    ("Moi, Yuki, je me suis trompée. Et toi ?", None),
    ("Numéro un. Chaque jour, les élèves nettoient leur école.", None),
    ("Vrai ou faux ? " + T, None),
    ("Vrai ! Ça s'appelle le o-sôji.", "Vrai ! Ça s'appelle le o-sodji."),
    ("Balai, serpillière, chiffon… tout le monde s'y met.", None),
    ("Les classes, les couloirs, et même les toilettes !", None),
    ("Numéro deux. L'année scolaire commence en septembre.", None),
    ("Vrai ou faux ? " + T, None),
    ("Faux ! Au Japon, elle commence en avril.", None),
    ("Juste quand les cerisiers sont en fleurs.", None),
    ("La photo de classe sous les fleurs roses, c'est un classique.", None),
    ("Et les vacances d'été ? Environ quarante jours seulement.", None),
    ("Numéro trois. Dès six ans, on va à l'école sans ses parents.", None),
    ("Vrai ou faux ? " + T, None),
    ("Vrai ! À pied, avec un gros cartable sur le dos.", None),
    ("Souvent en petit groupe avec les enfants du quartier.", None),
    ("Certains prennent même le train tout seuls !", None),
    ("En fait, l'école apprend aussi à se débrouiller.", None),
    ("Moi, à six ans, je ne savais même pas plier mon pull.", None),
    ("Et toi, tu avais trouvé la fausse ? Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
]
story = {"name": "ecolevf", "engine": "toon", "music": "school",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/ecolevf.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len(t.split()) for t, _ in L), "mots")
