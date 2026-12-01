// KARANG TENGGELAM — the day/night cycle and the tide that shrinks the island.
KT.daynight = {
  wasNight: false,
  update: function (dt) {
    var s = KT.state, c = KT.config;
    if (s.phase !== 'playing') return;
    s.dayTime += dt;
    var night = KT.clock.isNight();
    // Tide creeps in through the night.
    s.tide = night ? (s.dayTime - c.DAY_PART) / c.NIGHT_PART : 0;
    if (night && !this.wasNight) this.onDusk();
    this.wasNight = night;
    if (s.dayTime >= c.DAY_LENGTH) {
      s.dayTime -= c.DAY_LENGTH;
      s.day++;
      this.onDawn();
    }
  },
  onDusk: function () {
    var s = KT.state;
    KT.toast.push(KT.names.warnings.tide, '#7dd8ff');
    KT.toast.push(KT.names.warnings.night, '#c9b8ff');
    KT.boar.spawnNight();
    KT.storm.roll();
  },
  onDawn: function () {
    var s = KT.state, c = KT.config;
    if (s.day > c.DAYS) { KT.score.lose('drowned'); return; }
    KT.tide.applyDawn();
    s.boars = [];
    KT.crabs.spawn(1);
    if (s.day === c.DAYS) {
      KT.toast.push('HARI TERAKHIR! Selesaikan rakit hari ini!', '#ffb14d');
      KT.audio.warning();
    } else {
      KT.toast.push('Fajar hari ke-' + s.day + '. Pulau makin kecil.', '#ffe9a8');
    }
  }
};
