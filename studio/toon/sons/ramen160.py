# Son de « ramen160 » (prix, faux plats en cire) : voix OmniVoice + musique upbeat + ambiance de chaque lieu, bruitages calés sur les mots.
import sys, os, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "scripts"))
from ambiances import *
from ambiances import _bande
N = "ramen160"; H = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(f"{H}/src/shorts/{N}-words.json")); duree = W[-1]["b"] + 1.3
s = Short(N, f"{H}/src/shorts/{N}-words.json", duree); s.musique(f"{H}/../build_{N}/music.wav"); say = s.say
e = {k: say(*(v if isinstance(v, tuple) else (v,))) for k, v in dict(crac="crac", plas="Il est en", fort="fortune", avis="À ton avis", vingt="Vingt", soix="soixante", cs="cent soixante", jap="Au Japon", nou="Des nouilles", bie="Une bière", coule="coule", pat="Le patron", trac="traces", cas="Tu l'as", rep="Tu le", guj="Me voilà", ici="Ici", cire="la cire", tire="Il tire", plie="il plie", roule="il roule", voila="et voilà", coup="Il la coupe", int="même l'intérieur", tour="À mon tour", chau="Ma laitue", chs="chaussette", moul="Pour le ramen", pein="Puis on", gras="même le gras", prix="Alors, son", cent=("Cent soixante", 2), bols="Pour ce prix", v25="vingt-cinq", fait="fait tout", leg="Selon la", tomb="tombe", fleur="fleur", an="Alors en", copie="copie", elle="Et on", diff="différence", auj="Aujourd'hui", un="numéro", sept="Et sept", nach="n'achètent", loue="Ils les", mois="en location", app="comme un appartement", soir="Ce soir", vrai="un vrai", enf="Enfin", toi="Et toi", com="commentaire", abo="Abonne-toi").items()}
e["fait"] -= .25
A = lambda a, b, f, *g: s.bruit(e[a], f(e[b] - e[a], *g))
def verse(d=.8, g=.4):
    y = np.zeros(int((d + .15) * SR))
    for i in range(int(d * 26)): z = bop(520 + 700 * i / (d * 26) + 160 * rng.random(), .06, 1.8, g * .5); p = int(i / 26 * SR); y[p:p + len(z)] += z
    return y
# ambiances
s.bruit(0, murmure(e["pat"], .1)); A("pat", "guj", murmure, .07); A("guj", "ici", oiseaux, .12); A("ici", "prix", ronron, 90, .03); A("bols", "fait", murmure, .14); s.bruit(e["fait"], feu(e["auj"] - e["fait"], .24)); A("auj", "sept", murmure, .14); A("sept", "soir", oiseaux, .08); A("soir", "toi", murmure, .09); s.bruit(e["toi"], murmure(duree - e["toi"], .1))
# bruitages
s.bruit(.02, souffle(.3, 500, 2400, .35)); s.bruit(e["crac"] - .01, croc(1.0)); s.bruit(e["crac"], claque() * .8); s.bruit(e["crac"] + .32, bop(1500, .2, 1.8, .3))
for k in range(4): s.bruit(e["plas"] + .1 + k * .24, tic(.45))
s.bruit(e["fort"] - .05, caisse(.35))
for i, k in enumerate(("vingt", "soix", "cs")): s.bruit(e[k] - .05, pop(700 + 250 * i, .6))
s.bruit(e["jap"] - .05, souffle(.35, 500, 2600, .3)); s.bruit(e["jap"] + .5, etincelles(.8, .14)); s.bruit(e["nou"], coulisse(.12, .12) * .6); s.bruit(e["nou"] + .3, bop(420, .3, 1.6, .28)); s.bruit(e["bie"] + .1, verse(.7, .34)); s.bruit(e["coule"] + .15, wah(((392, .12), (311, .3)), .2))
for k in range(4): s.bruit(e["pat"] + .1 + k * .3, pas(.32))
s.bruit(e["trac"], choc(.7, .3)); s.bruit(e["trac"] + .4, sifflet(((1568, .12), (1760, .2)), .08)); s.bruit(e["cas"] - .08, gong(.35)); s.bruit(e["rep"], choc(1.0, .4)); s.bruit(e["rep"] + .25, souffle(.4, 2500, 7000, .35))
for k in range(9): s.bruit(e["guj"] + .05 + k * .36, pas(.35))
s.bruit(e["guj"] + .1, cloche(1046, 1.2, .2)); s.bruit(e["ici"] + .4, verse(1.5, .38)); s.bruit(e["cire"] + .5, goutte(.45))
s.bruit(e["tire"], grince(.35, .16)); s.bruit(e["plie"], tissu(.7)); s.bruit(e["roule"], roulis(.4, .35)); s.bruit(e["voila"], pop(1200, .6)); s.bruit(e["voila"] + .05, etincelles(1.0, .26)); s.bruit(e["coup"] + .48, claque()); s.bruit(e["coup"] + .62, croc(.4)); s.bruit(e["int"], cloche(1568, .8, .2))
for k in range(4): s.bruit(e["tour"] + .05 + k * .26, souffle(.22, 700, 3000, .5)); s.bruit(e["tour"] + .12 + k * .26, goutte(.5))
s.bruit(e["chs"] - .04, wah(((311, .18), (277, .18), (233, .45)), .24)); s.bruit(e["chs"] + .5, goutte(.45))
for i in range(3): s.bruit(e["moul"] + .62 + i * .28, choc(.45, .2)); s.bruit(e["moul"] + 1.12 + i * .28, pop(620 + 160 * i, .55))
for k in range(5): s.bruit(e["pein"] + .05 + k * .36, balai(.2, 1800, 6500, .5))
s.bruit(e["gras"] + .75, etincelles(.6, .2)); s.bruit(e["prix"], roulis(max(.4, e["cent"] - e["prix"] - .1), .3)); s.coupe_musique(e["prix"] + .1, e["cent"] - .03); s.bruit(e["cent"], choc(1.0, .5)); s.bruit(e["cent"] + .02, caisse(.55)); s.bruit(e["cent"] + .3, foule(1.0, .4)); s.bruit(e["cent"] + .3, etincelles(.9, .2))
for k in range(12): s.bruit(e["bols"] + .1 + k * max(.05, (e["v25"] + .4 - e["bols"]) / 12), cloche(900 + 45 * k, .12, .22))
s.bruit(e["v25"] + .5, tampon())
s.coupe_musique(e["fait"] - .1, e["leg"] - .05); s.bruit(e["fait"] - .05, souffle(.5, 300, 900, .5)); s.bruit(e["fait"] + .15, gong(.3))
for k in (0, .6, 1.2, 1.7): s.bruit(e["leg"] + .55 + k, goutte(.5)); s.bruit(e["leg"] + .75 + k, cloche(1318 * (1 + k * .12), .7, .14))
s.bruit(e["an"], tic(.5)); s.bruit(e["an"] + .1, _bande(rng.standard_normal(int(1.6 * SR)), 2500, 7500) * .05); s.bruit(e["copie"] - .2, pop(900, .5)); s.bruit(e["elle"] + .15, pop(800, .45)); s.bruit(e["elle"] + .4, pop(620, .45)); s.bruit(e["diff"], choc(.6, .3)); s.bruit(e["diff"] + .35, wah(((523, .12), (659, .12), (784, .3)), .16))
s.bruit(e["auj"] - .05, souffle(.35, 500, 2800, .35))
for i in range(5): s.bruit(e["auj"] + .25 + i * .22, pop(560 + 130 * i, .55))
s.bruit(e["un"], gong(.35)); s.bruit(e["nach"] - .12, claque()); s.bruit(e["loue"] + .1, cles(.4)); s.bruit(e["mois"] - .08, tampon())
for k in range(5): s.bruit(e["app"] + .1 + k * .26, cloche(1046 + 160 * k, .3, .16))
s.bruit(e["vrai"], choc(.4, .2)); s.bruit(e["vrai"] + .1, etincelles(.6, .16)); s.coupe_musique(e["enf"] - .1, e["toi"] - .1)
for c in (.35, .57, .95, 1.17): s.bruit(e["enf"] + c, porte(.42))
s.bruit(e["toi"], pop(1000, .5)); s.bruit(e["toi"] + .38, pop(1250, .45)); s.bruit(e["com"], pop(1400, .4)); s.bruit(e["abo"] + .05, etincelles(.9, .24)); s.bruit(e["abo"] + .1, foule(1.1, .35))
s.mixe(mus_db=-13)
