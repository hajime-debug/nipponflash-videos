# Son de « nengajo » : voix OmniVoice + musique procédurale + bruitages synthétisés (toon/scripts/sons.py), calés sur les mots.
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from sons import *
N = "nengajo"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.2
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree)
s.musique(f"{H}/../build_{N}/music.wav")
say = s.say
# intro
s.bruit(say("Un petit") + 0.2, pop(1300, .4))
s.coupe_musique(say("Mais c'est une") - 0.05, say("Au Japon, on") - 0.1)
s.bruit(say("erreur") + 0.25, tampon())
s.bruit(say("Ton message") + 0.1, souffle(1.0, 400, 2200, .3))
s.bruit(say("Au Japon, on") + 0.2, etincelles(.5, .18))
s.bruit(say("On les poste") + 0.5, tampon())
s.bruit(say("Même jour") + 0.4, tic(.5)); s.bruit(say("Même jour") + 0.9, tic(.5))
s.bruit(say("Donc, il y a") + 0.4, pop(1000, .5)); s.bruit(say("Donc, il y a") + 0.55, pop(1200, .5)); s.bruit(say("Donc, il y a") + 0.7, pop(1400, .5))
# étape 1
s.bruit(say("Premièrement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Ta famille") + 0.05, pop(900, .4)); s.bruit(say("Tes amis") + 0.05, pop(1050, .4)); s.bruit(say("Ton professeur") + 0.05, pop(1200, .4))
# étape 2
s.bruit(say("Deuxièmement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Le vendeur") + 0.05, pop(900, .4)); s.bruit(say("Le chauffeur") + 0.05, pop(1000, .4))
s.bruit(say("Le chat") + 0.05, pop(1100, .4)); s.bruit(say("Le pigeon") + 0.05, pop(1200, .4))
s.bruit(say("Ta table") + 0.4, choc(.4, .25))
# étape 3
s.bruit(say("Troisièmement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("120") + 0.1, gong(.3))
s.bruit(say("Le facteur") + 0.2, tic(.5)); s.bruit(say("Le facteur") + 0.45, tic(.5))
s.bruit(say("Puis en") + 0.1, souffle(1.4, 200, 900, .35))
s.bruit(say("Le 1er janvier, les") + 0.3, etincelles(1.2, .22))
s.coupe_musique(say("Ta boîte") - 0.05, say("Toi, tu") - 0.1)
s.bruit(say("explose") + 0.35, choc(.6, .35))
# fin
s.bruit(say("Toi, tu") - 0.05, pop(1000, .5)); s.bruit(say("Toi, tu") + 0.15, pop(1200, .5)); s.bruit(say("Toi, tu") + 0.3, pop(1400, .5))
s.bruit(say("Abonne-toi") + 0.1, etincelles(.8, .22))
s.mixe(mus_db=-12)
