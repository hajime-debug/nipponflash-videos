import json
# Kotatsu : format HISTOIRE (« Chez ma famille d'accueil, tout le monde… sauf moi »). Moteur toon ; dessin : toon/src/shorts/kotatsu.tsx.
# FAITS RÉELS (vérifiés le 2026-12-14) :
# - Beaucoup de logements japonais n'ont pas de chauffage central : on chauffe pièce par pièce (Japan Times, 08/02/2013,
#   « Life under the kotatsu — let the upper body fend for itself » ; Wikipedia « Kotatsu »).
# - Kotatsu : table basse avec un chauffage (électrique aujourd'hui) dessous et une couverture (futon) entre le cadre et le plateau ;
#   l'idée remonte au XIVe siècle (époque Muromachi), autour du foyer irori au charbon de bois (Wikipedia « Kotatsu » ; japanobjects.com).
# - Dicton japonais : dormir dans le kotatsu fait attraper un rhume (« kotatsu de neru to kaze o hiku ») (SoraNews24 / Japan Today, 27/12/2022).
# - Chanson pour enfants « Yuki » (manuel Monbushō, 1911) : « le chat se roule en boule dans le kotatsu » (neko wa kotatsu de maruku naru).
K = "kotatsou"
L = [
    ("Chez ma famille d'accueil, l'hiver, tout le monde vit sous une table.", None),
    ("Tout le monde… sauf moi.", None),
    ("Premier soir à Tokyo. Il fait 12 degrés dans le salon.", "Premier soir à Tokyo. Il fait douze degrés dans le salon."),
    ("Je cherche le radiateur. Il n'y en a pas.", None),
    ("Beaucoup de maisons japonaises n'ont pas de chauffage central.", None),
    ("On chauffe pièce par pièce. Et parfois… pas du tout.", None),
    ("Essai numéro un : trois pulls, deux paires de chaussettes.", None),
    ("Je ressemble à un bonhomme de neige. Et j'ai toujours froid.", None),
    ("Essai numéro deux : du thé brûlant, debout, en sautillant.", None),
    ("Ma famille me regarde, assise par terre, sans bouger.", None),
    ("Leurs jambes sont cachées sous une couverture, autour d'une table basse.", None),
    ("Mamie soulève la couverture et me dit : viens !", None),
    ("En fait… cette table, c'est un kotatsu.", f"En fait… cette table, c'est un {K}."),
    ("Dessous, il y a un petit chauffage électrique.", None),
    ("La couverture garde toute la chaleur autour des jambes.", None),
    ("L'idée a sept cents ans. Avant, on y mettait du charbon de bois.", None),
    ("Je glisse mes jambes dessous. C'est le paradis.", None),
    ("Une heure plus tard, impossible de sortir.", None),
    ("On mange, on joue et on regarde la télé dessous.", None),
    ("Les Japonais disent que dormir sous un kotatsu donne un rhume.", f"Les Japonais disent que dormir sous un {K} donne un rhume."),
    ("Évidemment… je m'endors quand même.", None),
    ("Une chanson pour enfants de 1911 s'appelle… Yuki.", "Une chanson pour enfants de mille neuf cent onze s'appelle… Yuki."),
    ("Elle dit que le chat se roule en boule dans le kotatsu.", f"Elle dit que le chat se roule en boule dans le {K}."),
    ("Ce soir-là, le chat, c'était moi.", None),
    ("Et toi, tu sortirais de sous la table ? Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
]
story = {"name": "kotatsu", "engine": "toon", "music": "school",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/kotatsu.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len(t.split()) for t, _ in L), "mots")
