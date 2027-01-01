STYLE ACTUEL : BOBBLE (voir studio/bobble/README.md). Ce qui suit sur le moteur 3D et Estelle est de l'archive, sauf VOIX OMNIVOICE, SÉRIE INTERACTIVE et LEÇONS QUALITÉ.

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

STYLE DE TOUTES LES VIDÉOS (12h, 16h, 18h) DEPUIS LE 2027-01-01 = BOBBLE (studio/bobble/, lire studio/bobble/README.md EN ENTIER avant chaque vidéo)
  Demande de Hajime du 2027-01-01 : « change la qualité des vidéos, le style pour que ça soit le meilleur, enlève le skill, fais les vidéos dans le style qui fonctionne ».
  Dessin 2D à grosse tête ronde, un plan toutes les 1,5 à 2,5 s, histoire à la 2e personne, réponse gardée pour la fin. Rendu en 3 minutes.
  Le moteur toon (studio/toon/), le skill « shorts-animes » et le moteur 2D de la série (studio/2d/) sont RETIRÉS : ne plus les utiliser. Leurs fichiers restent seulement comme archives.
  Analyser une vidéo d'un autre créateur : méthode « watch » (yt-dlp + images clés + transcription), jamais vidIQ (consigne de Hajime). Si TikTok est bloqué par le réseau, le dire et ne pas contourner.

LEÇONS QUALITÉ (15 lignes au plus, à relire avant chaque vidéo) :
  (les leçons sur toon, api.card, caméra en mètres et 2D ne valent plus que pour les archives)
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
