// KARANG TENGGELAM — crafting: pay the cost, get the build.
KT.craft = {
  list: function () { return KT.recipes.list; },
  canMake: function (r) {
    var s = KT.state;
    if (r.once && r.built()) return { ok: false, why: 'Sudah dibuat' };
    if (r.key === 'raft' && s.built.raft >= KT.config.RAFT_PARTS) return { ok: false, why: 'Rakit selesai' };
    if (r.needsSite && KT.utils.dist(s.player.x, s.player.y, KT.config.RAFT_SITE_X, KT.config.RAFT_SITE_Y) > 90) {
      return { ok: false, why: 'Harus di lokasi rakit' };
    }
    if (!KT.inventory.has(r.cost)) return { ok: false, why: 'Bahan kurang' };
    return { ok: true, why: '' };
  },
  tryMake: function (key) {
    var s = KT.state;
    var r = null;
    for (var i = 0; i < KT.recipes.list.length; i++) {
      if (KT.recipes.list[i].key === key) r = KT.recipes.list[i];
    }
    if (!r) return false;
    var chk = this.canMake(r);
    if (!chk.ok) { KT.toast.push(r.name + ': ' + chk.why, '#ff9d5c'); return false; }
    KT.inventory.pay(r.cost);
    s.stats.crafted++;
    if (key === 'campfire') { s.built.campfire = true; s.fire.lit = true; }
    if (key === 'shelter') s.built.shelter = true;
    if (key === 'spear') { s.built.spear = true; s.player.hasSpear = true; }
    if (key === 'raft') {
      s.built.raft++;
      s.raft = Math.round((s.built.raft / KT.config.RAFT_PARTS) * 100);
    }
    KT.audio.craft();
    KT.toast.push(r.name + ' dibuat! ' + (key === 'raft' ? 'Rakit ' + s.raft + '%' : ''), '#b8ff9d');
    return true;
  }
};
