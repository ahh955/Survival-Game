KT.newState = function() {
  return {phase:'title', day:1, clock:0, radius:258, lost:0, drowned:0, stars:0,
    salvages:0, tools:[], nodes:[], bubbles:[], boars:[], buildings:[], raft:0,
    inv:{wood:0,fiber:0,stone:0,coconut:2,fish:0,meat:0,grillFish:0,grillMeat:0,grillCoco:0,soup:0},
    player:{x:0,y:0,hp:100,hunger:88,stamina:100}, metrics:KT.newMetrics(), logs:[],
    menu:false, progress:0, target:null, storm:false, attack:0, trapClock:0, toast:null, report:null};
};
