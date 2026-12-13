import json
# Combien : format PRIX (« Combien ça coûte au Japon ? », 3 prix à deviner). Moteur toon ; dessin : toon/src/shorts/combien.tsx.
# FAITS RÉELS (vérifiés le 2026-12-13) :
# - Gachapon (capsules) : la plupart coûtent 300 à 500 yens, quelques-uns plus (tokyocheapo.com « Gashapon guide » ;
#   The Star / Yomiuri, 29/11/2026 « Capsule toy craze surges in Japan with market nearing 300 billion yen »).
# - Hôtel capsule : une nuit coûte en général 3 000 à 6 000 yens (gotokyo.org « A guide to capsule hotels in Japan » ; prix Booking/Trip.com Tokyo).
# - Melons de Yubari (Hokkaido) : une paire vendue 5,8 millions de yens, record, à la première vente aux enchères de la saison
#   au marché de gros de Sapporo, mai 2026 (nippon.com / Jiji, 22/05/2026 ; record précédent 5 millions en 2019, Japan Times 24/05/2019).
#   Conversion ≈ 175-185 yens par euro fin 2026 -> plus de 30 000 €. Le prix de la 1re vente est une tradition festive et publicitaire.
L = [
    ("Au Japon, deux fruits coûtent plus cher qu'une petite voiture.", None),
    ("Avant de les voir, devine trois prix avec moi.", None),
    ("Prix numéro un. Une machine pleine de petites boules.", None),
    ("On tourne la poignée… et un jouet surprise tombe.", None),
    ("Ça s'appelle un gachapon. Il y en a partout.", "Ça s'appelle un gatchapone. Il y en a partout."),
    ("Alors, combien ? Réponds dans ta tête.", None),
    ("Entre 300 et 500 yens.", "Entre trois cents et cinq cents yènes."),
    ("Soit deux ou trois euros. Facile !", None),
    ("Prix numéro deux. Une nuit dans un hôtel capsule.", None),
    ("Ton lit, c'est une boîte. Juste assez grande pour s'allonger.", None),
    ("Mais il y a une lampe, une prise et un rideau.", None),
    ("Tu dirais combien, la nuit ?", None),
    ("Souvent entre 3000 et 6000 yens.", "Souvent entre trois mille et six mille yènes."),
    ("Vingt à trente-cinq euros. Pas mal pour Tokyo !", None),
    ("Prix numéro trois. Deux melons. Juste deux.", None),
    ("Des melons de Yubari, sur l'île d'Hokkaido.", "Des melons de Youbari, sur l'île d'Hokkaïdo."),
    ("Bien ronds, orange dedans, avec une petite tige en T.", "Bien ronds, orange dedans, avec une petite tige en thé."),
    ("Alors ? Dix euros ? Cent euros ?", None),
    ("En fait… en mai 2026, ils passent aux enchères.", "En fait… en mai deux mille vingt-six, ils passent aux enchères."),
    ("5 800 000 yens. Pour la paire !", "Cinq millions huit cent mille yènes. Pour la paire !"),
    ("Plus de trente mille euros. Un record !", None),
    ("Pourquoi ? C'est la toute première vente de la saison.", None),
    ("L'acheteur paie surtout pour la fête… et la publicité.", None),
    ("Moi, avec ce prix, j'achète une voiture. Et des melons.", None),
    ("Et toi, tu avais deviné lequel ? Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
]
story = {"name": "combien", "engine": "toon", "music": "upbeat",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/combien.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len(t.split()) for t, _ in L), "mots")
