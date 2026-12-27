import json
# La route au Japon : format VRAI OU FAUX, mini-histoire de Yuki jeune conductrice. Moteur toon : toon/src/shorts/routevf.tsx.
# 3 accroches comparées : (1) « Au Japon, le feu vert est bleu ! » GARDÉE (paradoxe visible en 1 seconde) ; (2) « Sans parking, pas de voiture » (fort, mais administratif) ;
#  (3) « Éclabousser un piéton : 34 euros d'amende » (gardée pour la fin : la plus étonnante).
# FAITS RÉELS (vérifiés le 2026-12-27) :
# - « ao » disait bleu et vert ; aoshingō est le nom officiel du feu depuis 1947 (nippon.com/en/nipponblog/m00121) ; depuis 1973, « le vert le plus bleu possible » (mentalfloss.com/article/515205 ; jalopnik.com).
# - Certificat de place de parking (shako shōmei), loi de 1962, délivré par la police ; exceptions : certaines petites voitures (kei) et certaines zones
#   (japaneselawtranslation.go.jp/en/laws/view/802 ; parkingreformatlas.org ; japantimes.co.jp 04/06/2017) -> « presque partout » ; vérification sur place : sompo-direct.co.jp (guide 車庫証明).
# - Feuille jaune et verte (wakaba / shoshinsha mark) : obligatoire la 1re année du permis ; se rabattre devant (割り込み) ou serrer (幅寄せ) une voiture qui la porte : 6 000 yens d'amende
#   (keishicho.metro.tokyo.lg.jp/kotsu/mark/mark.html, police de Tokyo).
# - Éclabousser un piéton (泥はね運転) : article 71 du code de la route, 6 000 yens pour une voiture (jafmate.jp 27/05/2025 ; kuruma-news.jp/post/744042). 1 € = 174,25 yens (02/12/2026) -> ≈ 34 €.
N = "narr"
L = [
    ("Au Japon, le feu vert est bleu !", None, N),
    ("Vrai ou faux ?", None, N),
    ("Vrai ! Enfin… presque.", None, N),
    ("Autrefois, un seul mot voulait dire bleu et vert.", None, N),
    ("Alors, tout le monde dit : le feu bleu.", None, N),
    ("Et en 1973, le Japon choisit le vert le plus bleu possible !", "Et en mille neuf cent soixante-treize, le Japon choisit le vert le plus bleu possible !", N),
    ("Deuxième ! Je veux acheter une voiture.", None, N),
    ("Le vendeur me demande : tu vas la garer où ?", None, N),
    ("Sans place de parking, pas de voiture ! Vrai ou faux ?", None, N),
    ("Vrai, presque partout !", None, N),
    ("Il faut un certificat, signé par la police.", None, N),
    ("Un policier peut même venir voir ta place.", None, N),
    ("Dans mon salon, ça ne compte pas.", None, N),
    ("Pourtant, elle rentre pile entre le canapé et le chat !", None, N),
    ("Troisième ! Cette feuille jaune et verte, c'est pour faire joli.", None, N),
    ("Vrai ou faux ?", None, N),
    ("Faux ! Elle dit : attention, je débute.", None, N),
    ("Elle est obligatoire pendant un an.", None, N),
    ("Moi, je l'ai aussi collée sur mon front.", None, N),
    ("Et si tu me coupes la route, tu paies une amende !", None, N),
    ("En fait, la loi va encore plus loin.", None, N),
    ("Il pleut. Une grande flaque. Et un piéton bien habillé…", None, N),
    ("Éclabousser quelqu'un, c'est interdit !", None, N),
    ("Six mille yens d'amende, environ trente-quatre euros.", "Six mille yènes d'amende, environ trente-quatre euros.", N),
    ("Et sous la boue, c'était qui ? Le policier !", None, N),
    ("Et toi, tu avais trouvé la fausse ? Dis-le en commentaire !", None, N),
    ("Abonne-toi pour la suite !", None, N),
]
story = {"name": "routevf", "engine": "toon", "music": "disco",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": v} for t, s, v in L]}
json.dump(story, open("stories/routevf.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len(t.replace(" ?", "?").replace(" !", "!").replace(" :", ":").split()) for t, _, _ in L), "mots")
