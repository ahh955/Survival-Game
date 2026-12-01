// KARANG TENGGELAM — 4 recipes, 7 builds total (1 api + 1 gubuk + 1 tombak + 4 bagian rakit).
KT.recipes = {
  list: [
    {
      key: 'campfire', name: 'Api Unggun', cost: { wood: 3, stone: 2 },
      desc: 'Masak ikan (+42 lapar). Hangat di malam hari.',
      once: true, built: function () { return KT.state.built.campfire; }
    },
    {
      key: 'shelter', name: 'Gubuk', cost: { wood: 5, fiber: 4 },
      desc: 'Istirahat: pulihkan stamina + HP. Lindungi dari badai.',
      once: true, built: function () { return KT.state.built.shelter; }
    },
    {
      key: 'spear', name: 'Tombak', cost: { wood: 2, stone: 1, fiber: 1 },
      desc: 'Serang babi liar (15 dmg). Wajib untuk bertahan malam.',
      once: true, built: function () { return KT.state.built.spear; }
    },
    {
      key: 'raft', name: 'Bagian Rakit', cost: { wood: 3, fiber: 2 },
      desc: 'Butuh 4 bagian (total 12 kayu + 8 serat). Bangun di lokasi rakit.',
      once: false, built: function () { return KT.state.built.raft >= KT.config.RAFT_PARTS; },
      needsSite: true
    }
  ]
};
