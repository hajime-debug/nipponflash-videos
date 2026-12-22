import json
# Bain de yuzu (柚子湯, yuzuyu) au solstice d'hiver (冬至, tōji) : format TUTO ABSURDE (modèle gateaunoel.py). Moteur toon. Voix narr (Yuki).
# FAIT RÉEL : au solstice d'hiver (tōji, le 22 décembre en 2026 au Japon), on prend un bain chaud avec des yuzus (agrume jaune) qui flottent :
#   le yuzuyu, censé réchauffer et protéger des rhumes tout l'hiver ; on mange aussi du potiron (kabocha). Les sentō et onsen en proposent,
#   et des zoos (Izu Shaboten Zoo, Nagasaki Bio Park…) offrent un bain de yuzu à leurs capybaras.
#   Sources : Wikipedia « Yuzu bath » en.wikipedia.org/wiki/Yuzu_bath ; Just One Cookbook « Japanese Winter Solstice Traditions (Toji) »
#   justonecookbook.com/japanese-winter-solstice-traditions-toji/ ; nippon.com « Soaking and seasoning: the aromatic pleasures of yuzu »
#   nippon.com/en/views/b06004/ ; Unseen Japan « Capybara in a yuzu bath » unseen-japan.com/yuzu-baths ;
#   Time Out Tokyo « Join Tokyo in taking a yuzu bath » timeout.com/tokyo/news/join-tokyo-in-taking-a-yuzu-bath-on-saturday-december-22
# Le reste (cent yuzus, les voisins dans la baignoire, le Fuji en canard) est volontairement absurde.
L = [
    ("Si tu prends un bain au Japon le 22 décembre…", "Si tu prends un bain au Japon le vingt-deux décembre…"),
    ("la plupart des gens mettent de la mousse.", None),
    ("Mais c'est une erreur.", None),
    ("Le 22 décembre, c'est tōji, le solstice d'hiver.", "Le vingt-deux décembre, c'est tôdji, le solstice d'hiver."),
    ("La nuit la plus longue de l'année.", None),
    ("Ce soir-là, on met des yuzus dans le bain.", "Ce soir-là, on met des youzous dans le bain."),
    ("Le yuzu, c'est un petit agrume jaune.", "Le youzou, c'est un petit agrume jaune."),
    ("Ça sent le citron, en plus doux.", None),
    ("Ce bain s'appelle le yuzuyu.", "Ce bain s'appelle le youzou-you."),
    ("Il paraît qu'il protège du rhume tout l'hiver.", None),
    ("Même les capybaras des zoos y ont droit.", None),
    ("Donc, il y a trois étapes.", None),
    ("Premièrement, mets un yuzu dans ton bain.", "Premièrement, mets un youzou dans ton bain."),
    ("Puis dix. Puis cent.", None),
    ("Ta baignoire devient jaune fluo.", None),
    ("Ton chat sent le citron pendant une semaine.", None),
    ("Deuxièmement, invite tes voisins.", None),
    ("Et les capybaras du zoo.", None),
    ("Tout le monde dans ta baignoire, en silence.", None),
    ("L'eau déborde jusque dans la rue.", None),
    ("Troisièmement, transforme tout le Japon en bain de yuzu.", "Troisièmement, transforme tout le Japon en bain de youzou."),
    ("Tokyo devient un onsen géant.", "Tokyo devient un onnsène géant."),
    ("Le mont Fuji flotte comme un canard en plastique.", None),
    ("Les trains s'arrêtent. Tout le pays sent le yuzu.", "Les trains s'arrêtent. Tout le pays sent le youzou."),
    ("Cent vingt millions de personnes disent « aaah » en même temps.", None),
    ("Toi, tu préfères la mousse ou le yuzu ? Dis-le en commentaire !", "Toi, tu préfères la mousse ou le youzou ? Dis-le en commentaire !"),
    ("Abonne-toi pour la suite !", None),
    ("Et surtout, n'oublie jamais une chose.", None),
]
story = {"name": "yuzuyu", "engine": "toon", "music": "upbeat",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/yuzuyu.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len((s or t).split()) for t, s in L), "mots")
