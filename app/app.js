// Dukaan Awaaz: voice-first udhaar ledger. No keys, no backend; speech runs in the browser.
const KEY = 'dukaan-awaaz-v1';
const $ = id => document.getElementById(id);
const fmt = n => '₹' + Number(n).toLocaleString('en-IN');
let db = load(), pending = null, fails = 0, rec = null, listening = false;

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || { customers: {}, log: [] }; }
  catch (e) { return { customers: {}, log: [] }; }
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* storage blocked */ } }

// ---- Language helpers: Devanagari keywords -> Roman, spoken numbers -> digits ----
const DEV = {'ने':'ne','जी':'ji','का':'ka','की':'ka','को':'ko','सामान':'saman','लिया':'liya','दिए':'diye','दिये':'diye',
  'दिया':'diye','दी':'diye','बाकी':'baaki','उधार':'udhaar','उधारी':'udhaar','कितना':'kitna','आज':'aaj','बिक्री':'bikri',
  'याद':'yaad','दिला':'dila','हां':'haan','हाँ':'haan','नहीं':'nahi','सही':'sahi','है':'hai','सौ':'sau','हजार':'hazaar',
  'हज़ार':'hazaar','रुपये':'','रुपए':'','जमा':'jama'};
const NUM = {ek:1, do:2, teen:3, char:4, chaar:4, paanch:5, panch:5, chhe:6, saat:7, aath:8, nau:9, das:10, dhai:2.5, dedh:1.5, sawa:1.25};

function normalize(raw) {
  let t = raw.split(/\s+/).map(w => (w in DEV ? DEV[w] : w)).join(' ').toLowerCase();
  t = t.replace(/[,।?!]/g, ' ').replace(/₹|\brs\.?|\brupaye\b|\brupay\b|\brupees\b/g, ' ');
  t = t.replace(/\b(dhai|dedh|sawa|ek|do|teen|chaar|char|paanch|panch|chhe|saat|aath|nau|das)\s*(sau|hazaar|hajar)\b/g,
    (m, a, b) => NUM[a] * (b === 'sau' ? 100 : 1000));
  t = t.replace(/\bsau\b/g, '100').replace(/\b(hazaar|hajar)\b/g, '1000');
  return t.replace(/\s+/g, ' ').trim();
}
const numbers = t => (t.match(/\d+(\.\d+)?/g) || []).map(Number);
const cap = s => s.replace(/(^|\s)\S/g, c => c.toUpperCase());

function getName(t) {
  const m = t.match(/^(.+?)\s+(?:ji\s+)?(ne|ka|ko)\b/);
  return m ? cap(m[1].trim()) : null;
}
function findCustomer(name) {
  const keys = Object.keys(db.customers);
  const exact = keys.filter(k => k.toLowerCase() === name.toLowerCase());
  if (exact.length) return exact;
  return keys.filter(k => k.toLowerCase().startsWith(name.toLowerCase()));
}
function getIntent(t) {
  if (/yaad dila/.test(t)) return 'remind';
  if (/\baaj\b.*(bikri|sale)/.test(t)) return 'summary';
  if (/kitna.*(baaki|baki|udhaar)|(baaki|baki) kitna/.test(t)) return 'query';
  if (/saman|liya|udhaar|udhar|baaki/.test(t)) return 'credit';
  if (/\b(diye|diya|di|jama|paid)\b/.test(t) && /\d/.test(t)) return 'payment';
  return null;
}

// ---- Speaking and feedback ----
function say(msg, speak = true) {
  $('reply').textContent = msg;
  if (speak && 'speechSynthesis' in window) {
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(msg);
      u.lang = 'hi-IN';
      speechSynthesis.speak(u);
    } catch (e) { /* speech output is optional */ }
  }
}
function fail(msg) {
  fails++;
  say(msg || 'Awaaz saaf nahi aayi, dobara boliye.');
  if (fails >= 2) $('fallback').hidden = false;
}

// ---- Core: turn a sentence into an action ----
function handle(raw, confidence) {
  $('heard').textContent = raw ? '“' + raw + '”' : '';
  const t = normalize(raw || '');
  if (!t || (confidence > 0 && confidence < 0.4)) return fail();
  if (pending) {
    if (/\b(haan|ha|yes|sahi|theek|ok)\b/.test(t)) return confirm();
    if (/\b(nahi|no|galat|cancel)\b/.test(t)) { clearPending(); return say('Theek hai, entry cancel. Dobara boliye.'); }
  }
  const intent = getIntent(t);
  if (!intent) return fail('Samajh nahi aaya. Aise boliye: "Ramesh ji ne 450 ka saman liya, 200 diye".');
  fails = 0;
  $('fallback').hidden = true;
  $('wa').hidden = true;
  if (intent === 'summary') return summary();

  const name = getName(t);
  if (!name) return say('Customer ka naam boliye, jaise "Ramesh ji ne ...".');
  const found = findCustomer(name);
  if (found.length > 1) return say(found.join(' ya ') + '?');
  const nums = numbers(t);

  if (intent === 'query') {
    if (!found.length) return say('Is naam ka customer nahi mila.');
    const bal = db.customers[found[0]].balance;
    return say(bal > 0 ? `${found[0]} ka ${fmt(bal)} baaki hai.` : `${found[0]} ka kuch baaki nahi hai.`);
  }
  if (intent === 'remind') {
    if (!found.length) return say('Is naam ka customer nahi mila.');
    const bal = db.customers[found[0]].balance;
    if (bal <= 0) return say(`${found[0]} ka kuch baaki nahi hai.`);
    const text = `Namaste ${found[0]} ji, aapka ${fmt(bal)} baaki hai. Dhanyavaad.`;
    $('wa').href = 'https://wa.me/?text=' + encodeURIComponent(text);
    $('wa').hidden = false;
    return say(`${found[0]} ke liye reminder taiyaar hai. WhatsApp dabaiye.`);
  }
  if (intent === 'payment') {
    if (!found.length) return say(`${name} naya customer hai? Pehle udhaar entry banayein.`);
    if (!nums.length) return say('Kitne rupaye diye? Dobara boliye.');
    return askConfirm({ type: 'payment', name: found[0], amount: nums[0] },
      `${found[0]}: ${fmt(nums[0])} mile`, `${found[0]} ne ${nums[0]} rupaye diye. Sahi hai?`);
  }
  // credit
  const total = nums[0], paid = nums[1] || 0;
  if (!total) return say('Total kitna tha? Dobara boliye.');
  if (paid > total) return say('Diye hue paise total se zyada hain. Kitna total tha?');
  const who = found[0] || name;
  askConfirm({ type: 'credit', name: who, total, paid },
    `${who}: total ${fmt(total)}, diye ${fmt(paid)}, baaki ${fmt(total - paid)}`,
    `${who}, total ${total} rupaye, ${paid} diye, ${total - paid} baaki. Sahi hai?`);
}

function askConfirm(p, cardText, spoken) {
  pending = p;
  $('cardtext').textContent = cardText;
  $('card').hidden = false;
  say(spoken);
}
function clearPending() { pending = null; $('card').hidden = true; }

function confirm() {
  if (!pending) return;
  const p = pending;
  const c = db.customers[p.name] || (db.customers[p.name] = { balance: 0 });
  const entry = { ts: Date.now(), type: p.type, name: p.name };
  if (p.type === 'credit') {
    c.balance += p.total - p.paid;
    Object.assign(entry, { total: p.total, paid: p.paid, due: p.total - p.paid });
  } else {
    c.balance = Math.max(0, c.balance - p.amount);
    entry.amount = p.amount;
  }
  db.log.push(entry);
  save();
  clearPending();
  render();
  say(`Entry save ho gayi. ${p.name} ka ${fmt(c.balance)} baaki hai.`);
}

// ---- Daily summary and rendering ----
function todayStats() {
  const day = new Date().toDateString();
  const s = { sales: 0, collected: 0, newCredit: 0 };
  db.log.filter(e => new Date(e.ts).toDateString() === day).forEach(e => {
    if (e.type === 'credit') { s.sales += e.total; s.collected += e.paid; s.newCredit += e.due; }
    else s.collected += e.amount;
  });
  return s;
}
function summary() {
  const s = todayStats();
  show('today');
  say(`Aaj ki bikri ${fmt(s.sales)}, ${fmt(s.collected)} mile, ${fmt(s.newCredit)} naya udhaar.`);
}
function render() {
  const names = Object.keys(db.customers).sort((a, b) => db.customers[b].balance - db.customers[a].balance);
  $('ledger').innerHTML = names.length ? names.map(n => {
    const b = db.customers[n].balance;
    return `<div class="row"><span>${esc(n)}</span><span class="${b > 0 ? 'due' : 'clear'}">${b > 0 ? fmt(b) + ' baaki' : 'Clear'}</span></div>`;
  }).join('') : '<p class="empty">Abhi koi entry nahi. Mic dabakar pehli entry boliye.</p>';
  const s = todayStats();
  $('today').innerHTML = `<div class="row"><span>Aaj ki bikri</span><b>${fmt(s.sales)}</b></div>
    <div class="row"><span>Aaj mile</span><b class="clear">${fmt(s.collected)}</b></div>
    <div class="row"><span>Naya udhaar</span><b class="due">${fmt(s.newCredit)}</b></div>`;
}
const esc = s => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function show(tab) {
  $('ledger').hidden = tab !== 'ledger';
  $('today').hidden = tab !== 'today';
  $('t1').classList.toggle('on', tab === 'ledger');
  $('t2').classList.toggle('on', tab === 'today');
}
function seed() {
  const now = Date.now();
  db = { customers: { Ramesh: { balance: 250 }, Sharma: { balance: 1250 }, Sunita: { balance: 0 } },
    log: [{ ts: now, type: 'credit', name: 'Ramesh', total: 450, paid: 200, due: 250 },
          { ts: now, type: 'payment', name: 'Sunita', amount: 300 }] };
  save(); render(); say('Demo data bhar diya.', false);
}

// ---- Microphone ----
function toggleMic() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return say('Is browser mein mic support nahi hai. Chrome use karein ya neeche likhiye.', false);
  if (listening) return rec.stop();
  rec = new SR();
  rec.lang = 'hi-IN';
  rec.interimResults = false;
  rec.onstart = () => { listening = true; $('mic').classList.add('on'); $('status').textContent = 'Sun raha hoon…'; };
  rec.onresult = e => handle(e.results[0][0].transcript, e.results[0][0].confidence);
  rec.onerror = e => fail(e.error === 'not-allowed' ? 'Mic ki permission dein.' : 'Awaaz saaf nahi aayi, dobara boliye.');
  rec.onend = () => { listening = false; $('mic').classList.remove('on'); $('status').textContent = 'Mic dabakar boliye'; };
  rec.start();
}

$('mic').onclick = toggleMic;
$('yes').onclick = confirm;
$('no').onclick = () => { clearPending(); say('Theek hai, entry cancel.', false); };
$('t1').onclick = () => show('ledger');
$('t2').onclick = () => show('today');
$('seed').onclick = seed;
$('typed').onsubmit = e => { e.preventDefault(); handle($('typebox').value); $('typebox').value = ''; };
$('fallback').onsubmit = e => {
  e.preventDefault();
  const total = Number($('ftotal').value), paid = Number($('fpaid').value || 0);
  if (paid > total) return say('Diye hue paise total se zyada hain.', false);
  pending = { type: 'credit', name: cap($('fname').value.trim()), total, paid };
  confirm();
  $('fallback').reset();
  $('fallback').hidden = true;
  fails = 0;
};
render();
