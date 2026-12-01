KT.damage = function(amount) {
  if (KT.s.phase !== 'play') return;
  KT.s.player.hp = Math.max(0,KT.s.player.hp-amount); KT.s.metrics.damage += amount;
  if (KT.s.player.hp <= 0) KT.end('lost','Tubuh menyerah. Atol terus tenggelam.');
};
