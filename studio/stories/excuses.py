import json
# Excuses : format LISTE (« 3 excuses incroyables au Japon »). Moteur toon, dessin : toon/src/shorts/excuses.tsx.
# FAITS RÉELS (vérifiés le 2026-12-26) :
# - Train parti 20 s trop tôt : Tsukuba Express, gare de Minami-Nagareyama, 14 nov. 2017, 9 h 44 min 20 s au lieu de 9 h 44 min 40 s ;
#   excuses publiques de la compagnie, aucune plainte de voyageur (rnz.co.nz/news/world/344053 ; sbs.com.au ; NPR 16/11/2017).
# - Kobe (service des eaux de la ville), juin 2018 : employé sorti ~3 min avant sa pause pour acheter un bento, 26 fois en 7 mois ;
#   une demi-journée de salaire retenue ; conférence de presse, quatre responsables debout qui s'inclinent (CNN 22/06/2018 ; SCMP ; CBS News).
# - Glace à l'eau à 60 yens depuis 25 ans, passée à 70 yens le 1er avril 2016 : publicité télé d'une minute, une centaine d'employés et le président
#   s'inclinent (j-cast.com/2016/04/02263113 ; Reuters « Enough apologies », finance.yahoo.com ; SoraNews24 04/04/2016).
#   Ventes d'avril 2016 : +10 % sur un an (j-cast.com/2016/05/09266278 ; gendai.media/articles/-/97568).
#   2024 : la marque promet en photos de s'incliner toujours plus bas à chacune de ses prochaines hausses (Reuters, même article).
# - Au Japon, s'excuser exprime surtout le regret pour la gêne subie, pas la faute (Harvard, Program on Negotiation ; Maddux et al.).
# Aucune marque ni mascotte montrée ou nommée : glace bleue inventée.
N = "narr"
L = [
    ("Un train part vingt secondes trop tôt… et la compagnie s'excuse !", None),
    ("C'est arrivé près de Tokyo. Et ce n'est que la première !", None),
    ("Aucun voyageur ne s'était plaint. Aucun !", None),
    ("Moi, j'étais sur le quai. Je n'ai rien vu.", None),
    ("Deuxième excuse. À Kobe, mon collègue a faim.", "Deuxième excuse. À Kobé, mon collègue a faim."),
    ("Il file acheter son bento… trois minutes avant la pause.", None),
    ("Trois minutes ! Moi, j'en prends dix.", None),
    ("Il l'a fait vingt-six fois, en sept mois.", None),
    ("Alors, ses chefs convoquent la télé !", None),
    ("Quatre messieurs se lèvent… et s'inclinent très bas.", None),
    ("Et lui perd une demi-journée de salaire.", None),
    ("Troisième excuse : ma glace préférée.", None),
    ("Soixante yens, le même prix pendant vingt-cinq ans.", "Soixante yènes, le même prix pendant vingt-cinq ans."),
    ("Un matin, horreur : le prix passe à soixante-dix !", None),
    ("Huit centimes d'euro de plus !", None),
    ("Une centaine d'employés s'alignent devant l'usine.", None),
    ("Et ils s'inclinent, à la télé, pendant une minute.", None),
    ("Moi, je pleure dans ma glace.", None),
    ("En fait, au Japon, s'excuser ne veut pas toujours dire : je suis coupable.", "En fait, au Japon, s'excuser ne veut pas toujours dire : je suis coupable."),
    ("Ça veut dire : je t'ai gêné, et je le sais.", "Ça veut dire : je t'ai gêné, et je le sais."),
    ("Et le plus fou ? La glace s'est vendue encore mieux !", None),
    ("Dix pour cent de plus, dès le premier mois.", None),
    ("Et la marque a promis une chose.", None),
    ("À chaque nouvelle hausse, elle s'inclinera… encore plus bas !", None),
    ("Et toi, tu t'excuses trop pour quoi ? Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
]
story = {"name": "excuses", "engine": "toon", "music": "upbeat",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": N} for t, s in L]}
json.dump(story, open("stories/excuses.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len(t.replace(" ?", "?").replace(" !", "!").replace(" :", ":").replace("« ", "«").replace(" »", "»").split()) for t, _ in L), "mots")
