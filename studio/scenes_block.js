const SCENES = {
  street_intro(t, D) {
    crowdStreet(t);
    hero.show(0, 6, 0, 'sad'); hero.setBadge('EN RETARD ✗', LATE); idle(hero, t);
    cam(V(0, 9, 34), V(0, 6.5, 18), V(0, 4, -10), V(0, 4.5, 4), t / D); sunAt(0, 0);
  },
  station_clock(t, D) {
    sunAt(SX, 0); trainAt(-10);
    [0, 1, 2, 3].forEach(i => { crowd[i].show(SX - 2 + (i % 2) * 2.5, -6 - i * 3, -Math.PI / 2 + 0.3, 'neutral'); crowd[i].root.position.y = 1.6; idle(crowd[i], t, i); });
    drawClock(t / D < 0.55 ? '07:59:5' + Math.min(9, 7 + Math.floor(t)) : '08:00:00');
    cam(V(SX - 1, 7.4, 13), V(SX + 7, 6, 16), V(SX - 1, 7.4, 0), V(SX - 4, 3.5, -8), clamp(t / D * 1.3 - 0.3));
  },
  neighbor(t, D) {
    sunAt(0, -10); crowdStreet(t);
    crowd.slice(0, 3).forEach(c => c.root.visible = false);
    const z = lerp(-26, 4, t / D);
    neighbor.show(0, z, 0, 'proud'); neighbor.setBadge('-10 MIN ✓', OK); walk(neighbor, t, 11, 0.8);
    cam(V(2, 5.5, z + 13), V(-2, 5, z + 10), V(0, 4.5, z), V(0, 4.5, z), t / D);
  },
  grandma(t, D) {
    sunAt(0, -20);
    grandma.show(4.2, -20, Math.PI / 2, 'happy'); grandma.setBadge('ARIGATO !', '#a855f7');
    const cyc = (t % 1.6) / 1.6; bow(grandma, Math.sin(cyc * Math.PI) * 0.9);
    cam(V(-2, 5.5, -9), V(-1, 4.5, -13), V(5, 3.5, -20), V(5.5, 3.2, -20), t / D);
  },
  cat(t, D) {
    sunAt(0, -36);
    const x = t / D, g = x > 0.55; setLight(g);
    cat.visible = true; cat.scale.setScalar(1.6);
    const cx = g ? lerp(-6.5, 5, ease((x - 0.55) / 0.45)) : -6.5;
    cat.position.set(cx, 0, -37.5); cat.rotation.y = 0;
    if (g) cat.children.slice(4, 8).forEach((l, i) => l.rotation.z = Math.sin(t * 14 + i * 1.6) * 0.5);
    cam(V(-2.5, 4, -27), V(-1, 3.5, -28.5), V(-5, 4.5, -37), V(cx * 0.6 - 1, 3, -37.5), x);
  },
  missed(t, D) {
    sunAt(SX, -20);
    const x = t / D; trainAt(-10 - Math.pow(x, 2) * 70);
    hero.show(SX - 3, lerp(10, -10, x), Math.PI, 'sad'); hero.root.position.y = 1.6; hero.setBadge('RATÉ x3', LATE); walk(hero, t, 14, 1.0);
    hero.arms[1].rotation.x = -2.4;
    cam(V(SX + 4, 6.5, 26), V(SX + 3, 6, 16), V(SX - 4, 3.5, -2), V(SX - 4, 3.5, -16), x);
  },
  apology(t, D) {
    sunAt(SX, -25); drawClock('07:59:40');
    const Z = -22;
    hero.show(SX - 1, Z, Math.PI, 'surprised'); hero.root.position.y = 1.6;
    [staff1, staff2].forEach((s, i) => { s.show(SX - 2.5 + i * 3, Z - 5.5, 0, 'sad'); s.root.position.y = 1.6; bow(s, ease(t / 1.2) * 0.85); });
    crowd.slice(0, 6).forEach((c, i) => { const z = Z + 4 + i * 2.5; c.show(SX + 3 - (i % 2) * 1.5, z, Math.PI, 'surprised'); c.root.position.y = 1.6;
      c.root.rotation.y = lerp(Math.PI * 0.5, Math.PI + 0.25, ease((t - D * 0.55 - i * 0.12) / 0.6)); });
    const x = t / D;
    if (x < 0.55) cam(V(SX - 1, 6, Z - 15), V(SX - 1, 5.5, Z - 12.5), V(SX - 1, 4.5, Z), V(SX - 1, 4.5, Z), x / 0.55);
    else cam(V(SX - 6, 7, Z - 4), V(SX - 5, 7.5, Z - 2), V(SX + 1, 4, Z + 6), V(SX + 1, 4, Z + 6), (x - 0.55) / 0.45);
  },
  alarms(t, D) {
    sunAt(BX, 0);
    hero.show(BX - 3, -3, 0.4, t / D < 0.4 ? 'neutral' : 'surprised'); idle(hero, t);
    alarms.forEach((a, i) => { const on = t / D > 0.35 + i * 0.12; a.rotation.z = on ? Math.sin(t * 40 + i) * 0.18 : 0; a.position.y = 2.4 + (on ? Math.abs(Math.sin(t * 30 + i)) * 0.1 : 0); });
    cam(V(BX + 6, 6, 5), V(BX + 4, 5, 1.5), V(BX - 1, 3, -6), V(BX - 0.5, 2.8, -6.5), t / D);
  },
  queue(t, D) {
    sunAt(SX, -45);
    const Z = -48;
    crowd.slice(0, 6).forEach((c, i) => { c.show(SX - 3, Z + i * 2.2, Math.PI, 'neutral'); c.root.position.y = 1.6; idle(c, t, i); });
    const k = ease(t / D * 1.4);
    hero.show(lerp(SX + 1.5, SX - 3, k), lerp(Z + 22, Z + 6 * 2.2, k), Math.PI, 'proud'); hero.root.position.y = 1.6;
    if (t / D < 0.7) walk(hero, t, 9, 0.6);
    cam(V(SX + 7, 8, Z + 26), V(SX + 5, 7, Z + 22), V(SX - 3, 3, Z + 8), V(SX - 3, 3, Z + 9), t / D);
  },
  sleep(t, D) {
    sunAt(IX, 0);
    const x = t / D, awake = x > 0.78;
    hero.show(IX + 0.5, 0, 0, awake ? 'surprised' : 'sleep');
    hero.arms[1].rotation.x = -2.9; hero.arms[1].rotation.z = 0.25;
    hero.upper.rotation.z = awake ? 0 : Math.sin(t * 1.5) * 0.08; hero.head.rotation.x = awake ? 0 : 0.25;
    zzz.visible = !awake; zzz.position.set(IX + 1.5, 7.2 + Math.sin(t * 2) * 0.3, 0.5); zzz.scale.set(3.5, 0.9, 1);
    [1, 2, 3].forEach(i => { const c = crowd[i]; c.show(IX + 3.6 * (i % 2 ? 1 : -1), -6 + i * 4, i % 2 ? -Math.PI / 2 : Math.PI / 2, 'sleep'); c.hips.position.y = 2.6; c.legs.forEach(l => l.rotation.x = -1.5); });
    cam(V(IX - 2, 5.5, 9), V(IX - 1, 5, 6.5), V(IX + 0.5, 4.5, 0), V(IX + 0.5, 5, 0), x);
  },
  ontime(t, D) {
    sunAt(SX, 0);
    const x = t / D; trainAt(lerp(-90, -10, ease(x * 1.15)));
    drawClock(x < 0.6 ? '07:59:5' + Math.min(9, Math.floor(x * 16)) : '08:00:00');
    hero.show(SX - 2, 5, -Math.PI / 2 + 0.5, x < 0.6 ? 'neutral' : 'happy'); hero.root.position.y = 1.6;
    hero.setBadge(x < 0.6 ? '...' : "À L'HEURE ✓", x < 0.6 ? '#64748b' : OK); idle(hero, t);
    cam(V(SX + 5, 4.5, 18), V(SX + 4, 5, 14), V(SX - 2, 6.5, 2), V(SX - 2, 6.5, 3), x);
  },
  master_bow(t, D) {
    sunAt(SX, 10);
    const Z = 14;
    hero.show(SX - 1, Z, Math.PI, t / D > 0.6 ? 'proud' : 'surprised'); hero.root.position.y = 1.6;
    master.show(SX - 1, Z - 4.5, 0, 'happy'); master.root.position.y = 1.6; bow(master, ease((t - 1.2) / 1.0) * 0.8 * (t / D > 0.85 ? 1 - ease((t / D - 0.85) / 0.15) : 1));
    cam(V(SX + 6, 5, Z + 1), V(SX + 4.5, 4.8, Z - 1.5), V(SX - 1, 4.5, Z - 2.2), V(SX - 1, 4.3, Z - 2), t / D);
  },
  street_outro(t, D) {
    sunAt(0, 0); crowdStreet(t, 0, true);
    hero.show(0, 6, 0, 'happy'); hero.setBadge("À L'HEURE ✓", OK); wave(hero, t);
    cheer.visible = t / D > 0.3; cheer.position.set(0, 9.2 + Math.sin(t * 3) * 0.2, 6);
    cam(V(0, 6, 15), V(0, 16, 36), V(0, 4.5, 6), V(0, 4, -6), t / D);
  },
};
