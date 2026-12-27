import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
// Test the recovered original gameplay code before the bundled Three renderer.
// No browser, network, audio or substitutions for game logic.
const bundle=fs.readFileSync(new URL('./main.js',import.meta.url),'utf8');
const boundary=bundle.indexOf('  /**\n   * @license\n   * Copyright 2010-2026 Three.js Authors');
assert(boundary>0,'Cannot locate bundled renderer boundary');
const context=vm.createContext({});
vm.runInContext(bundle.slice(0,boundary)+'globalThis.core={Game:cr,teams:Ul,dt:ci};})();',context);
const {Game,teams,dt}=context.core;
for(const seed of [7,42,123]){
 let state=seed;
 const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
 const match=new Game(teams([],rand),{random:rand,level:1,minutes:2,cpu:true});
 assert.equal(match.players.length,22);
 let ticks=0;
 for(;ticks<90000&&match.phase!=='full';ticks++){
  match.update(dt,{confirm:true});
  assert(match.players.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.z)));
  assert(Number.isFinite(match.ball.x)&&Number.isFinite(match.ball.z)&&Number.isFinite(match.ball.y));
 }
 assert.equal(match.phase,'full','Match must finish');
 console.log(JSON.stringify({seed,ticks,score:Array.from(match.score),phase:match.phase,clock:match.clock,shots:Array.from(match.shots),passes:Array.from(match.passes)}));
}
