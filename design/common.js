// デザイン見本の共通部品（見本専用。本サイトのコードとは別）
(function(){
const T = window.TD;
const NAT = { mondstadt:['モンド','#4f9d6a'], liyue:['璃月','#c8962a'], inazuma:['稲妻','#8a5cc2'], sumeru:['スメール','#2f9c8f'], fontaine:['フォンテーヌ','#3a78c4'], natlan:['ナタ','#c4483a'], snezhnaya:['スネージナヤ','#5aa9c8'], khaenriah:['カーンルイア','#6b6b6b'], 'nod-krai':['ナド・クライ','#7a8a9a'], remuria:['レムリア','#8f7ad0'] };
const CERT = { '公式明記':['#2f6b4f','公式'], '複数資料で確認':['#1f5d7a','複数'], '整理・解釈':['#a0681a','解釈'], '諸説あり':['#8a3d6b','諸説'], '不明':['#6f6f6f','不明'] };
const TYPE = { person:'人物', event:'出来事', polity:'国家・文明', group:'組織', place:'場所', concept:'概念', object:'物', species:'種族' };
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (m) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' })[m]);
const E = (id) => T.ents[id], Cl = (id) => T.cl[id];
const sentence = (c) => c.t ?? (c.s ? `${E(c.s)?.n} は ${E(c.o)?.n ?? c.o} の「${c.pl}」${c.ro ? '（' + c.ro + '）' : ''}` : '');
const rels = (id) => { const e = E(id); const out = [];
  for (const x of e.c) { const c = Cl(x); if (c.k === 'relation' && E(c.o)) out.push({ to: c.o, label: c.pl, ce: c.ce, cid: c.id }); }
  for (const x of e.in || []) { const c = Cl(x); if (c && E(c.s)) out.push({ to: c.s, label: c.inv, ce: c.ce, cid: c.id }); }
  return out; };
const natColor = (n) => (NAT[n] || [null, '#9a9080'])[1];
const route = (fn) => { const go = () => { const h = location.hash.slice(1) || '/'; const parts = h.split('/').filter(Boolean); fn(parts); window.scrollTo(0, 0); }; addEventListener('hashchange', go); go(); };
window.M = { T, NAT, CERT, TYPE, esc, E, Cl, sentence, rels, natColor, route };
})();
