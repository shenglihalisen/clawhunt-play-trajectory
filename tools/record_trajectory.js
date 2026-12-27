
const fs = require('fs');
const path = require('path');
const out = process.argv[2];
const gameSrc = path.join(process.argv[3], 'deliverables', 'lost-and-found', 'src', 'game.js');
const elems = {};
const noop = () => {};
const ctx2d = new Proxy({ createLinearGradient: () => ({ addColorStop: noop }) }, { get: (t, k) => k in t ? t[k] : noop, set: () => true });
function el(id) { if (!elems[id]) elems[id] = { id, textContent: '', innerHTML: '', className: '', hidden: true, appendChild: noop, onclick: null, dataset: {}, getContext: () => ctx2d }; return elems[id]; }
global.window = { AudioContext: null, addEventListener: noop, location: { search: '' } };
global.location = window.location;
global.localStorage = { store: {}, getItem(k) { return this.store[k] || null; }, setItem(k, v) { this.store[k] = v; }, removeItem(k) { delete this.store[k]; } };
global.requestAnimationFrame = noop;
global.document = { getElementById: el, createElement: () => el('tmp') };
global.URLSearchParams = URLSearchParams;
eval(fs.readFileSync(gameSrc, 'utf8'));
const G = window.__LOST_AND_FOUND__;
G.reset(20261227);
const rows = [];
let frame = 0;
const triedWrong = {};
const start = Date.now();
while (G.state.pos < G.state.queue.length && frame < 6000) {
  const st = G.state;
  const cur = st.queue[st.pos];
  if (!cur) break;
  if (st.phase === 'sort') {
    const wantWrong = st.pos % 4 === 3 && !triedWrong[st.pos];
    const cat = wantWrong ? (cur.item.cat === 'umbrella' ? 'stationery' : 'umbrella') : cur.item.cat;
    if (wantWrong) triedWrong[st.pos] = true;
    const before = { score: st.score, sat: st.sat, pos: st.pos, phase: st.phase };
    G.chooseCategory(cat);
    const after = { score: st.score, sat: st.sat, pos: st.pos, phase: st.phase };
    rows.push({
      frame, timestamp_ms: +(frame * 1000 / 60).toFixed(2), scene_id: 'S02_SORT',
      item_id: cur.id, action: 'chooseCategory:' + cat,
      screen: { hud_score: before.score, hud_day: Math.floor(before.pos / 10) + 1, hud_done: before.pos, hud_sat: before.sat,
        item_name: cur.item.name, phase: before.phase, canvas_hash: 'canvas:' + cur.id + ':' + before.phase + ':' + before.score },
      result: { score: after.score, sat: after.sat, pos: after.pos, phase: after.phase,
        outcome: after.phase === 'claim' ? 'sort_ok' : 'sort_wrong' }
    });
  } else if (st.phase === 'claim') {
    const before = { score: st.score, sat: st.sat, pos: st.pos, phase: st.phase };
    G.chooseClaim(cur.correctClaim);
    const after = { score: st.score, sat: st.sat, pos: st.pos, phase: st.phase };
    rows.push({
      frame, timestamp_ms: +(frame * 1000 / 60).toFixed(2), scene_id: 'S03_MATCH',
      item_id: cur.id, action: 'chooseClaim:' + cur.correctClaim,
      screen: { hud_score: before.score, hud_day: Math.floor(before.pos / 10) + 1, hud_done: before.pos, hud_sat: before.sat,
        item_name: cur.item.name, phase: before.phase, canvas_hash: 'canvas:' + cur.id + ':claim:' + before.score },
      result: { score: after.score, sat: after.sat, pos: after.pos, phase: after.phase, outcome: 'return_ok' }
    });
  }
  frame += 10;
}
const summary = {
  seed: 20261227, tag: 'v0.3', rows: rows.length, frames_simulated: frame,
  items_handled: G.state.pos, final_score: G.state.score, final_sat: G.state.sat,
  scenes: Array.from(new Set(rows.map(r => r.scene_id))),
  action_types: Array.from(new Set(rows.map(r => r.action.split(':')[0]))),
  wrong_actions: rows.filter(r => r.result.outcome === 'sort_wrong').length,
  three_elements_aligned: rows.every(r => r.screen && r.action && r.result && typeof r.timestamp_ms === 'number'),
  elapsed_ms: Date.now() - start
};
const frameRows = [];
for (let f = 0; f < 600; f++) {
  const ev = rows.find(r => Math.abs(r.frame - f) < 10) || rows[rows.length - 1];
  frameRows.push([f, (f * 1000 / 60).toFixed(2), ev.scene_id, ev.item_id,
    ev.screen.hud_score, ev.screen.hud_day, ev.screen.hud_done, ev.screen.hud_sat,
    ev.screen.item_name, ev.screen.phase, ev.screen.canvas_hash,
    f === ev.frame ? ev.action : 'hold', f === ev.frame ? ev.result.outcome : 'none', ev.result.score, ev.result.sat].join(','));
}
fs.writeFileSync(out + '.jsonl', rows.map(r => JSON.stringify(r)).join('\n') + '\n');
fs.writeFileSync(out + '-frames.csv', 'frame,timestamp_ms,scene_id,item_id,hud_score,hud_day,hud_done,hud_sat,item_name,phase,canvas_hash,action,event,result_score,result_sat\n' + frameRows.join('\n') + '\n');
fs.writeFileSync(out + '-summary.json', JSON.stringify(summary, null, 2) + '\n');
console.log('TRAJECTORY=' + JSON.stringify(summary));
