# Son de « troiserreurs » : voix OmniVoice + musique procédurale (audio2.py) + bruitages synthétisés (toon/scripts/sons.py), calés sur les mots.
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from sons import *
N = "troiserreurs"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.4
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree)
s.musique(f"{H}/../build_{N}/music.wav")
say = s.say
# 1. train
for k in range(4): s.bruit(say("sonne") - 0.1 + k * 0.32, cloche(1568 if k % 2 else 1318, .25, .3))
s.bruit(say("décroche") - 0.05, tic(.5))
s.bruit(say("Tout le wagon") + 0.15, foule(.6, .3))
s.coupe_musique(say("Personne") - 0.05, say("Au Japon, le") - 0.1)
s.bruit(say("silencieux") - 0.1, pop(900, .5))
s.bruit(say("rappelle") - 0.05, pop(1200, .4))
# 2. carte
s.bruit(say("Numéro deux") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("hop") + 0.02, pousse(.7))
s.coupe_musique(say("pâle") - 0.1, say("Là-bas") - 0.1)
s.bruit(say("pâle") + 0.35, wah(((311, .2), (294, .2), (262, .6)), .3))
s.bruit(say("deux mains") - 0.05, etincelles(.5, .18))
s.bruit(say("étui") + 0.1, tampon())
# 3. ramen
s.bruit(say("Numéro trois") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("nez") + 0.1, bop(500, .12, 1.6, .35))
s.bruit(say("Très fort") + 0.3, choc(.8, .4)); s.bruit(say("Très fort") + 0.3, scie(.45, .35))
s.coupe_musique(say("Tout le comptoir") - 0.05, say("En fait") - 0.1)
s.bruit(say("comptoir") + 0.4, gong(.35))
s.bruit(say("l'écart") + 0.15, pas(.3)); s.bruit(say("l'écart") + 0.45, pas(.3))
# fin
s.bruit(say("Bilan") - 0.05, tampon())
s.bruit(say("Et toi") - 0.05, pop(1000, .5)); s.bruit(say("Et toi") + 0.15, pop(1200, .5)); s.bruit(say("Et toi") + 0.3, pop(1400, .5))
s.bruit(say("Abonne-toi") + 0.1, etincelles(.8, .22))
s.mixe(mus_db=-12)
