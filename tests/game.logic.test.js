const test = require('node:test');
const assert = require('node:assert/strict');

function loadGame(){
  global.window = { GAMBLESPASS_SUPABASE: {} };
  global.document = {
    getElementById: () => null,
    addEventListener: () => {},
    querySelector: () => null,
    querySelectorAll: () => [],
    body: { classList: { toggle:()=>{}, remove:()=>{}, add:()=>{} }, appendChild:()=>{}, style:{} },
    documentElement: { style: { setProperty:()=>{}, removeProperty:()=>{} } },
    createElement: () => ({ style:{}, classList:{add:()=>{},remove:()=>{},toggle:()=>{}}, appendChild:()=>{}, setAttribute:()=>{}, querySelector:()=>null, addEventListener:()=>{} }),
    createElementNS: () => ({ setAttribute:()=>{}, appendChild:()=>{} })
  };
  global.localStorage = { getItem:()=>null, setItem:()=>{}, removeItem:()=>{} };
  global.Audio = class { constructor(){ this.preload=''; this.dataset={}; } play(){ return Promise.resolve(); } pause(){} cloneNode(){ return new global.Audio(); } catch(){} };
  global.AudioContext = class { constructor(){ this.state='running'; this.currentTime=0; this.destination={}; } resume(){ return Promise.resolve(); } createGain(){ return { connect:()=>{}, gain:{ setValueAtTime:()=>{}, exponentialRampToValueAtTime:()=>{}, linearRampToValueAtTime:()=>{} } }; } createOscillator(){ return { connect:()=>{}, start:()=>{}, stop:()=>{}, frequency:{ setValueAtTime:()=>{}, exponentialRampToValueAtTime:()=>{} }, type:'' }; } createBiquadFilter(){ return { connect:()=>{}, frequency:{ setValueAtTime:()=>{}, exponentialRampToValueAtTime:()=>{} }, type:'' }; } };
  global.requestAnimationFrame = () => 0;
  global.cancelAnimationFrame = () => {};
  global.matchMedia = () => ({ matches:false });
  global.navigator = { userAgent: 'node-test' };
  globalThis.__GAMBLESPASS_TEST__ = true;
  delete require.cache[require.resolve('../game.js')];
  return require('../game.js');
}

const game = loadGame();

test('evaluate pays a 3-of-a-kind cherry line (bet=10, mult=1)', () => {
  // grid is [col][row], 5 cols x 3 rows. Top row forms 3 cherries.
  const grid = [
    ['cherry','bell','grape'],  // col0
    ['cherry','grape','melon'], // col1
    ['cherry','melon','clover'],// col2
    ['bar','bell','seven'],     // col3
    ['seven','diamond','bar'],  // col4
  ];
  const res = game.evaluate(grid, 10, 1);
  const cherryWin = res.wins.find(w => w.symbol === 'cherry' && w.count === 3 && w.line === 1);
  assert.ok(cherryWin, 'expected top-row cherry line win');
  assert.equal(cherryWin.payout, 7); // PAY.cherry[3]=7, lineBet=1
  assert.ok(res.total >= 7);
});

test('evaluate returns no wins for a dead grid', () => {
  const grid = [
    ['cherry','bell','grape'],
    ['lemon','grape','melon'],
    ['bar','melon','clover'],
    ['seven','bell','diamond'],
    ['diamond','crown','bar'],
  ];
  const res = game.evaluate(grid, 10, 1);
  assert.equal(res.total, 0);
  assert.deepEqual(res.wins, []);
  assert.equal(res.scatter, null);
});

test('evaluate wild substitutes for line wins', () => {
  const grid = [
    ['wild','lemon','grape'],
    ['cherry','lemon','grape'],
    ['cherry','lemon','grape'],
    ['melon','lemon','grape'],
    ['melon','lemon','grape'],
  ];
  const res = game.evaluate(grid, 10, 1);
  assert.ok(res.total >= 5);
  assert.ok(res.wins.some(w => w.symbol === 'cherry' && w.count === 3));
});

test('evaluate counts scatters and awards free spins/pay', () => {
  const grid = [
    ['scatter','lemon','grape'],
    ['cherry','scatter','grape'],
    ['melon','lemon','scatter'],
    ['melon','lemon','grape'],
    ['bar','lemon','grape'],
  ];
  const res = game.evaluate(grid, 10, 1);
  assert.ok(res.scatter);
  assert.equal(res.scatter.count, 3);
  assert.equal(res.scatter.fs, game.FS_AWARD[3]);
  assert.equal(res.scatter.pay, 2); // SCATTER_PAY[3]*lineBet
});

test('getLevelInfo computes level/xp progress', () => {
  const a = game.getLevelInfo(0, 1);
  assert.equal(a.level, 1);
  assert.equal(a.inLevel, 0);
  assert.equal(a.toNext, 1000);

  const b = game.getLevelInfo(1450, 2);
  assert.equal(b.level, 2);
  assert.equal(b.inLevel, 450);
  assert.equal(b.pct, 45);
});

test('getLevelReward returns virtual reward strings', () => {
  assert.match(game.getLevelReward(1), /Rookie/);
  assert.match(game.getLevelReward(10), /Neon/);
});
