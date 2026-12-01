KT.forecast = function() {return {loss:KT.s.radius-KT.nextRadius(),risk:KT.riskNodes().length,storm:KT.stormForecast(KT.s.day),king:KT.kingTide(KT.s.day+1)};};
