// KARANG TENGGELAM — the survivor: movement, sprint, collision, rest.
KT.player = {
  update: function (dt) {
    var s = KT.state, p = s.player, c = KT.config;
    if (s.phase !== 'playing' || s.menu) { p.moving = false; return; }
    var ix = 0, iy = 0;
    if (KT.input.isDown(c.KEYS.left)) ix -= 1;
    if (KT.input.isDown(c.KEYS.right)) ix += 1;
    if (KT.input.isDown(c.KEYS.up)) iy -= 1;
    if (KT.input.isDown(c.KEYS.down)) iy += 1;
    p.moving = (ix !== 0 || iy !== 0);
    p.sprinting = p.moving && KT.input.isDown(c.KEYS.sprint) && p.stamina > 1;
    if (p.moving) {
      var len = Math.sqrt(ix * ix + iy * iy);
      var sp = c.PLAYER_SPEED * (p.sprinting ? c.SPRINT_MULT : 1);
      var nx = p.x + (ix / len) * sp * dt;
      var ny = p.y + (iy / len) * sp * dt;
      p.dir = Math.atan2(iy, ix);
      // Stay on dry land.
      if (KT.island.isOnLand(nx, p.y)) p.x = nx;
      if (KT.island.isOnLand(p.x, ny)) p.y = ny;
      // Do not walk through palms and rocks.
      for (var i = 0; i < s.nodes.length; i++) {
        var n = s.nodes[i];
        if (n.type !== 'palm' && n.type !== 'rock') continue;
        var d = KT.utils.dist(p.x, p.y, n.x, n.y);
        if (d < 26) {
          var a = Math.atan2(p.y - n.y, p.x - n.x);
          p.x = n.x + Math.cos(a) * 26;
          p.y = n.y + Math.sin(a) * 26;
        }
      }
      if (p.sprinting) p.stamina = Math.max(0, p.stamina - c.STAM_SPRINT * dt);
    }
    // Resting at the shelter restores stamina and health.
    p.resting = s.built.shelter &&
      KT.utils.dist(p.x, p.y, c.SHELTER_X, c.SHELTER_Y) < 70 &&
      !p.moving && KT.input.isDown(c.KEYS.interact);
    if (p.resting) {
      p.stamina = Math.min(c.STAM_MAX, p.stamina + c.STAM_REST * dt);
      p.hp = Math.min(c.HP_MAX, p.hp + c.HP_REST * dt);
    }
    if (p.attackT > 0) p.attackT -= dt;
  },
  // What E does right now: raft, fire, shelter, node, crab — in that order.
  nearestInteract: function () {
    var s = KT.state, p = s.player, c = KT.config;
    if (KT.utils.dist(p.x, p.y, c.RAFT_SITE_X, c.RAFT_SITE_Y) < 64) {
      return { kind: 'raft', label: s.built.raft >= c.RAFT_PARTS ? 'Berlayar! (E)' : 'Rakit: ' + s.built.raft + '/' + c.RAFT_PARTS + ' bagian' };
    }
    if (s.built.campfire && KT.utils.dist(p.x, p.y, c.FIRE_X, c.FIRE_Y) < 64) {
      return { kind: 'fire', label: s.inv.fish > 0 ? 'Bakar ikan (E)' : 'Api unggun menyala' };
    }
    if (s.built.shelter && KT.utils.dist(p.x, p.y, c.SHELTER_X, c.SHELTER_Y) < 70) {
      return { kind: 'shelter', label: 'Istirahat (tahan E)' };
    }
    var node = KT.island.nearestNode(p.x, p.y, 62);
    if (node) {
      var mod = KT.gather.modFor(node.type);
      return { kind: 'node', target: node, label: mod.verb + ' ' + mod.name + ' (E)' };
    }
    for (var i = 0; i < s.crabs.length; i++) {
      var cr = s.crabs[i];
      if (KT.utils.dist(p.x, p.y, cr.x, cr.y) < 48) {
        return { kind: 'crab', target: cr, label: 'Tangkap kepiting (E)' };
      }
    }
    return null;
  }
};
