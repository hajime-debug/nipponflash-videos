# Son de « superstitions » : voix OmniVoice + musique procédurale + bruitages synthétisés (toon/scripts/sons.py), calés sur les mots.
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from sons import *
N = "superstitions"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.4
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree)
s.musique(f"{H}/../build_{N}/music.wav")
say = s.say
s.bruit(say("malheur") + 0.35, gong(.3))
# 1. nom en rouge
s.bruit(say("Numéro un") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Rouge") - 0.05, pop(1100, .45))
s.bruit(say("cœur") + 0.1, etincelles(.5, .18))
s.coupe_musique(say("blanche") - 0.1, say("Au Japon, on écrit") - 0.1)
s.bruit(say("blanche") + 0.35, wah(((311, .2), (294, .2), (262, .6)), .3))
s.bruit(say("tombes") + 0.3, gong(.35))
# 2. quatre gâteaux
s.bruit(say("Numéro deux") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("boîte") - 0.05, pop(900, .45))
s.bruit(say("recule") + 0.25, pas(.3)); s.bruit(say("recule") + 0.5, pas(.3))
s.coupe_musique(say("Aiko recule") - 0.05, say("En japonais") - 0.1)
s.bruit(say("mort", 2) + 0.35, choc(.6, .35))
s.bruit(say("hôpitaux") + 0.1, tampon())
# 3. tête au nord
s.bruit(say("Numéro trois") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("nord") + 0.2, bop(500, .12, 1.6, .35))
s.bruit(say("entre") + 0.1, pas(.3))
s.coupe_musique(say("pousse un cri") - 0.05, say("En fait") - 0.1)
s.bruit(say("pousse") + 0.55, choc(.8, .4))
s.bruit(say("Bouddha") + 0.3, cloche(660, .6, .25))
# fin
s.bruit(say("Bilan") - 0.05, tampon())
s.bruit(say("porte-bonheur") + 0.2, etincelles(.6, .2))
s.bruit(say("Et toi") - 0.05, pop(1000, .5)); s.bruit(say("Et toi") + 0.15, pop(1200, .5)); s.bruit(say("Et toi") + 0.3, pop(1400, .5))
s.bruit(say("Abonne-toi") + 0.1, etincelles(.8, .22))
s.mixe(mus_db=-12)
