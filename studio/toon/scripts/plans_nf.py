"""Liste des plans d'un short écrit avec plan("id", T.xxx - 0.08, …) : images de début et de fin, et images de contrôle.
usage : python3 scripts/plans_nf.py <nom> [n]   -> n images par plan (défaut 2) + une image après chaque glissé"""
import re, sys, json, unicodedata
N = sys.argv[1]; k = int(sys.argv[2]) if len(sys.argv) > 2 else 2
src = open(f"src/shorts/{N}.tsx", encoding="utf-8").read(); W = json.load(open(f"src/shorts/{N}-words.json", encoding="utf-8"))
nm = lambda s: re.sub(r"[^a-z0-9' ]", "", "".join(c for c in unicodedata.normalize("NFD", s.lower()) if unicodedata.category(c) != "Mn"))
def say(q, n=1):
    q = nm(q).split(); c = 0
    for i in range(len(W) - len(q) + 1):
        if all(x in nm(W[i + j]["w"]) for j, x in enumerate(q)):
            c += 1
            if c == n: return W[i]["a"]
    raise SystemExit("introuvable : " + " ".join(q))
T = {a: say(b, int(c or 1)) for a, b, c in re.findall(r'(\w+): say\("([^"]+)"(?:, (\d+))?\)', src)}
P = [(i, round(30 * eval(e, {"T": type("O", (), T)}))) for i, e in re.findall(r'^plan\("(\w+)", ([^,]+),', src, re.M)]
fin = round(30 * (W[-1]["b"] + 1.3)); P.append(("FIN", fin)); out = []
for (i, a), (_, b) in zip(P, P[1:]):
    print(f"{i:10s} {a:5d} -> {b:5d}  {(b - a) / 30:.2f} s", file=sys.stderr); out += [round(a + (b - a) * (j + 0.6) / (k + 0.2)) for j in range(k)]
print(",".join(map(str, sorted(set(out)))))
