# Son de « sumimasen » : voix OmniVoice + musique procédurale + bruitages synthétisés (toon/scripts/sons.py), calés sur les mots.
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from sons import *
N = "sumimasen"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.2
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree)
s.musique(f"{H}/../build_{N}/music.wav")
say = s.say
# intro
s.bruit(say("Dix minutes") - 0.08, tic(.5)); s.bruit(say("Puis vingt") - 0.08, tic(.5))
s.coupe_musique(say("Mais c'est une") - 0.05, say("Au Japon, le") - 0.1)
s.bruit(say("erreur") + 0.25, tampon())
s.bruit(say("sumimasen") + 0.05, etincelles(.5, .18))
s.bruit(say("Ou on appuie") + 0.6, pop(1300, .5)); s.bruit(say("Ou on appuie") + 0.8, pop(1000, .5))
s.bruit(say("Donc, il y a") + 0.4, pop(1000, .5)); s.bruit(say("Donc, il y a") + 0.55, pop(1200, .5)); s.bruit(say("Donc, il y a") + 0.7, pop(1400, .5))
# étape 1
s.bruit(say("Premièrement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("Pas de réponse") + 0.6, wah(((311, .2), (294, .2), (262, .6)), .3))
s.bruit(say("Tout le restaurant") + 0.1, foule(.9, .3))
# étape 2 : pin-pon à chaque appui
s.bruit(say("Deuxièmement") - 0.1, souffle(.3, 600, 2600, .35))
for p in (say("Une fois pour"), say("par bouchée"), say("chaque grain"), say("chaque grain") + 0.5, say("chaque grain") + 0.9, say("chaque grain") + 1.2):
    s.bruit(p, pop(1300, .45)); s.bruit(p + 0.15, pop(1000, .45))
s.bruit(say("Les serveurs des") + 0.2, foule(1.2, .35))
# étape 3
s.bruit(say("Troisièmement") - 0.1, souffle(.3, 600, 2600, .35))
s.bruit(say("mont Fuji") + 0.6, gong(.35))
s.bruit(say("lâchent leur") + 0.5, choc(.8, .4))
s.bruit(say("Un serveur arrive") + 0.1, scie(1.2, .2))
s.bruit(say("verre d'eau") + 0.1, etincelles(.6, .2))
s.coupe_musique(say("Les chats") - 0.05, say("Un serveur arrive") - 0.1)
# fin
s.bruit(say("Toi, tu") - 0.05, pop(1000, .5)); s.bruit(say("Toi, tu") + 0.15, pop(1200, .5)); s.bruit(say("Toi, tu") + 0.3, pop(1400, .5))
s.bruit(say("Abonne-toi") + 0.1, etincelles(.8, .22))
s.mixe(mus_db=-12)
