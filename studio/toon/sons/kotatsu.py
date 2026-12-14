# Son de « kotatsu » : voix OmniVoice + musique procédurale (audio2.py) + bruitages synthétisés (toon/scripts/sons.py), calés sur les mots.
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from sons import *
N = "kotatsu"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.4
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree)
s.musique(f"{H}/../build_{N}/music.wav")
say = s.say
# acte 1 : le froid
s.bruit(say("sauf") + 0.25, wah(((311, .2), (294, .2), (262, .6)), .3))
s.bruit(say("degrés") + 0.3, souffle(.6, 300, 1800, .3))
s.bruit(say("Il n'y") - 0.1, tampon())
s.bruit(say("parfois") + 0.4, souffle(.5, 400, 2200, .3))
s.bruit(say("Essai numéro un") - 0.1, souffle(.3, 600, 2600, .35))
for k in range(3): s.bruit(say("pulls") - 0.15 + k * 0.12, pop(900 + k * 200, .45))
s.coupe_musique(say("bonhomme") - 0.05, say("Essai numéro deux") - 0.1)
s.bruit(say("froid") + 0.25, scie(.4, .25))
s.bruit(say("Essai numéro deux") - 0.1, souffle(.3, 600, 2600, .35))
for k in range(4): s.bruit(say("sautillant") + 0.1 + k * 0.35, bop(500, .1, 1.6, .3))
s.bruit(say("viens") + 0.35, cloche(1318, .5, .3))
# bascule : le kotatsu
s.coupe_musique(say("En fait") - 0.1, say("Dessous") - 0.1)
s.bruit(say("kotatsu") + 0.35, gong(.35))
s.bruit(say("charbon") - 0.05, etincelles(.6, .2))
s.bruit(say("paradis") + 0.35, etincelles(.8, .22))
s.bruit(say("Une heure") - 0.05, tic(.5)); s.bruit(say("Une heure") + 0.25, tic(.5))
s.bruit(say("On mange") - 0.05, pop(1000, .5)); s.bruit(say("joue") - 0.05, pop(1200, .5)); s.bruit(say("télé") - 0.05, pop(1400, .5))
s.bruit(say("rhume") + 0.35, bop(500, .12, 1.6, .35))
s.coupe_musique(say("m'endors") - 0.05, say("Une chanson") - 0.1)
s.bruit(say("Yuki") + 0.3, cloche(1568, .6, .3))
s.bruit(say("c'était") + 0.6, pop(1500, .5))
# fin
s.bruit(say("Et toi") - 0.05, pop(1000, .5)); s.bruit(say("Et toi") + 0.15, pop(1200, .5))
s.bruit(say("Abonne-toi") + 0.1, etincelles(.8, .22))
s.mixe(mus_db=-12)
