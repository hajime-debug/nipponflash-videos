# Son de « ecole » (vrai ou faux, l'école au Japon) : voix OmniVoice + musique procédurale + bruitages (toon/scripts/sons.py), calés sur les mots.
import sys, os, json, re, unicodedata
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from sons import *
N = "ecolevf"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.4
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree)
s.musique(f"{H}/../build_{N}/music.wav")
say = s.say
nm = lambda w: re.sub(r"[^a-z0-9' ]", "", unicodedata.normalize("NFD", w.lower()).encode("ascii", "ignore").decode())
CD = [i for i in range(len(W) - 3) if "trois" in nm(W[i]["w"]) and "deux" in nm(W[i + 1]["w"]) and nm(W[i + 2]["w"]) == "un"]
# intro
s.bruit(say("ménage") + 0.05, pop(1000, .5))
for k in range(3): s.bruit(say("brille") + 0.1 + k * 0.18, cloche(1568 + k * 200, .2, .18))
s.bruit(say("Qui nettoie") + 0.4, bop(500, .12, 1.6, .35))
s.bruit(say("affirmations") - 0.05, pop(900, .45)); s.bruit(say("affirmations") + 0.1, pop(1100, .45)); s.bruit(say("affirmations") + 0.25, pop(1300, .45))
s.bruit(say("trompée") + 0.2, wah(((311, .18), (262, .5)), .25))
for k, i in enumerate(CD):
    s.coupe_musique(W[i]["a"] - 0.05, W[i + 3]["a"] - 0.05)
    for j in range(3): s.bruit(W[i + j]["a"], tic(.55))
    rep = W[i + 3]["a"]
    if k == 1: s.bruit(rep - 0.02, wah(((392, .12), (262, .45)), .3)); s.bruit(rep + 0.4, choc(.5, .3))
    else: s.bruit(rep - 0.02, etincelles(.6, .22)); s.bruit(rep + 0.35, cloche(1568, .4, .25))
for m in ("Numéro un", "Numéro deux", "Numéro trois"): s.bruit(say(m) - 0.1, souffle(.3, 600, 2600, .35))
for m in ("serpillière", "chiffon"): s.bruit(say(m) - 0.05, pop(1100, .4))
s.bruit(say("Balai") - 0.05, pop(900, .4))
s.bruit(say("toilettes") + 0.35, choc(.5, .3))
s.bruit(say("avril") + 0.2, etincelles(.6, .2))
s.bruit(say("classique") + 0.1, tic(.6)); s.bruit(say("classique") + 0.15, pop(1500, .4))
s.bruit(say("quarante") + 0.35, wah(((392, .12), (330, .3)), .25))
s.bruit(say("cartable") + 0.3, tampon())
for k in range(4): s.bruit(say("quartier") + 0.2 + k * 0.28, pas(.3))
s.bruit(say("train") + 0.3, cloche(1046, .6, .2))
s.coupe_musique(say("En fait") - 0.1, say("plier") - 0.1)
s.bruit(say("pull") + 0.3, wah(((311, .18), (262, .5)), .25))
s.bruit(say("Et toi", 2) - 0.05, pop(1000, .5)); s.bruit(say("Et toi", 2) + 0.15, pop(1200, .5)); s.bruit(say("Et toi", 2) + 0.3, pop(1400, .5))
s.bruit(say("Abonne-toi") + 0.1, etincelles(.8, .22))
s.mixe(mus_db=-12)
