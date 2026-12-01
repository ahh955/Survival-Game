// KARANG TENGGELAM — the day/night clock. Pure functions over KT.state.
KT.clock = {
  isNight: function () { return KT.state.dayTime >= KT.config.DAY_PART; },
  // 0..1 across the whole day; 0 = dawn, 0.5 = dusk edge, 1 = next dawn.
  dayFrac: function () { return KT.state.dayTime / KT.config.DAY_LENGTH; },
  // Seconds until the tide hits (nightfall) or until dawn, whichever is next.
  nextEventIn: function () {
    var s = KT.state, c = KT.config;
    if (s.dayTime < c.DAY_PART) return c.DAY_PART - s.dayTime; // until night
    return c.DAY_LENGTH - s.dayTime;                          // until dawn
  },
  nextEventLabel: function () {
    return KT.state.dayTime < KT.config.DAY_PART ? 'PASANG NAIK' : 'FAJAR';
  },
  // Sun/moon position on the time dial: 0 = left horizon, 1 = right horizon.
  dialPos: function () {
    var s = KT.state, c = KT.config;
    if (s.dayTime < c.DAY_PART) return s.dayTime / c.DAY_PART;
    return (s.dayTime - c.DAY_PART) / c.NIGHT_PART;
  }
};
