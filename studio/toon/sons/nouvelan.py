# Son de « nouvelan » : voix OmniVoice + musique procédurale (audio2.py) + bruitages synthétisés (toon/scripts/sons.py), calés sur les mots.
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from sons import *
N = "nouvelan"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.4
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree)
s.musique(f"{H}/../build_{N}/music.wav")
say = s.say
s.bruit(say("Au Japon, un") + 0.7, pop(900, .5)); s.bruit(say("maison") + 0.1, choc(.5, .3))
for k in range(3): s.bruit(say("Mais d'abord") + 0.4 + 0.15 * k, pop(1000 + 200 * k, .5))
# 1. sanctuaire
s.bruit(say("Prix numéro un") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("sanctuaire") + 0.3, cloche(784, .6, .25))
s.bruit(say("une pièce") + 0.55, tic(.5)); s.bruit(say("une pièce") + 0.62, cloche(2093, .3, .2))
s.coupe_musique(say("Alors, combien") - 0.05, say("cinq yens") - 0.1)
for k in range(3): s.bruit(say("Alors, combien") + 0.5 + 0.5 * k, tic(.35))
s.bruit(say("cinq yens") - 0.05, tampon()); s.bruit(say("centimes") + 0.3, cloche(1568, .4, .25))
s.bruit(say("Pourquoi si peu") + 0.1, bop(500, .12, 1.6, .35))
s.bruit(say("lien") + 0.25, etincelles(.6, .2))
# 2. osechi
s.bruit(say("Prix numéro deux") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("un vœu") + 0.2, etincelles(.6, .18))
s.bruit(say("Les crevettes") - 0.05, pop(900, .45)); s.bruit(say("Les œufs") - 0.05, pop(1200, .45))
s.coupe_musique(say("Tu dirais") - 0.05, say("En moyenne") - 0.1)
s.bruit(say("En moyenne") - 0.05, tampon()); s.bruit(say("grimpe") + 0.2, wah(((392, .15), (523, .15), (659, .3)), .22))
# 3. thon
s.bruit(say("Prix numéro trois") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Un thon rouge") + 0.1, bop(300, .15, 1.4, .35))
s.coupe_musique(say("Alors ? Mille") - 0.05, say("Pour un seul thon") + 0.6)
s.bruit(say("marteau") + 0.35, choc(.7, .35)); s.bruit(say("En fait") + 0.6, foule(1.4, .28))
s.bruit(say("510 millions") - 0.05, gong(.45)); s.bruit(say("510 millions") + 0.1, choc(.8, .4))
s.bruit(say("Près de trois") + 0.2, etincelles(.9, .25))
s.bruit(say("pub géante") + 0.3, flash())
# fin
s.bruit(say("Moi, je garde") + 0.3, pop(1000, .5)); s.bruit(say("Pour le lien") + 0.2, wah(((392, .18), (523, .4)), .25))
s.bruit(say("Et toi") - 0.05, pop(1000, .5)); s.bruit(say("Et toi") + 0.15, pop(1200, .5)); s.bruit(say("Et toi") + 0.3, pop(1400, .5))
s.bruit(say("Abonne-toi") + 0.1, etincelles(.8, .22))
s.mixe(mus_db=-12)
