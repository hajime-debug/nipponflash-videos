import json
# Fukubukuro : format TUTO ABSURDE (16h). « Si tu dors sur un trottoir pour un pull hideux au Japon… » (sacs surprises du Nouvel An).
# Moteur toon (toon/src/shorts/fukubukuro.tsx), voix narr (Yuki).
# 3 idées / accroches comparées : (1) « Si tu dors sur un trottoir pour un pull hideux au Japon… » GARDÉE (absurde tout de suite, une seule image, et la dernière
#  phrase « Et tu sais déjà ce qui arrive… » s'enchaîne mot pour mot avec elle) ; (2) « Si tu achètes un sac sans savoir ce qu'il y a dedans au Japon… » (explique trop tôt) ;
#  (3) « Si ton enveloppe du Nouvel An est vide au Japon… » (otoshidama : un seul gag).
# FAITS RÉELS (vérifiés le 2027-01-01) :
#  - Fukubukuro = sacs surprises vendus au Nouvel An, souvent sans connaître le contenu (aujourd'hui certains magasins l'affichent, d'où « souvent ») :
#    en.wikipedia.org/wiki/Fukubukuro ; tobu.co.jp/monthly/lifestyle/202601.html
#  - Files toute la nuit : Shibuya 109, des gens dès 20 h la veille, 1 600 personnes à l'ouverture le 2/1/2016 : wwdjapan.com/?p=194949 ;
#    tokyofashion.com/fukubukuro-lucky-bags-shibuya-109-pictures-13/ ; 2 000 personnes au Takashimaya de Yokohama avant l'ouverture, le 3/1/2026 : kanaloco.jp/news/life/article-1236828.html
#  - Origine : époque d'Edo, un marchand de kimonos (Echigoya selon une version) vendait ses restes de tissu en sacs : tobu.co.jp (ci-dessus) ; nazology.kusuguru.co.jp/archives/167691
#    (origine discutée : on dit « on raconte »).
#  - Échanges entre inconnus devant le 109 à Shibuya le matin du 2 janvier (2013, 2016, « tradition annuelle ») : tokyofashion.com et wwdjapan.com (ci-dessus) ; on dit « on a vu ».
# Le reste (chaussure, grille-pain, sumo, train, mamie) est volontairement absurde.
L = [
    ("Si tu dors sur un trottoir pour un pull hideux au Japon…", "Si tu dors sur un trottoir pour un pull hideux au Japon…"),
    ("la plupart des gens pleurent et le cachent au placard.", None),
    ("Mais c'est une erreur.", None),
    ("Ton pull vient d'un fukubukuro.", "Ton pull vient d'un foukou-boukouro."),
    ("C'est un sac surprise, vendu au Nouvel An.", None),
    ("Certains font la queue toute la nuit.", None),
    ("Souvent, sans savoir ce qu'il y a dedans.", None),
    ("On raconte qu'un marchand de kimonos y vendait ses restes.", None),
    ("À Shibuya, on a même vu des inconnus échanger leurs ratés dehors.", "À Chibouya, on a même vu des inconnus échanger leurs ratés dehors."),
    ("Donc, il y a trois étapes.", None),
    ("Premièrement, brandis ton pull comme un trophée.", None),
    ("Un monsieur craque. Il te donne sa chaussure.", None),
    ("Une seule.", None),
    ("C'est déjà mieux que le pull.", None),
    ("Deuxièmement, ne t'arrête plus d'échanger.", None),
    ("La chaussure devient un grille-pain.", None),
    ("Le grille-pain devient un sumo.", None),
    ("Et le sumo devient un train.", None),
    ("Le conducteur cherchait un ami.", None),
    ("Gare ton train au parking à vélos.", None),
    ("Troisièmement, échange-toi toi-même.", None),
    ("Entre dans un sac, et souris.", None),
    ("Une mamie attend toute la nuit pour toi.", None),
    ("Elle ouvre. Elle te regarde. Elle pleure.", None),
    ("Et elle te cache au placard.", None),
    ("Le sumo y est déjà.", None),
    ("Au matin, elle t'échange contre un pull hideux.", None),
    ("Elle l'adore.", None),
    ("Et toi, c'était quoi, ton pire cadeau ?", None),
    ("Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
    ("Tiens, il reste un sac sur le trottoir.", None),
    ("Et tu sais déjà ce qui arrive…", None),
]
story = {"name": "fukubukuro", "engine": "toon", "music": "disco",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/fukubukuro.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len(t.split()) for t, s in L), "mots")
