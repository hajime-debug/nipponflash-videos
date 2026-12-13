# Son de « combien » : voix OmniVoice + musique procédurale (audio2.py) + bruitages synthétisés (toon/scripts/sons.py), calés sur les mots.
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from sons import *
N = "combien"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.4
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree)
s.musique(f"{H}/../build_{N}/music.wav")
say = s.say
s.bruit(say("Au Japon, deux") + 1.0, pop(900, .5)); s.bruit(say("voiture") + 0.1, choc(.5, .3))
for k in range(3): s.bruit(say("Avant de") + 0.4 + 0.15 * k, pop(1000 + 200 * k, .5))
# 1. gachapon
s.bruit(say("Prix numéro un") - 0.1, souffle(.3, 600, 2600, .35))
for k in range(3): s.bruit(say("On tourne") + 0.1 + k * 0.18, tic(.5))
s.bruit(say("jouet surprise"), bop(500, .12, 1.6, .4)); s.bruit(say("jouet surprise") + 0.15, etincelles(.5, .18))
s.coupe_musique(say("Alors, combien") - 0.05, say("Entre 300") - 0.1)
for k in range(3): s.bruit(say("Alors, combien") + 0.5 + 0.5 * k, tic(.35))
s.bruit(say("Entre 300") - 0.05, tampon()); s.bruit(say("Soit deux"), cloche(1568, .4, .25))
# 2. hôtel capsule
s.bruit(say("Prix numéro deux") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Ton lit") + 0.1, bop(300, .15, 1.4, .35))
s.bruit(say("lampe") - 0.05, pop(900, .45)); s.bruit(say("une prise") - 0.05, pop(1100, .45)); s.bruit(say("rideau") - 0.05, pop(1300, .45))
s.coupe_musique(say("Tu dirais") - 0.05, say("Souvent entre") - 0.1)
s.bruit(say("Souvent entre") - 0.05, tampon()); s.bruit(say("Pas mal"), cloche(1568, .4, .25))
# 3. melons
s.bruit(say("Prix numéro trois") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Bien ronds") + 0.1, bop(600, .12, 1.8, .35))
s.coupe_musique(say("Alors ? Dix") - 0.05, say("Pour la paire") + 0.6)
s.bruit(say("enchères") + 0.1, foule(1.2, .3))
s.bruit(say("5 800 000") - 0.05, gong(.45)); s.bruit(say("5 800 000") + 0.1, choc(.8, .4))
s.bruit(say("Plus de trente") + 0.2, etincelles(.9, .25))
s.bruit(say("publicité") + 0.2, flash())
# fin
s.bruit(say("j'achète") + 0.3, pop(1000, .5)); s.bruit(say("Et des melons"), wah(((392, .18), (523, .4)), .25))
s.bruit(say("Et toi") - 0.05, pop(1000, .5)); s.bruit(say("Et toi") + 0.15, pop(1200, .5)); s.bruit(say("Et toi") + 0.3, pop(1400, .5))
s.bruit(say("Abonne-toi") + 0.1, etincelles(.8, .22))
s.mixe(mus_db=-12)
