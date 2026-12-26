# Son de « excuses » (liste, 3 excuses au Japon) : voix OmniVoice + musique upbeat + ambiance de chaque lieu, bruitages calés sur les mots.
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from ambiances import *
N = "excuses"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.3
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree); s.musique(f"{H}/../build_{N}/music.wav"); say = s.say
e = {k: say(*(v if isinstance(v, tuple) else (v,))) for k, v in dict(comp="la compagnie", exc="s'excuse", arr="C'est arrivé", auc="Aucun voyageur", auc2="Aucun !", quai="Moi, j'étais", n2="Deuxième", faim="faim", file="Il file", bent="son bento", m3="trois minutes", tm=("Trois minutes", 2), dix="Moi, j'en", v26="Il l'a fait", vs="vingt-six", chef="Alors, ses", quat="Quatre", incl="s'inclinent", lui="Et lui", demi="demi-journée", n3="Troisième", soix="Soixante", mat="Un matin", horr="horreur", aug="le prix passe", huit="Huit", cent="Une centaine", ils="Et ils", incl2=("s'inclinent", 2), alat="à la télé", pleu="Moi, je pleure", fait="En fait", coup="coupable", veut="Ça veut", gene="gêné", fou="Et le plus", vend="vendue", pc="Dix pour", prom="Et la marque", chaq="À chaque", elle="elle s'inclinera", bas="encore plus", toi="Et toi", com="en commentaire", abo="Abonne-toi").items()}
A = lambda a, b, f, *g: s.bruit(e[a], f(e[b] - e[a], *g))
# ambiances
s.bruit(0, murmure(e["n2"], .09)); s.bruit(e["arr"], oiseaux(e["n2"] - e["arr"], .07)); A("n2", "bent", ronron, 100, .03); A("bent", "tm", murmure, .1); A("tm", "chef", ronron, 100, .03); A("chef", "lui", murmure, .14)
A("n3", "cent", ronron, 60, .09); A("cent", "alat", oiseaux, .1); A("alat", "fait", ronron, 120, .03); A("fait", "fou", oiseaux, .06); A("fou", "prom", murmure, .16); s.bruit(e["prom"], oiseaux(duree - e["prom"], .09))
# bruitages
s.bruit(.05, melodie_gare(.16)); s.bruit(.3, train(1.7, .55)); s.bruit(.35, choc(.7, .3))
for k in range(5): s.bruit(.05 + k * .26, pas(.45))
s.bruit(e["exc"] - .06, tissu(.6)); s.bruit(e["exc"] + .3, tampon()); s.bruit(e["arr"] + .1, train(1.6, .32)); s.bruit(e["auc2"], pop(900, .6)); s.bruit(e["quai"] + .3, train(1.5, .3)); s.bruit(e["quai"] + .5, sifflet(((1568, .16), (1760, .16), (1568, .22)), .1))
s.bruit(e["n2"] - .05, souffle(.3, 600, 2600, .35)); s.bruit(e["faim"] - .06, gargouille(.8))
for k in range(6): s.bruit(e["file"] + .1 + k * .17, pas(.32))
s.bruit(e["bent"] + .25, pop(700, .5)); s.bruit(e["m3"], wah(((392, .12), (311, .3)), .22)); s.bruit(e["dix"] + .2, pop(1100, .5)); s.bruit(e["dix"] + .5, croc(.4))
for k in range(12): s.bruit(e["v26"] + .12 + k * max(.05, (e["vs"] + .4 - e["v26"]) / 12), bop(420 + 45 * k, .06, 1.4, .34))
s.bruit(e["vs"] + .55, tampon())
for k in range(7): s.bruit(e["chef"] + .1 + k * .31, appareil(.4))
s.bruit(e["quat"], roulis(.22, .4)); s.bruit(e["incl"], tissu(.8)); s.bruit(e["incl"] + .45, gong(.4))
for k in range(6): s.bruit(e["incl"] + .5 + k * .16, appareil(.4))
s.bruit(e["demi"] + .1, coulisse(.1, .2)); s.bruit(e["demi"] + .28, claque()); s.bruit(e["demi"] + .6, wah(((311, .18), (262, .45)), .24))
s.bruit(e["n3"] - .05, souffle(.3, 600, 2600, .35)); s.bruit(e["n3"] + .7, etincelles(.7, .22))
for k in range(3): s.bruit(e["soix"] + k * .56, pop(800 + 200 * k, .5))
s.bruit(e["horr"], choc(.8, .4)); s.bruit(e["aug"] + .3, caisse(.4)); s.bruit(e["aug"] + .32, choc(.9, .4)); s.bruit(e["huit"] + .1, cloche(2637, .4, .22))
for k in range(8): s.bruit(e["cent"] + .05 + k * .15, pas(.4))
s.bruit(e["incl2"] - .08, tissu(1.0)); s.bruit(e["incl2"] + .4, gong(.5)); s.bruit(e["alat"] + .45, tic(.5))
s.bruit(e["pleu"] + .7, sanglot(.28)); s.bruit(e["pleu"] + 1.3, sanglot(.24)); s.bruit(e["pleu"] + .9, goutte(.4))
s.coupe_musique(e["fait"] - .12, e["veut"] - .05); s.bruit(e["fait"] + .5, choc(.8, .35)); s.bruit(e["fait"] + .62, goutte(.5)); s.bruit(e["coup"] - .33, tampon()); s.bruit(e["coup"] - .1, souffle(.3, 900, 3800, .4)); s.bruit(e["veut"] + .2, tissu(.6)); s.bruit(e["gene"], cloche(1046, .8, .22)); s.bruit(e["gene"] + .2, etincelles(.6, .15))
s.bruit(e["vend"], foule(1.1, .5)); s.bruit(e["vend"], caisse(.35))
for k in range(6): s.bruit(e["pc"] + .08 + k * .11, bop(420 + 80 * k, .07, 1.3, .36))
s.bruit(e["pc"] + .8, caisse(.45)); s.bruit(e["prom"] + .5, pop(700, .4))
for k, (a, d) in enumerate((("chaq", .15), ("elle", 0), ("bas", .1))): s.bruit(e[a] + d, tissu(.6 + .2 * k)); s.bruit(e[a] + d + .05, caisse(.25 + .08 * k))
s.bruit(e["bas"] + .52, claque()); s.bruit(e["bas"] + .55, choc(1.0, .5)); s.bruit(e["toi"], pop(1000, .5)); s.bruit(e["com"], pop(1300, .45)); s.bruit(e["abo"] + .05, etincelles(.9, .22)); s.bruit(e["abo"] + .4, tissu(.5))
s.mixe(mus_db=-13)
