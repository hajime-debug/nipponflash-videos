# Son de « gateaunoel » : voix OmniVoice + musique procédurale + bruitages synthétisés (toon/scripts/sons.py), calés sur les mots.
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from sons import *
N = "gateaunoel"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.2
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree)
s.musique(f"{H}/../build_{N}/music.wav")
say = s.say
# intro
s.bruit(say("la plupart") + 1.0, pop(1500, .35))
s.coupe_musique(say("Mais c'est une") - 0.05, say("Au Japon, le") - 0.1)
s.bruit(say("erreur") + 0.25, tampon())
s.bruit(say("Au Japon, le") + 0.5, etincelles(.8, .2))
s.bruit(say("Une genoise") + 0.05, pop(900, .4)); s.bruit(say("Une genoise") + 0.65, pop(1050, .4)); s.bruit(say("Une genoise") + 1.25, pop(1200, .4))
s.bruit(say("Blanc et rouge") + 0.4, pop(1400, .4))
s.bruit(say("On le mange") + 0.3, tic(.5))
s.bruit(say("en amoureux") + 0.1, etincelles(.6, .2))
s.bruit(say("Le 24 au") + 0.4, choc(.4, .25))
s.bruit(say("Donc, il y a") + 0.4, pop(1000, .5)); s.bruit(say("Donc, il y a") + 0.55, pop(1200, .5)); s.bruit(say("Donc, il y a") + 0.7, pop(1400, .5))
# étape 1
s.bruit(say("Premierement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("En octobre") + 0.05, pop(900, .4))
s.bruit(say("En juillet") - 0.3, tampon())
s.bruit(say("La patissiere") + 0.6, etincelles(.6, .2))
s.bruit(say("Tu dors") + 0.3, souffle(1.0, 200, 700, .2))
# étape 2
s.bruit(say("Deuxiemement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Une fraise") + 0.05, pop(900, .4)); s.bruit(say("Dix fraises") + 0.05, pop(1100, .4)); s.bruit(say("Mille fraises") + 0.05, pop(1400, .4))
s.bruit(say("Ton gateau est") + 0.2, choc(.4, .25))
s.bruit(say("Tes voisins") + 0.4, pop(1200, .4))
# étape 3
s.bruit(say("Troisiemement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("La creme recouvre") + 0.2, souffle(1.4, 300, 1500, .25))
s.bruit(say("Le mont Fuji") + 0.3, etincelles(1.2, .22))
s.bruit(say("Le 24 decembre") + 0.3, gong(.35))
s.coupe_musique(say("Trois secondes") - 0.05, say("Toi, tu") - 0.1)
s.bruit(say("Trois secondes") + 0.2, tic(.5)); s.bruit(say("Trois secondes") + 0.5, tic(.5))
s.bruit(say("miette") - 0.1, choc(.4, .25))
# fin
s.bruit(say("Toi, tu") - 0.05, pop(1000, .5)); s.bruit(say("Toi, tu") + 0.15, pop(1200, .5)); s.bruit(say("Toi, tu") + 0.3, pop(1400, .5))
s.bruit(say("Abonne-toi") + 0.1, etincelles(.8, .22))
s.mixe(mus_db=-12)
