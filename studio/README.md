Studio NipponFlash : moteur 3D (three.js + Playwright), ./make.sh <nom> produit out/NipponFlash_<nom>.mp4
Dépendances : npm i three ; pip install --break-system-packages kokoro-onnx soundfile numpy pillow ; ffmpeg.
Voix par défaut = VOIX C « Estelle » (Kyutai Pocket TTS, CC-BY 4.0) : python3 -m venv /home/claude/ptts && /home/claude/ptts/bin/pip install pocket-tts soundfile faster-whisper librosa
  -> tts4.py ; chaque réplique est retranscrite et régénérée si elle s'écarte du texte (mettre "nocheck": true sur une réplique en japonais).
  Pour un mot japonais, écrire une prononciation française dans "say" (ex. « Gotchisoussama déchita »).
Voix ElevenLabs (1 vidéo par semaine) : NF_TTS=vidiq ; vidiq_voiceover_generate (voix Victoria O31r762Gb3WFygrEOGh0, scriptLines = une ligne par scène,
  narration seule, < 1000 caractères = 28 crédits) ; enregistrer la liste `lines` dans build_<nom>/vidiq/lines.json puis python3 tts_vidiq.py (domaine assets.vidiq.com).
Ancienne voix Chatterbox (NF_TTS=chatterbox) : python3 -m venv /home/claude/cbx && /home/claude/cbx/bin/pip install chatterbox-tts "setuptools<80" faster-whisper
  -> tts3.py (Chatterbox Multilingual, MIT, français). Modèle téléchargé depuis huggingface.co (domaine à autoriser).
  Extraits de voix à cloner : voices/<voix>.wav (narr, deep, mid, old, kid…), 5-15 s d'une vraie personne.
  faster-whisper retranscrit chaque réplique et coupe les répétitions de fin (défaut connu de Chatterbox).
  Rendu CPU : ~10 min de voix pour une vidéo de 60 s.
  Si Chatterbox échoue, make.sh repasse automatiquement sur Kokoro (tts2.py) et affiche « VOIX: kokoro (repli) ».
Les vidéos finies vont dans videos/<nom>.mp4 (importées par vidIQ via raw.githubusercontent.com).

FORMATS (alternance) :
- Jours impairs du cycle = HISTOIRE classique (« Dans ce lieu, tout le monde… sauf moi », 2 essais ratés, FAIT RÉEL), en variant les accroches
  et les thèmes (manières, nourriture, objets/inventions, prix, transports, saisons/fêtes, lieux insolites, langue/gestes…).
- 1 jour sur 2 = épisode INTERACTIF de la série « Yuki au Japon : c'est toi qui décides ! » (inspiré des séries « Jour X » où les commentaires
  décident de la suite) : badge ÉPISODE N, rappel du vote précédent (vrai commentaire affiché, jamais inventé), aventure + FAIT RÉEL,
  quiz « devine avant Yuki » avec compte à rebours, et dilemme final 1/2/3 « réponds en commentaire ».
Champs de scène interactifs (subs2.py) :
  "badge": "ÉPISODE 3"                     -> étiquette en haut à gauche
  "comment": {"user": "Un abonné", "text": "…"}, "comment_at": 0.05   -> bulle de commentaire (texte RÉEL d'un spectateur uniquement)
  "choices": ["…", "…", "Autre idée ?"], "choices_at": 0.2, "choices_cta": "RÉPONDS 1, 2 OU 3 !"  -> panneaux de choix
  "countdown": 3                           -> compte à rebours dans les dernières secondes de la scène
  "hold": 3                                -> secondes de silence ajoutées après la voix (pour laisser répondre / le compte à rebours)

MOTEUR 2D (validé par Hajime le 2026-12-08 pour la série interactive de 12h) : 2d/engine2d.html + 2d/render2d.js (Playwright, 1080x1920).
  Une histoire avec "engine": "2d" est rendue automatiquement en 2D par ./make.sh (voix, musique, sous-titres et panneaux identiques).
  Décors ("set") : street (time: day|dusk|night), train (intérieur ; flicker, stopped, trainSign), platform (quai de nuit ; signJp, signRo, flicker),
    train_side (portes : doors = open|closed|opening|closing), forest (nuit), room (time: day|night). Ajoute des décors dans engine2d.html (defSet).
  Personnages ("style") : yuki, yuki_coat, oldman, oldwoman, man, woman, boy, girl, ken, mika, conductor, police, shadow (silhouette aux yeux rouges).
  Acteur : {"id", "style", "x" (0-1080), "y" (sol, défaut 1650), "scale", "flip", "act", "act2", "act2At", "face", "face2", "faceAt", "to": [x, y], "move": [a, b], "prop"}.
    act : idle talk walk run run_scared wave beckon point shock scared cower think cheer sleep phone hold fall cry nod sit, et "sit+<act>" (assis).
    face : happy laugh neutral surprised shock scared sad cry angry determined sleep think.  prop : phone flashlight key ticket umbrella bag.
    La bouche bouge toute seule : narration ("text") = Yuki (ou "speaker"), réplique ("lines") = acteur "by".
  Caméra : "cam": {"x": [a, b], "y": [a, b], "z": [a, b]} (point visé et zoom, interpolés sur la scène).  "fadeIn": secondes.
  fx : vignette, red (pulsation rouge), dark, flash, lightning, blackout, rain, shake, confetti, zzz, sweat, question, exclaim, eyes ; {"type": ..., "at": 0.3, "target": id}.
  Musiques : suspense, action (+ upbeat, school, island, disco, ninja). Voix : narr, whisper, high, excited, kid, deep, mid, old, oldman, creepy.
  Sons : heartbeat thunder boom creak door static bell_far (+ les anciens).

SÉRIE INTERACTIVE DE 12H (tous les jours, demande de Hajime du 2026-12-08) : histoires qui accrochent (survie, mystère, légendes, dilemmes,
  catastrophes, évasion…) en arcs de 2 à 6 épisodes, 50-60 s, voix, 3 choix à la fin ; le choix le plus voté en commentaire décide de l'épisode suivant.
  Depuis le 2026-12-10 (demande de Hajime) : épisodes de 1 min 30 à 2 min (~20 scènes, rappel « Précédemment »), et PLUS de bulle "comment" à l'écran
  (on annonce juste le choix gagnant). Décors 2D ajoutés : tunnel (light, flicker) et phone (caller, status, bars, call, ended, glitch).
  État dans videos/planning.json, bloc "serie12". Pas de gore, pas de suicide ni d'automutilation, pas de vraies personnes : accessible dès 13 ans.

VOIX OMNIVOICE (DÉFAUT depuis le 2026-12-08, NF_TTS=omni ; NF_TTS=pocket pour revenir à Estelle) : OmniVoice (k2-fsa, moteur par défaut de VoiceStudio), testé le 2026-12-08 à la demande de Hajime.
  Installation : python3 -m venv /home/claude/omni && /home/claude/omni/bin/pip install omnivoice faster-whisper (modèle k2-fsa/OmniVoice depuis huggingface.co).
  tts5.py clone les extraits voices/narr_ref.wav et voices/deep_ref.wav (textes dans voices/refs.json), 16 étapes ; ~1 min de calcul par réplique sur 2 CPU (~12-15 min par vidéo).
  LICENCE : poids CC-BY-NC = usage NON commercial. OK tant que la chaîne n'est pas monétisée (Hajime, 2026-12-08) ; à abandonner si elle le devient.
  Voix choisies par Hajime (2026-12-08) : fille / Yuki = "narr" (voices/fille_ref.wav, voix créée OmniVoice) ; méchant = "mechant" (voices/mechant_ref.wav) ;
  vieil homme = "oldman" (Pocket « charles », via pocket_line.py) ; autres hommes = "deep"/"mid" (deep_ref.wav). Repli automatique sur Estelle si OmniVoice échoue.
  1 vidéo de 18h par semaine garde la voix ElevenLabs de vidIQ (NF_TTS=vidiq, 28 crédits), si le solde le permet.

DÉCOR street, nouveaux toggles (2026-12-10, vidéo vraioufaux) : "escalator": true (escalator de gare au milieu de la rue, monte de z=2 à z=-14, marche à y=(2-z)/2,
  voies x=-1.3 gauche / x=+1.3 droite ; pour un passager : "y" et "yTo" avec "pos"/"to"), "escCity": "tokyo" | "osaka" (panneau 東京駅 / 大阪駅),
  "koban": true (poste de police 交番 à gauche, façade x=-6.15, z=-8). Nouveau style "police", nouvel accessoire "wallet".
DÉCORS 2D « L'école la nuit » (ecolenuit1, 2026-12-18) : school_ext (collège la nuit, clocher avec horloge sc.clock, sc.lit, sc.eyes [étage, col], sc.gateOpen, sc.dawn),
  getabako (casiers à chaussures ; sc.open [col 0-8, rang 0-6], sc.label), school_corridor (sc.plates [près, loin], sc.redPlate, sc.glowDoor, sc.far, sc.flicker, sc.lampsOff, sc.dark),
  classroom (tableau sc.board / sc.boardRed / sc.writing, sc.clock, sc.shadows 0-6 élèves-ombres, sc.phoneDesk, sc.dark). Styles : gardien, surveillant (ombre à casquette).
  Accessoires : slippers (chaussons), whistle. Sons : chime (sonnerie d'école type Big Ben), whistle, squeak (baskets), piano.
DÉCORS 2D « Perdus dans la neige » (neige1, 2026-12-22) : snow (montagne sous le blizzard : time day|dusk|night, sc.hut, sc.prints, sc.woman [x, y, échelle], sc.white 0-1, sc.dawn),
  hut (refuge : sc.fire / sc.fireTo, sc.face, sc.frost, sc.knock, sc.open, sc.photo, sc.mitten, sc.wood). Styles : guide, guide_frozen, ken_snow, hana, yukionna (yeux de glace).
  fx : snow, blizzard, frost. Sons : wind, crackle. Accessoires : mitten, wood. Voix : "neige" (femme des neiges, écho).
  Ajouts neige2 (2026-12-23) : snow sc.shed [x, y, échelle] (remise à bois, sc.shedLabel), hut sc.chairsAt [[x, y, échelle]…] (chaises) et sc.barricade (chaises contre la porte), accessoire chair.
DÉCORS 2D du final (neige4, 2026-12-26), fichier 2d/decors_neige4.js (chargé par engine2d.html ; ajouter les futurs décors dans un fichier du même genre) :
  giant (géante au-dessus du refuge, sc.out), door (refuge vu vers la porte : sc.open / openAt, clock, day, pile), hearth (foyer : fire / fireTo), slope (montée : mirror, hut, time),
  ridge (col, lune, Jizô : storm et dawn 0-1 ou [a, b], alt = contrechamp), refuge (extérieur : time night|day|old (sépia 1946), prints, printsN, light, open, sign, signFr, bed),
  mantel (photos et moufles : mittens 0-2, photos, day, moonlight), mittens (join, dawn), grip (main de givre ; release).
  Acteur : "turn" -1..1 (tourne le visage ; turn2 / turnAt ; toujours vers l'avant du personnage, flip inverse), "back" true ou fraction (de dos), "halo" haloC|haloW (détache de la nuit), "wind",
    "rot" (couché), "opAt" (fenêtre du fondu "opacity"), "noShadow". act : wade push reach offer hug carry whisper drag shiver kneel menace. prop : moufle.
  Styles : yuki_vent, yuki_givre, hana_out, fuyu, fuyu_douce, petite, petite_givre, gardien46 ; options kimono, obi, scarf, flow (cheveux au vent), mittenF / mittenB.
  Caméra : cam.at [a, b] (moment du zoom), cam.sway ; "dof": n (décor flou). fx : bigflakes, whiteout, shards, sparks, tint. Vignettes adoucies, sans cadre arrondi.
  Son : "music" dans UNE scène change de style à partir d'elle ("silence" = vrai silence, "douce" = piano des retrouvailles) ; sons berceuse, ice, crunch. "choices_step" : panneaux calés sur la voix.
FORMAT TUTO ABSURDE (16h, depuis le 2026-12-11) : modèle studio/stories/reverence.py + toon/src/shorts/reverence.tsx ; s'incliner = front.tilt (degrés, signe = facing).
FORMAT VRAI OU FAUX : scène question avec "choices": ["VRAI", "FAUX"], "countdown": 3, "hold": 3.2, puis scène réponse ("overlay": "VRAI !" + overlay_green, ou "FAUX !" + overlay_red).

MOTEUR TOON = moteur de la vidéo de 18h depuis le 2026-12-10 (choix de Hajime : « changer 18h tout de suite », vidéos de PLUS d'1 minute)
  C'est le skill « shorts-animes » de Maxence Tison (mode gratuit), copié dans studio/toon/ : personnages plats dessinés (toon.ts) avec
  contour à l'encre dans un décor 3D (three.js dans Remotion), flou, lumières par ambiance, sous-titres calés au mot, titres en haut.
  Recette complète : studio/toon/SKILL_shorts-animes.md (à lire), exemples : studio/toon/exemples/ (supermarche.tsx, prison.tsx, objets.ts)
  et la première vidéo NipponFlash : studio/toon/src/shorts/troiserreurs.tsx (+ stories/troiserreurs.py, toon/sons/troiserreurs.py).
  Adaptations NipponFlash : YUKI (cheveux longs, t-shirt jaune), SALARYMAN, CHEF dans toon.ts ; titres « titles » dans engine.tsx ;
  rendu Linux sans GPU (--gl swangle + chromium préinstallé de Playwright : remotion.media est bloqué) ; mots minutés par mots_nf.py
  (faster-whisper aligné sur le texte, car le modèle torchaudio MMS_FA vient d'un site bloqué) ; voix OmniVoice par tts5.py comme avant.
  Étapes (depuis /home/claude/studio, lien symbolique vers studio/ du clone) :
   1. stories/<nom>.py -> stories/<nom>.json : UNE phrase par "scene" ({"text", "say" si chiffres/prononciation, "voice"}), "engine": "toon",
      "music" (upbeat, school, island, disco, ninja, suspense, action). Script du skill : paradoxe ou question en 1re phrase, escalade,
      bascule (« En fait… »), chute courte ; phrases de moins de 12 mots ; 190 à 230 mots pour 65-80 s (TikTok ne paie qu'au-delà d'1 min).
   2. ./toon/make_toon.sh voix <nom>   (~10-15 min : voix, pauses de 0,32 s, mots minutés, musique) -> lancer avec setsid nohup, suivre le log.
      Vérifier la voix (faster-whisper) ; durée visée > 65 s (sinon ./toon/make_toon.sh voix <nom> 0.45 pour plus de pauses, ou rallonger le script).
   3. Écrire toon/src/shorts/<nom>.tsx (copier troiserreurs.tsx : say(), plans calés sur les mots, glissés, kicks, lumières, cartes 2D,
      titles) et l'ajouter dans toon/src/Root.tsx (import + liste). Composition id = nom avec majuscule (troiserreurs -> Troiserreurs).
      Contrôle : cd toon && npx tsc --noEmit ; puis ./toon/make_toon.sh images <nom> 45,155,265,... (une image par plan) et regarder
      la planche : visage sous les sous-titres, sujet coupé, caméra dans un mur, carte hors cadre. Corriger, recommencer.
   4. toon/sons/<nom>.py (copier troiserreurs.py : bruitages sur say("mot"), coupe_musique sur la bascule, mixe -14 LUFS).
   5. ./toon/make_toon.sh rendu <nom>  (~1,1 s par image : ≈ 40 min pour 70 s ; setsid nohup + log) -> out/NipponFlash_<nom>.mp4
   6. Contrôle final : une planche d'images extraites du mp4 (ffmpeg) + durée ; ré-encoder à crf 22 (~25 Mo) avant de le copier dans videos/.
  PRIORITÉ QUALITÉ (demande de Hajime du 2026-12-26, remplace les anciennes règles « ÉCONOMIE ») : « les meilleures vidéos possibles, même si ça prend des tokens ».
   - la qualité passe avant la vitesse : 22 à 40 plans, 4 lieux ou plus, décors riches, personnages qui jouent, jusqu'à 4 tours de planches d'images ;
   - voix OmniVoice à 16 étapes et 4 essais (NF_OMNI_STEPS=16 NF_OMNI_TRIES=4), retranscrite puis phrases ratées refaites ;
   - un agent au regard neuf note les planches et le script AVANT le rendu ; tout ce qui est sous 8/10 est corrigé ;
   - attendre les longs calculs avec sleep 590 (timeout 600000). Le flou « lens » reste désactivé (testé le 26/12 : aucune différence visible, rendu plus lent) ;
     multisampling 0 donne des images vides (ne pas faire).
   - gagner du temps sans perdre en qualité : ./toon/make_toon.sh estime <nom> permet d'écrire et de vérifier le .tsx pendant que la voix calcule.
  Ne jamais faire npm update (versions figées). Le moteur 3D en blocs (render2.js) reste disponible en secours si le moteur toon échoue.

DÉCORS ET PERSONNAGES RÉUTILISABLES (toon/src/decors/, depuis le 2026-12-26, vidéo cerf) :
  nara.ts : parc (pagode, torii, stand de biscuits à x = 9, salon de thé rouge à x = -10), legende (nuit violette, nuages d'or), gare (portiques),
    cabinet (avocat), nuit (prairie étoilée), trone (paravent doré, trône de biscuits), etang (pavillon au couchant) ; briques : arbre, cedre, torii, pagode,
    lanternePierre, panneau, toile, pileBiscuits. cerf.ts : cerfProfil (marche, galop, tête au sol, couché, objet en bouche, cavalier), cerfFace (costume, lunettes, médaille).
  toon.ts : hands: [gauche, droite] (mains libres, en mètres depuis les pieds), Outfit.antlers / antK / shades, bodyFour (à quatre pattes ou couché).
  (vidéos namahage et excuses) village_neige, maison_irori (foyer), lieux_divers (placard, chambre la nuit, sanctuaire, salle d'examen),
    ville_travail (gare, bureau, bentos, presse, konbini, usine, salon), commun (neige, toits, sapins, plan), namahage (masque, personnage), salut_face (révérence de face, k = 0 à 1,7).
  (vidéo routevf) decors/route.ts : carrefour, concession, salonAuto, place, campagne sous la pluie, voiture(), feuTricolore, feuilleTex.
  (vidéo ramen160) plats.ts : 25 dessins 2D prêts pour api.card ou decalque() (ramen entier, mordu, vu de dessus ou nouilles flottantes, bière, omelette, sushis, curry, parfait,
    laitue, feuille de cire, louche, moule, pinceau, étiquette de prix, bougie, clef, dent, loupe…) ; rue_vitrines.ts (rue commerçante à vitrines, salle de ramen, ens(), noren(), lanterne(), velo()),
    gujo.ts (ville au bord du canal avec château, atelier de faux plats), nuit1932.ts (chambre à tatamis, immeuble « à louer »). Un THREE.Group par lieu, visible seulement dans ses plans.
  toon/scripts/silences_nf.py <nom> 0.46 "Mot#rang:pause" : après l'étape voix, ramène les silences trop longs à 0,46 s et ajoute une pause avant une révélation (82 s -> 75 s sans accélérer la voix).
  api.person({ custom, ckey }) : personnage dessiné sur mesure (toile 600 x 1000) avec lumière et ombre. toon/scripts/plans_nf.py <nom> 2 : liste des plans + images de contrôle.
  toon/scripts/ambiances.py : ambiances (vent, feu, murmure, train, oiseaux…) en plus de sons.py. En mode "sit", les options arms marchent depuis le 26/12.

  (vidéo fauxramen, 28/12) sampuru.ts : rue() (restaurant à vitrine, contrechamp), restaurant(), atelier(), maison1932(), musee(), etalage() (vitrine géante), dessus() (table vue de dessus) ; faux plats
    en volume (bolRamen, curryRiz, omurice, plateauSushi, parfait, tempuraDon, sodaMelon, gyoza). plats_vivants.ts : viv({ k, ouvre, jambes, … }) = des gens déguisés en plats, yukiMord, yukiJoues, yukiTrou, bolDessus, epouse.
    Expression « fige » (yeux écarquillés, bouche close) ; capSize = taille des sous-titres ; toon/scripts/plans_tableau.sh <nom> "0.12 0.8" = images de contrôle d'un short écrit avec un tableau PLANS.

LEÇONS QUALITÉ (15 lignes au plus, à relire avant chaque vidéo) :
  - Écrire les plans dans un tableau [nom, début, lieu, caméra] (voir shorts/cerf.tsx) : on règle un cadrage sans toucher à la mise en scène.
  - À 42° de champ, la largeur visible vaut 0,43 x la distance : à 5 m, 2,1 m. Deux personnages côte à côte = caméra à 5 m ou plus.
  - Un second rôle animal qui regarde, mâche et réagit fait plus rire qu'un décor : lui donner un mot qui revient (« BISCUIT ! ») et le rappeler à la chute. Objets tenus : carte posée à la position de la main (hands), z + 0,3 ; objet en bouche : option « objet » du cerf.
  - Vérifier les chiffres à la date du jour : l'agent a trouvé un recensement plus récent (1 687 cerfs en juillet 2026, pas 1 465).
  - Regarder aussi la PREMIÈRE image de chaque plan (fraction 0,1), pas seulement le milieu : un personnage y traversait encore le décor.
  - Corriger un seul plan après le rendu : npx remotion render … --frames=a-b --muted, puis l'insérer avec ffmpeg trim/concat (2 min au lieu de 45).
  - Rien entre la caméra et l'action : piliers, bouilloire, vapeur cachaient les visages. Masquer l'objet dans les plans où il gêne.
  - Mots minutés : un mot après « … » démarre trop tôt ; caler le plan sur le mot suivant (say("mamie"), pas say("et mamie")).
  - Voix : phrase ratée deux fois = la réécrire, pas la régénérer. Pour refaire : modifier la story, supprimer build_<nom>/voice_brut.wav et timings*.json, relancer « voix » (cache par numéro de scène : décaler lines/ si on en ajoute une).
  - (fauxramen) Fond de plan éclairé au jour = « nuit » grise : baisser lit/shade à 0,3. Écrire la CONSIGNE de chaque étape en titre (« NE CLIGNE PLUS ! »), sinon l'étape est floue sans le son.
  - Un objet important reste sur le même personnage : le démon rouge lit le carnet, c'est donc lui qui se démasque.
  - (routevf) RÉSERVER le thème dans planning.json (push) dès qu'il est choisi, après un git pull : deux tâches ont fait le même faux ramen le 27/12. Vrai/faux : question + numéro affichés à chaque quiz.
  - api.card garde le dessin en cache par sa clé : tout ce qui change (chrono, prix, niveau) doit être DANS la clé, sinon l'image reste figée dans la vidéo
    alors que les images fixes sont justes (chrono bloqué à 0:00 dans « excuses »).
  - (2D 12h) Regarder les planches AVEC les sous-titres (ffmpeg ass=) : l'étiquette du nom (y 1165-1245) cachait 15 bouches ; remonter le cadre. Un bébé, un objet clé ou une petite voix : "who": None.
  - (2D 12h) Compter 17 caractères par seconde + 0,2 s par scène : viser 1750 caractères pour 32 scènes. Whisper « small » saute souvent le 1er mot : vérifier avec « medium » avant de refaire.
