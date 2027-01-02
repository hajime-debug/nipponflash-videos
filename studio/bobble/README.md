# BOBBLE : le style de TOUTES les vidéos NipponFlash depuis le 01/01/2027

Remplace le moteur toon et le skill « shorts-animes » (retirés à la demande de Hajime : « fais les vidéos dans le style qui fonctionne »).
Modèle à copier : `bobble/histoires/cheveux.py` (38 plans, 63 s).

## Pourquoi ce style (analyse du 01/01/2027)
Les dessins 2D français à grosse tête ronde et membres en bâton font des centaines de milliers de vues avec les mêmes sujets que nous
(anecdotes du Japon de @skylenox : 357 000 vues ; @1mindetableau 425 000 ; @protegetoncerveau 540 000 ; @eldafruityfr 1,1 M). Ce ne sont que des gagnants :
c'est une bonne piste, pas une garantie. Nos anciennes vidéos : 170 à 570 vues sur TikTok, toujours pareil, quel que soit le nombre de vidéos.
Ce qu'ils ont en commun :
1. un nouveau plan toutes les 1,5 à 2,5 s (30 à 36 plans par minute) ;
2. 2e personne : « Imagine. C'est ton premier jour… » : le spectateur VIT l'histoire, on ne récite pas une liste de faits ;
3. accroche paradoxale en moins de 4 s, compréhensible sans le son, avec un titre court en haut ;
4. une question qui reste ouverte jusqu'à la fin ; le meilleur détail est gardé pour les 10 dernières secondes ;
5. expressions énormes qui changent d'un coup, un petit gag visuel toutes les 5 s environ ;
6. sous-titres mot à mot, 150 à 185 mots par minute ;
7. pas de « abonne-toi » parlé : une vraie question au spectateur, facile à répondre, et fin nette.

## Ce que disent NOS chiffres (02/01/2027, 52 vidéos du Japon publiées en décembre sur YouTube, 47 sur TikTok)
- YouTube montre chaque Short à environ 1 000 personnes, TikTok à environ 220, puis s'arrête : le sujet et l'heure n'y changent presque rien.
- Les gens regardent 30 à 36 s sur 75 (44 % au milieu du classement) et personne ne partage. C'est CE chiffre qu'il faut monter : viser 65 % regardés ou plus.
- Le mieux regardé : troiserreurs, « Ne fais JAMAIS ça au Japon » (69 %), aussi notre meilleur TikTok du mois (423 vues). Ensuite chaussons (61 %), argent (58 %), nengajo (58 %), poubelles (55 %), omiyage (55 %) :
  une ERREUR que le spectateur pourrait faire lui-même. Le moins bien : les devinettes de prix (27 à 34 %).
- Donc : partir le plus souvent possible d'une erreur ou d'un interdit vécu par « toi », et rester près de 62 s plutôt que 80.
- COURBES DE DÉPART (nos 3 vidéos mesurées seconde par seconde) : la perte se joue entre la 5e et la 9e seconde, juste après l'accroche.
  « nouvelan » passe de 102 % à 60 % quand Yuki dit « devine trois prix… Prix numéro un ». « argent » passe de 110 % à 80 % sur « Numéro un ». « troiserreurs » perd trois fois moins (109 % à 98 % entre 3 et 7 s) : le téléphone sonne tout de suite et elle fait la bêtise.
  Deuxième perte : les 6 dernières secondes (« Bilan », « Dis-le en commentaire », « Abonne-toi ») : 48 % à 13 %.
- RÈGLES qui en découlent : jamais « numéro 1 » ni annonce de liste ; le problème arrive AVANT la 5e seconde ; une nouvelle surprise entre 5 et 9 s ; aucun « bilan » ; la dernière phrase est la question, puis la vidéo s'arrête.
- Silences : plus de trou de 0,6 s entre les phrases (monter.py coupe maintenant les blancs), VITESSE 1.0 : voix naturelle mais sans temps mort.
- Petit échantillon (1 000 vues par vidéo) : des pistes à vérifier, pas des preuves.

## Fabriquer une vidéo (30 à 40 min de calcul, presque tout pour la voix)
Depuis studio/ (venv OmniVoice : /home/claude/omni, voir ../README.md, VOIX OMNIVOICE ; playwright déjà installé) :
```
pip install --break-system-packages soundfile numpy scipy
python3 bobble/monter.py <nom> estime    # durées estimées + planches, avant la voix
python3 bobble/monter.py <nom> voix      # voix + mots minutés (~1 min par phrase ; relancer ne refait que les phrases changées)
python3 bobble/monter.py <nom> planche   # planches avec les vrais temps : build_<nom>/planche_0.jpg …
python3 bobble/monter.py <nom> video     # 3 min -> out/NipponFlash_<nom>.mp4 (1080x1920, 30 i/s, -14 LUFS)
```
Lancer `voix` avec setsid nohup et préparer les planches pendant le calcul, mais attendre la fin de `voix` avant `planche` et `video` (`estime` écrase mots.json).
Voix : VITESSE 0.98 à 1.08. Durée finale entre 61 et 75 s.

## Écrire bobble/histoires/<nom>.py
En tête : sources en commentaire ; `MUSIQUE` (suspense, action, upbeat, school…), `VOIX` ("narr"), `VITESSE`, `FIN`. Puis `PLANS = [dict(...), …]` :
- `dit` : texte du plan (la coupe tombe sur son premier mot). `say` : prononciation (chiffres en lettres). `lie=True` : la phrase continue au plan suivant.
  `pause` : silence après la phrase. `voix` : mechant, oldman, deep, mid.
- `bg` : ecole, classe, couloir, bain, chambre, tribunal, ville, rue, sanctuaire, eclat (rayons : c1, c2, cy), uni (c1, c2) ; `flou`.
- `acteurs` : dict(look, x, y = pieds, s = taille, p = [[début 0-1, pose, humeur, regard], …], to, flip, talk, sit, shake, wave, over).
  Tailles : 1.4 en pied, 2.1 buste, 2.7 gros plan, 4.6 très gros plan (y = 3010). Tête à environ y - 418 x s.
  Looks : yuki (héroïne), yukiN, yukiJ, fille, queue, garcon, hero, prof, directeur, juge, maman, salary, papi, mamie, police.
  Poses et humeurs : tables POSE et MOOD de engine.js. Changer d'humeur DANS le plan, sur le mot important.
- `objets` : dict(k = nom dans PROP ou SVG écrit à la main, x, y, s, rot, at, to, spin, fixe=True pour un meuble : sans ça, l'objet « apparaît » au début du plan). `textes` : dict(t, y, size, c, box, w, at), 102 px au plus pour 13 lettres.
- `emo` (!, ?, x, ok, coeur, coeurbrise, colere), `fx` (secousse, vitesse, flash, sombre, pluie, confettis), `cam` (z, x, y, snap), `sfx` [(nom, 0-1, volume)].
- Sous-titres placés tout seuls loin des visages ; `capFixe` seulement si besoin.
Ajouter à engine.js les décors, objets et looks qui manquent à l'histoire (même trait : contour épais #16121c, couleurs franches, ombre simple) et les lister ici.

## Série de 12h (choix 1, 2, 3)
Panneaux de choix, à mettre dans le dernier plan (w = DEMI-largeur, 430 au plus ; 18 caractères au plus) :
`textes=[dict(t="TU FAIS QUOI ?", y=250, size=102)] + [dict(t=f"{i+1}. {c}", y=480+i*190, size=66, box=b, c="#fff", w=430, rot=-1, at=.1+i*.15) for i, (c, b) in enumerate((("OUVRIR LA PORTE", "#e23b4e"), ("FUIR PAR LE TOIT", "#2f7fe0"), ("SE CACHER", "#2fa84f")))]`
avec Yuki en bas : x=540, y=2250, s=1.9. Laisser les choix 3 s à l'écran : FIN = 3.

## À vérifier sur les planches
- On comprend l'histoire sans lire les sous-titres ; chaque plan montre ce qui est dit.
- Jamais deux plans de suite avec le même décor ET le même cadrage. Aucun visage caché, aucun titre qui touche le bord.
- Sourcils : vers le haut au milieu = triste ou inquiet, vers le bas = en colère.
- Retranscrire la voix (faster-whisper) : un mot mal compris est un mot à remplacer. Cas vus : « les teindre » entendu « l'éteindre » ; 2017 entendu 2016, réglé avec say « dissète » ; « mille yens » entendu « millions », réglé avec say « yènes ».

## Interdits
Copier un personnage, un dessin ou un texte d'un autre créateur ; inventer un fait, un chiffre ou un vote ; présenter une scène imaginée comme le vrai témoignage d'une personne réelle.
