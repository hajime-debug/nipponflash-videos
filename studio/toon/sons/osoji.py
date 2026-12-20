# Son de « osoji » : voix OmniVoice + musique procédurale + bruitages synthétisés (toon/scripts/sons.py), calés sur les mots.
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from sons import *
N = "osoji"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.2
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree)
s.musique(f"{H}/../build_{N}/music.wav")
say = s.say
# intro
s.bruit(say("Les fenetres") + 0.6, pop(1500, .35))
s.coupe_musique(say("Mais c'est une") - 0.05, say("Ici, le grand") - 0.1)
s.bruit(say("erreur") + 0.25, tampon())
s.bruit(say("Ici, le grand") + 0.8, tampon())
s.bruit(say("Maisons") + 0.05, pop(900, .4)); s.bruit(say("bureaux") + 0.05, pop(1050, .4)); s.bruit(say("ecoles") + 0.05, pop(1200, .4))
s.bruit(say("On accueille") + 0.3, etincelles(1.0, .2))
s.bruit(say("Donc, il y a") + 0.4, pop(1000, .5)); s.bruit(say("Donc, il y a") + 0.55, pop(1200, .5)); s.bruit(say("Donc, il y a") + 0.7, pop(1400, .5))
# étape 1
s.bruit(say("Premierement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Les vitres") + 0.05, pop(900, .4)); s.bruit(say("Le frigo") + 0.05, pop(1050, .4)); s.bruit(say("Derriere le") + 0.05, pop(1200, .4))
s.bruit(say("Tu retrouves") + 0.4, choc(.3, .2))
s.bruit(say("Ta maison brille") + 0.3, etincelles(.8, .2))
# étape 2
s.bruit(say("Deuxiemement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Leur salon") + 0.05, pop(900, .4)); s.bruit(say("Leur balcon") + 0.05, pop(1050, .4)); s.bruit(say("Leur chat") + 0.05, pop(1200, .4))
s.bruit(say("accord") - 0.2, choc(.4, .25))
s.bruit(say("Il ressort") + 0.2, etincelles(.7, .2))
# étape 3
s.bruit(say("Troisiemement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Les trains") + 0.1, souffle(1.2, 200, 900, .3))
s.bruit(say("Les temples") + 0.1, gong(.3))
s.bruit(say("Tu astiques") + 0.3, etincelles(1.2, .22))
s.bruit(say("Il te faut") + 0.2, tic(.5)); s.bruit(say("Il te faut") + 0.45, tic(.5))
s.coupe_musique(say("Tout brille") - 0.05, say("Toi, tu") - 0.1)
s.bruit(say("Le 31") + 0.3, gong(.35))
s.bruit(say("Tout brille") + 0.3, etincelles(1.4, .25))
# fin
s.bruit(say("Toi, tu") - 0.05, pop(1000, .5)); s.bruit(say("Toi, tu") + 0.15, pop(1200, .5)); s.bruit(say("Toi, tu") + 0.3, pop(1400, .5))
s.bruit(say("Abonne-toi") + 0.1, etincelles(.8, .22))
s.mixe(mus_db=-12)
