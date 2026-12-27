import json
# Faux ramen : format PRIX (« Devine le prix de ce faux ramen »), une mini-histoire de Yuki. Moteur toon : toon/src/shorts/ramen160.tsx.
# FAITS RÉELS (vérifiés le 2026-12-27) :
# - Faux ramen (style iekei, bol de 19,5 cm, moulé sur un vrai et peint à la main au Japon) vendu 28 160 yens TTC par un magasin spécialisé
#   (shop.ganso-sample.com/products/2100100002534). 1 € = 174,25 yens le 02/12/2026 (valutafx.com) -> 161,6 €.
#   Autre source sur l'ordre de grandeur : un faux plat coûte 10 à 20 fois le vrai (vice.com « A visit to Japan's fake food capital » ; finance.yahoo.com « $90 million fake food industry »).
# - Vrai bol : environ 1 000 yens (japanramenguide.com, prix 2026 : 950 à 1 350 yens ; seuil des « 1 000 yens », asianews.it, unseen-japan.com) -> ≈ 6 €. 160 / 6 = 26,7 : « vingt-cinq bols ».
# - Gujo Hachiman (préfecture de Gifu), berceau du métier ; ≈ 60 % des faux plats du Japon viennent de Gifu (madeinlocal.jp/area/gifu/knowledge/022 ; en.wikipedia.org Takizo Iwasaki : 60-70 %).
# - Laitue : cire blanche puis verte versée sur de l'eau à 40 °C, étirée, pliée, enroulée, coupée en deux (nippon.com/en/nipponblog/m00036 ; soranews24.com 04/11/2013).
# - Moules en silicone faits sur de vrais aliments, puis peinture à la main (fun-japan.jp/en/articles/14144 ; vice.com ; smithsonianmag.com). Aujourd'hui surtout du PVC.
# - 1932 : Takizo Iwasaki copie en cire l'omelette de sa femme Suzu (ganso-sample.com/weblog/17141 ; madeinlocal.jp). LÉGENDE, dite comme telle : les gouttes de bougie sur le tatami,
#   et sa femme qui ne voit pas la différence (en.wikipedia.org ; finance.yahoo.com « according to the legend »).
# - Son entreprise est le plus gros fabricant du Japon (CNN 16/12/2024) ; environ 7 clients sur 10 louent au lieu d'acheter (iwasaki-ts.co.jp/plan : « 約7割のお店が貸付サービス »).
# Aucune marque montrée ni nommée.
N = "narr"
L = [
    ("Je croque dans ce ramen… et ma dent fait crac !", "Je croque dans ce ramène… et ma dent fait crac !", N),
    ("Il est en plastique. Et il coûte une fortune !", None, N),
    ("À ton avis ? Vingt, soixante ou cent soixante euros ?", None, N),
    ("Au Japon, plein de restaurants mettent de faux plats en vitrine.", None, N),
    ("Des nouilles qui flottent. Une bière qui ne coule jamais !", None, N),
    ("Le patron découvre mes traces de dents.", None, N),
    ("Tu l'as cassé ? Tu le répares !", None, "mid"),
    ("Me voilà à Gujo Hachiman, la capitale du faux plat.", "Me voilà à Goujo Hatchimane, la capitale du faux plat.", N),
    ("Ici, un artisan travaille encore la cire, dans l'eau chaude.", None, N),
    ("Il tire, il plie, il roule… et voilà une laitue !", "Il tire, il plie, il roule. Et voilà, une laitue !", N),
    ("Il la coupe : même l'intérieur a l'air vrai !", None, N),
    ("À mon tour ! Ma laitue ressemble à une chaussette.", None, N),
    ("Pour le ramen, on moule de vrais ingrédients.", None, N),
    ("Puis on peint tout à la main, même le gras du porc.", None, N),
    ("Alors, son prix ? Cent soixante euros !", None, N),
    ("Pour ce prix, je mange vingt-cinq vrais bols !", None, N),
    ("En fait, tout commence avec une bougie.", None, N),
    ("Selon la légende, la cire tombe sur le tatami, comme une fleur.", None, N),
    ("Alors en 1932, Takizo Iwasaki copie l'omelette de sa femme.", "Alors, en mille neuf cent trente-deux, Takizo Iwassaki copie l'omelette de sa femme.", N),
    ("Et on raconte qu'elle n'a pas vu la différence !", None, N),
    ("Aujourd'hui, son entreprise est numéro un au Japon.", None, N),
    ("Et sept clients sur dix n'achètent pas leurs faux plats…", None, N),
    ("Ils les prennent en location, comme un appartement !", None, N),
    ("Ce soir, le patron m'offre un vrai bol. Enfin… je crois.", None, N),
    ("Et toi, tu avais deviné ? Dis-le en commentaire !", None, N),
    ("Abonne-toi pour la suite !", None, N),
]
story = {"name": "ramen160", "engine": "toon", "music": "upbeat",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": v} for t, s, v in L]}
json.dump(story, open("stories/ramen160.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len(t.replace(" ?", "?").replace(" !", "!").replace(" :", ":").split()) for t, _, _ in L), "mots")
