import json
# Noeljapon : format VRAI OU FAUX (3 affirmations, compte à rebours dit par Yuki). Moteur toon (studio/toon), dessin : toon/src/shorts/noeljapon.tsx.
# FAITS RÉELS (vérifiés le 2026-12-16) :
# - Noël (25 décembre) n'est pas un jour férié au Japon ; peu de chrétiens (~1 %) ; le 24 au soir est une soirée en amoureux,
#   « comme une deuxième Saint-Valentin » (Japan Times 2024-12-18 « christmas-eve-date-japan-relationships » ; CNN/KRDO 2024-12-24
#   « Why couples in Japan treat Christmas like a second Valentine's Day » ; tofugu.com « Christmas in Japan »).
# - KFC à Noël : campagne « Kurisumasu ni wa Kentakkii » (Kentucky pour Noël) lancée en 1974 ; des millions de familles, commandes
#   réservées des semaines à l'avance (Smithsonian « Why Japan celebrates Christmas with KFC » ; global.kfc.com « How Kentucky for
#   Christmas began in Japan » ; Fortune 2025-12-22).
# - Joya no kane : le 31 décembre, les temples bouddhistes sonnent la cloche 108 fois, une fois par désir terrestre (bonnō) ;
#   souvent 107 coups avant minuit et le dernier après (Wikipedia « Joya no Kane » ; nippon.com ; kiyomizudera.or.jp).
# - Le Nouvel An (shōgatsu, 1er au 3 janvier) est la grande fête familiale et fériée (nippon.com).
T = "Trois… deux… un…"
L = [
    ("Au Japon, pour Noël, on fait la queue… devant un fast-food.", None),
    ("Vrai ou faux ? Trois affirmations. Une seule est fausse.", None),
    ("Moi, Yuki, je me suis trompée. Et toi ?", None),
    ("Numéro un. Au Japon, le 25 décembre est un jour férié.", "Numéro un. Au Japon, le vingt-cinq décembre est un jour férié."),
    ("Vrai ou faux ? " + T, None),
    ("Faux ! Le 25 décembre, tout le monde va travailler.", "Faux ! Le vingt-cinq décembre, tout le monde va travailler."),
    ("Très peu de Japonais sont chrétiens.", None),
    ("Le soir du 24, c'est surtout une soirée en amoureux.", "Le soir du vingt-quatre, c'est surtout une soirée en amoureux."),
    ("Restaurants complets, illuminations… une deuxième Saint-Valentin !", None),
    ("Numéro deux. À Noël, des millions de familles mangent du poulet frit.", None),
    ("Vrai ou faux ? " + T, None),
    ("Vrai ! Tout vient d'une publicité de 1974.", "Vrai ! Tout vient d'une publicité de mille neuf cent soixante-quatorze."),
    ("Son slogan : « Kentucky pour Noël ! »", None),
    ("Aujourd'hui, on réserve son seau de poulet des semaines à l'avance.", None),
    ("Numéro trois. Au Nouvel An, les temples sonnent la cloche 108 fois.", "Numéro trois. Au Nouvel An, les temples sonnent la cloche cent huit fois."),
    ("Vrai ou faux ? " + T, None),
    ("Vrai ! Ça s'appelle le joya no kane.", "Vrai ! Ça s'appelle le djoya no kané."),
    ("Un coup pour chaque désir humain. Il y en aurait 108.", "Un coup pour chaque désir humain. Il y en aurait cent huit."),
    ("Souvent, le dernier coup sonne juste après minuit.", None),
    ("En fait, la vraie grande fête en famille, c'est le Nouvel An.", None),
    ("Noël, lui, c'est poulet frit et rendez-vous galant.", None),
    ("Et toi, tu avais trouvé la fausse ? Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
]
story = {"name": "noeljapon", "engine": "toon", "music": "upbeat",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/noeljapon.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len(t.split()) for t, _ in L), "mots")
