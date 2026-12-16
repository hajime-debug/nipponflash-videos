import json
# Oshaku : format TUTO ABSURDE (modèle reverence.py). Moteur toon (toon/src/shorts/oshaku.tsx). Voix narr (Yuki).
# FAIT RÉEL : au Japon, au restaurant ou à l'izakaya, on ne se sert pas soi-même à boire : on remplit le verre des autres
#   (oshaku), et l'autre te ressert ; on tient son verre à deux mains quand on te sert ; on attend le « kanpai » pour boire.
#   Sources : Islands « The Surprising Etiquette Mistake You'll Want To Avoid When Drinking In Japan »
#   islands.com/1914295/etiquette-mistake-avoid-drinking-japan-pouring-own-drink ; Japan Travel (JNTO) « Drinking the Japanese way »
#   japan.travel/en/us/blog/drinking-the-japanese-way ; Tasting Table « You Shouldn't Be Pouring Drinks For Yourself At Restaurants In Japan ».
# Le reste (chaîne de bouteilles jusqu'à tout le Japon) est volontairement absurde.
L = [
    ("Si ton verre est vide au restaurant japonais…", None),
    ("la plupart des gens prennent la bouteille.", None),
    ("Et ils se servent eux-mêmes, tranquillement.", None),
    ("Mais c'est une erreur.", None),
    ("Regarde : toute la table te fixe en silence.", None),
    ("Au Japon, on ne se sert jamais soi-même.", None),
    ("On remplit le verre des autres.", None),
    ("Et ce sont eux qui remplissent le tien.", None),
    ("Quand on te sert, tiens ton verre à deux mains.", None),
    ("Donc, il y a trois étapes.", None),
    ("Premièrement, remplis le verre de ton voisin.", None),
    ("Même s'il est déjà plein. Surtout s'il est plein.", None),
    ("Il comprendra le message. Il te servira à son tour.", None),
    ("Deuxièmement, ne quitte plus jamais la bouteille.", None),
    ("Ton voisin te ressert. Tu le ressers.", None),
    ("Le serveur passe. Ressers aussi le serveur.", None),
    ("Le cuisinier sort. Il tend son verre à deux mains.", None),
    ("Troisièmement, sors dans la rue avec ta bouteille.", None),
    ("Sers les passants. Ils te serviront aussi.", None),
    ("Puis le chauffeur de bus. Puis toute la ville.", None),
    ("Bientôt, tout le Japon tient une bouteille.", None),
    ("Cent vingt millions de verres pleins. Personne ne boit.", None),
    ("Parce que personne n'a encore dit : kanpaï !", None),
    ("Toi, tu t'arrêtes à quelle étape ? Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
    ("Et surtout, n'oublie jamais une chose.", None),
]
story = {"name": "oshaku", "engine": "toon", "music": "upbeat",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/oshaku.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len((s or t).split()) for t, s in L), "mots")
