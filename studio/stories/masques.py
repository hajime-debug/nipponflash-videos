import json
# Masques : format HISTOIRE (« Dans ce train, tout le monde porte un masque… sauf moi »). Moteur toon, dessin : toon/src/shorts/masques.tsx.
# FAITS RÉELS :
# - Le port du masque au Japon s'est répandu avec la grippe de 1918-1919 ; on le porte quand on est malade pour protéger les autres,
#   en hiver, contre le pollen (cèdre, sugi) au printemps, et parfois pour cacher un visage non maquillé
#   (Gavi « 100 years and counting of mask wearing in Japan » ; nippon.com « Mask Culture in Japan » jg00084 ; web-japan.org « Masks in Japan Are Everyday Items »).
# - Depuis le 13 mars 2023, le gouvernement laisse le port du masque au choix de chacun ; beaucoup continuent à le porter
#   (Ville d'Hiroshima « Changes to Mask Policy (Beginning 3/13/2023) » ; Japan Times 13/03/2023).
L = [
    ("Pourquoi, en plein hiver, tout un train japonais porte un masque ?", None),
    ("Ce matin, à Tokyo, je monte dans le train.", None),
    ("Je regarde autour de moi. Masque. Masque. Masque.", None),
    ("Tout le monde en porte un… sauf moi.", None),
    ("Et là, mon nez commence à me chatouiller.", None),
    ("Atchoum ! J'éternue dans ma main.", None),
    ("Silence. Le monsieur à côté recule d'un grand pas.", None),
    ("Deuxième essai : je cache mon nez dans mon écharpe.", None),
    ("Atchoum ! L'écharpe tombe. Encore raté.", None),
    ("Une dame me fixe, puis fixe mon visage tout nu.", None),
    ("À la station suivante, je file au konbini.", None),
    ("Un paquet de masques, s'il vous plaît !", None),
    ("Je l'enfile. Et d'un coup, plus personne ne me regarde.", None),
    ("En fait, au Japon, le masque, c'est de la politesse.", None),
    ("Quand on est enrhumé, on le porte pour protéger les autres.", None),
    ("Cette habitude date de la grande grippe de 1918.", "Cette habitude date de la grande grippe de dix-neuf cent dix-huit."),
    ("En hiver, il garde aussi le visage bien au chaud.", None),
    ("Au printemps, il protège du pollen des cèdres.", None),
    ("Certains le portent même pour cacher un visage sans maquillage.", None),
    ("Depuis mars 2023, l'État ne le demande plus.", "Depuis mars deux mille vingt-trois, l'État ne le demande plus."),
    ("Pourtant, beaucoup de Japonais le gardent chaque hiver.", None),
    ("Et moi ? J'en ai maintenant toujours un dans mon sac.", None),
    ("Et toi, tu porterais un masque quand tu es enrhumé ? Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
]
story = {"name": "masques", "engine": "toon", "music": "upbeat",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/masques.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len(t.split()) for t, _ in L), "mots")
