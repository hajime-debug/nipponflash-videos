import json
# Reverence : format TUTO ABSURDE (inspiré d'un TikTok de référence envoyé par Hajime le 2026-12-11 :
# « si tu fais X, la plupart des gens… mais c'est une erreur, il y a trois étapes », voix sérieuse, escalade absurde, fin qui boucle).
# Moteur toon (studio/toon/src/shorts/reverence.tsx). Voix narr (Yuki).
# FAIT RÉEL : au Japon, plus on s'incline, plus on montre de respect : eshaku ≈ 15° (salut), keirei ≈ 30° (clients, supérieurs),
#   saikeirei ≈ 45° (excuses, profonde gratitude) ; la personne de rang inférieur s'incline plus bas et plus longtemps.
#   Sources : Coto Academy « Guide to Bowing in Japan (Ojigi) » cotoacademy.com/bowing-japan-etiquette ; Tofugu « Bowing in Japan » ;
#   Wikipedia « Bowing in Japan » (Saikeirei).
# Le reste (passer sous la rue, tout Tokyo penché) est volontairement absurde.
L = [
    ("Si un Japonais te salue en s'inclinant plus bas que toi…", None),
    ("la plupart des gens s'inclinent vite, encore plus bas.", None),
    ("Puis ils se relèvent, gênés, en espérant que c'est fini.", None),
    ("Mais c'est une erreur.", None),
    ("Regarde : lui, il descend encore plus bas.", None),
    ("Il ne se relèvera jamais avant toi.", None),
    ("Au Japon, plus on s'incline, plus on montre de respect.", None),
    ("15 degrés pour dire bonjour.", "Quinze degrés pour dire bonjour."),
    ("30 pour un client.", "Trente pour un client."),
    ("45 pour s'excuser.", "Quarante-cinq pour s'excuser."),
    ("Donc, il y a trois étapes.", None),
    ("Premièrement, ne te relève jamais le premier.", None),
    ("Descends doucement. Dix degrés de plus. Puis dix encore.", None),
    ("S'il te demande si ça va, réponds juste : hai.", "S'il te demande si ça va, réponds juste : haï."),
    ("Deuxièmement, quand ton front touche le trottoir, continue.", None),
    ("Creuse un peu. Passe sous la rue.", None),
    ("Ressors de l'autre côté, toujours incliné.", None),
    ("Un monsieur te tend sa carte. Prends-la à deux mains.", None),
    ("Les passants applaudissent. Salue-les aussi, bien sûr.", None),
    ("Troisièmement, emporte ta révérence au travail.", None),
    ("Incline-toi dans le métro, au bureau, devant la machine à café.", None),
    ("Ton patron s'incline. Puis toute l'entreprise.", None),
    ("Bientôt, tout Tokyo est plié en deux.", None),
    ("Les trains roulent penchés. Les chats aussi.", None),
    ("Et personne n'ose se relever le premier.", None),
    ("Toi, tu t'arrêtes à quelle étape ? Dis-le en commentaire !", None),
    ("Abonne-toi pour la suite !", None),
    ("Et surtout, n'oublie jamais une chose.", None),
]
story = {"name": "reverence", "engine": "toon", "music": "upbeat",
         "scenes": [{"text": t, **({"say": s} if s else {}), "voice": "narr"} for t, s in L]}
json.dump(story, open("stories/reverence.json", "w"), ensure_ascii=False, indent=1)
print(len(L), "phrases", sum(len((s or t).split()) for t, s in L), "mots")
