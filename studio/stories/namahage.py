import json
# Namahage : format HISTOIRE (« Un démon frappe à la porte… et mamie lui ouvre »). Moteur toon (studio/toon),
# dessin : studio/toon/src/shorts/namahage.tsx ; ce fichier = la voix off (OmniVoice, une ligne par phrase).
# FAITS RÉELS (vérifiés le 2026-12-26) :
# - Les Namahage visitent les maisons d'Oga (Akita) le soir du 31 décembre ; environ 90 quartiers en 2018 ; UNESCO 2018
#   (MLIT, musée du Namahage : mlit.go.jp/tagengo-db/en/R1-01078.html ; office du tourisme : namahage-oga.akita.jp/english).
# - Ce ne sont pas des démons mais des dieux visiteurs ; la famille leur sert à manger et du saké
#   (namahage-oga.akita.jp ; Sakigake, sakigake.jp/news/list/kid/912 ; wattention.com/namahage).
# - Nom : « namomi hagi » = arracher les cloques (rougeurs) prises en restant trop près du foyer, signe de paresse
#   (namahage-oga.akita.jp ; nippon.com/en/articles/-/16748).
# - Cri : « naku ko wa ine ga ? » (il y a des pleurnichards ici ?) (nippon.com 16748 ; Tofugu). Couteau en bois peint (Tofugu).
# - Carnet : le Namahage lit les bêtises de l'année dans son registre (MLIT, Oga Shinzan Folklore Museum, R1-01072).
# - Rôle joué par les habitants / jeunes du quartier ; la paille tombée du manteau porte bonheur (nippon.com 16748 ; + voir README).
# - Examen officiel « Namahage Dendoshi » : cours + épreuve écrite de 60 min, office du tourisme d'Oga (jpsk.jp/examinations/oganavi.html ; Sakigake).
# Mis en scène : mamie Kiyo, papi, et les bêtises de Yuki.
N, M = "narr", "mechant"
L = [
    ("Un démon frappe à la porte… et mamie lui ouvre !", None, N),
    ("Ça arrive au Japon, chaque trente et un décembre.", None, N),
    ("Moi, je passe la soirée chez mamie Kiyo.", None, N),
    ("Dehors, il neige. Dedans, on grille du poisson au feu.", None, N),
    ("Soudain, bam ! Toute la maison tremble.", None, N),
    ("Deux géants entrent. Masques à cornes, manteaux de paille.", None, N),
    ("Et dans leur main… un énorme couteau !", None, N),
    ("Vite, je plonge dans le placard.", None, N),
    ("Il y a des enfants qui pleurent, ici ?", None, M),
    ("Il me trouve en deux secondes.", None, N),
    ("Alors, il ouvre un vieux carnet.", None, N),
    ("Toutes mes bêtises de l'année sont dedans !", None, N),
    ("Yuki ! Tu joues au lit jusqu'à trois heures du matin !", None, M),
    ("Mais… comment il sait ça ?", None, N),
    ("Et papi, au lieu de le chasser, lui sert du saké !", None, N),
    ("En fait, ce ne sont pas des démons.", None, N),
    ("Ce sont des dieux : les Namahage.", "Ce sont des dieux : les Namahagué.", N),
    ("Leur nom veut dire : arracher les cloques.", None, N),
    ("Celles des paresseux, qui restent collés au feu !", None, N),
    ("Et sous le masque ? Un voisin !", None, N),
    ("Voilà pourquoi il sait tout.", None, N),
    ("Je promets d'être sage. Et ils repartent dans la nuit.", None, N),
    ("La paille qu'ils perdent, on la garde : elle porte bonheur.", None, N),
    ("Et le plus fou ? Il existe un examen officiel du Namahage !", "Et le plus fou ? Il existe un examen officiel du Namahagué !", N),
    ("Avec des cours, et soixante minutes d'épreuve !", None, N),
    ("Et toi, il lirait quoi dans ton carnet ? Dis-le en commentaire !", None, N),
    ("Abonne-toi pour la suite !", None, N),
]
story = {"name": "namahage", "engine": "toon", "music": "ninja",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": v} for t, s, v in L]}
json.dump(story, open("stories/namahage.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len(t.replace(" ?", "?").replace(" !", "!").replace(" :", ":").split()) for t, _, _ in L), "mots")
