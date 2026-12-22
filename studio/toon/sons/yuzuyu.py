# Son de « yuzuyu » : voix OmniVoice + musique procédurale + bruitages synthétisés (toon/scripts/sons.py), calés sur les mots.
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from sons import *
N = "yuzuyu"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.2
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree)
s.musique(f"{H}/../build_{N}/music.wav")
say = s.say
# intro
s.bruit(say("la plupart") + 0.6, pop(1500, .35)); s.bruit(say("la plupart") + 0.8, pop(1700, .3))
s.coupe_musique(say("Mais c'est une") - 0.05, say("c'est toji") - 0.6)
s.bruit(say("erreur") + 0.25, tampon())
s.bruit(say("c'est toji") - 0.4, pop(900, .4)); s.bruit(say("c'est toji") + 0.3, etincelles(.8, .2))
s.bruit(say("La nuit la") + 0.2, souffle(1.0, 200, 700, .2))
for k in range(4): s.bruit(say("Ce soir-la") + 0.4 + k * 0.08, pop(700 + 120 * k, .35))
s.bruit(say("petit agrume") - 0.2, pop(1200, .4))
s.bruit(say("Ce bain s'appelle") + 0.5, etincelles(.8, .22))
s.bruit(say("Il parait") + 0.9, tampon())
s.bruit(say("Meme les capybaras") + 0.2, pop(800, .45))
s.bruit(say("Donc, il y a") + 0.4, pop(1000, .5)); s.bruit(say("Donc, il y a") + 0.55, pop(1200, .5)); s.bruit(say("Donc, il y a") + 0.7, pop(1400, .5))
# étape 1
s.bruit(say("Premierement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Premierement") + 0.9, pop(900, .4)); s.bruit(say("Puis dix") + 0.05, pop(1100, .4)); s.bruit(say("Puis cent") + 0.05, pop(1400, .4))
s.bruit(say("Ta baignoire") + 0.3, etincelles(1.0, .25))
s.bruit(say("Ton chat") + 0.2, pop(1600, .4))
# étape 2
s.bruit(say("Deuxiemement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Deuxiemement") + 0.9, pop(1000, .4))
s.bruit(say("Et les capybaras") + 0.1, pop(800, .45)); s.bruit(say("Et les capybaras") + 0.35, pop(850, .45))
s.coupe_musique(say("Tout le monde dans") - 0.05, say("L'eau deborde") - 0.1)
s.bruit(say("L'eau deborde") + 0.1, souffle(1.4, 200, 1200, .35))
# étape 3
s.bruit(say("Troisiemement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Tokyo devient") + 0.3, souffle(1.2, 300, 1500, .25))
s.bruit(say("Le mont Fuji") + 0.3, etincelles(1.2, .22))
s.bruit(say("Les trains") + 0.3, choc(.4, .25))
s.bruit(say("Cent vingt") + 0.3, gong(.35))
# fin
s.bruit(say("Toi, tu") - 0.05, pop(1000, .5)); s.bruit(say("Toi, tu") + 0.15, pop(1200, .5)); s.bruit(say("Toi, tu") + 0.3, pop(1400, .5))
s.bruit(say("Abonne-toi") + 0.1, etincelles(.8, .22))
s.mixe(mus_db=-12)
