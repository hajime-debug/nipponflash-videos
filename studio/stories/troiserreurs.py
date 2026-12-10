import json
# Troiserreurs : format JAMAIS (« Ne fais JAMAIS ça au Japon », 3 erreurs de Yuki). Moteur toon (studio/toon, skill shorts-animes),
# dessin : studio/toon/src/shorts/troiserreurs.tsx ; ce fichier = la voix off (OmniVoice, une ligne par phrase).
# FAITS RÉELS :
# - Train : on met son téléphone en mode silencieux et on ne téléphone pas dans le train ; seulement sur les plateformes
#   entre les voitures des trains longue distance (japan-guide.com « Train Manners » e2230 ; JR West « Train and Station Manners »).
# - Carte de visite (meishi) : on la tend tournée vers l'autre, on prend celle de l'autre et on la tient à deux mains, on prend
#   le temps de la lire, on la range dans son étui ; jamais dans la poche du pantalon devant la personne, et on n'écrit pas dessus
#   (japan-guide.com « Business Cards » e2227 ; Coto Academy « Meishi Koukan »).
# - Se moucher : se moucher en public est vu comme impoli ; on renifle et on va se moucher dans un endroit à l'écart
#   (Rough Guides « Customs and etiquette in Japan » ; Japan Today « Nose blowing and face masks… »).
L = [
    ("Trois gestes normaux chez toi… qui choquent tout le monde au Japon.", None),
    ("Moi, je les ai faits tous les trois. Le même jour.", None),
    ("Numéro un. Dans le train, mon téléphone sonne.", None),
    ("Je décroche. Et je raconte ma journée, bien fort.", None),
    ("Tout le wagon se tourne vers moi. Personne ne dit rien.", None),
    ("Au Japon, le téléphone reste en mode silencieux.", None),
    ("Et on ne parle pas au téléphone dans le train. On rappelle en descendant.", None),
    ("Numéro deux. Un monsieur me tend sa carte de visite.", None),
    ("Moi, je l'attrape d'une main… et hop, dans ma poche arrière !", None),
    ("Il devient tout pâle.", None),
    ("Là-bas, la carte, c'est un peu la personne.", None),
    ("On la tient à deux mains. On la lit. Puis on la range dans un étui.", None),
    ("Numéro trois. Au restaurant de ramen, j'ai le nez qui coule.", None),
    ("Je sors un mouchoir… et je me mouche. Très fort.", None),
    ("Tout le comptoir arrête de manger.", None),
    ("En fait, se moucher en public, c'est très mal vu au Japon.", None),
    ("On renifle discrètement, et on va se moucher à l'écart.", None),
    ("Bilan : trois gestes, trois regards gênés.", None),
    ("Et toi, lequel tu aurais fait ? Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
]
story = {"name": "troiserreurs", "engine": "toon", "music": "upbeat",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/troiserreurs.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len(t.split()) for t, _ in L), "mots")
