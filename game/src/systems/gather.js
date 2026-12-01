// KARANG TENGGELAM — gathering: hold E near a node, wait, collect the yield.
KT.gather = {
  mods: {
    palm: function () { return KT.palms; },
    rock: function () { return KT.rocks; },
    bush: function () { return KT.bushes; },
    fishspot: function () { return KT.fishing; },
    coconut: function () { return KT.coconuts; },
    drift: function () { return KT.driftwood; }
  },
  modFor: function (type) { return this.mods[type] ? this.mods[type]() : null; },
  update: function (dt) {
    var s = KT.state, p = s.player, c = KT.config;
    if (s.phase !== 'playing' || s.menu) return;
    var near = KT.player.nearestInteract();
    // Gathering only starts on a node.
    if (near && near.kind === 'node' && KT.input.isDown(c.KEYS.interact) && p.stamina > 2) {
      var mod = this.modFor(near.target.type);
      if (p.gatherTarget !== near.target) {
        p.gatherTarget = near.target;
        p.gatherT = mod.time;
        if (near.target.type === 'palm' || near.target.type === 'rock') KT.audio.chop();
      }
      p.gatherT -= dt;
      if (p.gatherT <= 0) {
        var delta = mod.yield(near.target);
        KT.inventory.addMany(delta);
        near.target.amount--;
        s.stats.gathered++;
        KT.stamina.spend(near.target.type === 'palm' ? c.STAM_CHOP : c.STAM_GATHER);
        KT.audio.gather();
        var bits = [];
        for (var k in delta) bits.push('+' + delta[k] + ' ' + KT.names.items[k]);
        KT.toast.push(mod.verb + ' ' + mod.name + ': ' + bits.join(', '), '#b8ff9d');
        p.gatherTarget = null;
        p.gatherT = 0;
      }
    } else {
      p.gatherTarget = null;
      if (p.gatherT > 0) p.gatherT = 0;
    }
    // Cooking and crab catching are instant on E press.
    if (KT.input.pressed(c.KEYS.interact)) {
      if (near && near.kind === 'fire' && s.inv.fish > 0) {
        s.inv.fish--;
        KT.inventory.add('cooked', 1);
        KT.audio.craft();
        KT.toast.push('Ikan dibakar! +1 Ikan Bakar', '#ffd27d');
      } else if (near && near.kind === 'crab') {
        KT.crabs.catchOne(near.target);
      }
    }
  }
};
