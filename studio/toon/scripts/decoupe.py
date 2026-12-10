# découpe une planche détourée (PNG alpha) en une image par personnage, colonne par colonne
# usage : decoupe.py planche.png sortie_dir nom1,nom2,... [--grille 3x2]
import sys,numpy as np
from PIL import Image
from scipy import ndimage as nd
src,out,names=sys.argv[1],sys.argv[2],sys.argv[3].split(',')
im=Image.open(src).convert('RGBA');a=np.array(im);al=a[...,3]
m=al>40
lab,n=nd.label(nd.binary_dilation(m,iterations=6))
sz=nd.sum(m,lab,range(1,n+1));keep=[i+1 for i in np.argsort(-sz) if sz[i]>0.004*m.size*0.3][:40]
objs=nd.find_objects(lab)
big=sorted([k for k in keep],key=lambda k:-sz[k-1])[:len(names)]
# rattache les petits morceaux au gros le plus proche
boxes={k:list(objs[k-1]) for k in big};owner={k:[k] for k in big}
for k in range(1,n+1):
    if k in big or sz[k-1]<60: continue
    c=nd.center_of_mass(lab==k) if False else ((objs[k-1][0].start+objs[k-1][0].stop)/2,(objs[k-1][1].start+objs[k-1][1].stop)/2)
    best=min(big,key=lambda b:max(0,boxes[b][1].start-c[1],c[1]-boxes[b][1].stop)+max(0,boxes[b][0].start-c[0],c[0]-boxes[b][0].stop));owner[best].append(k)
cy=lambda k:(boxes[k][0].start+boxes[k][0].stop)/2;cx=lambda k:(boxes[k][1].start+boxes[k][1].stop)/2
H=a.shape[0]
grid='--grille' in sys.argv
order=sorted(big,key=lambda k:((0 if cy(k)<H/2 else 1),cx(k))) if grid else sorted(big,key=cx)
for k,nm in zip(order,names):
    mk=np.isin(lab,owner[k]);b=a.copy();b[~mk]=0
    ys,xs=np.where(b[...,3]>40);p=6
    y0,y1,x0,x1=max(0,ys.min()-p),ys.max()+p,max(0,xs.min()-p),xs.max()+p
    if grid is False: y1=ys.max()+2
    Image.fromarray(b[y0:y1,x0:x1]).save(f'{out}/{nm}.png');print(nm,x1-x0,y1-y0)
