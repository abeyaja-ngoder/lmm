(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const LOCALES = { USD:'en-US', EUR:'de-DE', GBP:'en-GB', IDR:'id-ID', INR:'en-IN',
                    AUD:'en-AU', CAD:'en-CA', PHP:'en-PH', MYR:'ms-MY', SGD:'en-SG' };

  let currency = 'USD';
  try { currency = localStorage.getItem('it_currency') || 'USD'; } catch (e) {}

  /* ---------- Helpers ---------- */
  function money(v) {
    const dec = currency === 'IDR' ? 0 : 2;
    return new Intl.NumberFormat(LOCALES[currency] || 'en-US', {
      style: 'currency', currency, minimumFractionDigits: dec, maximumFractionDigits: dec
    }).format(isFinite(v) ? v : 0);
  }
  const pct = (v, d = 2) => (v * 100).toFixed(d) + '%';
  const num = (id) => { const v = parseFloat($(id).value); return isFinite(v) && v >= 0 ? v : 0; };

  function stats(items) {
    return '<dl class="stats">' + items.map(([k, v, hl]) =>
      `<div class="stat${hl ? ' hl' : ''}"><dt>${k}</dt><dd>${v}</dd></div>`).join('') + '</dl>';
  }
  function table(title, headers, rows, bestIndex) {
    return `<div class="card table-card"><h3>${title}</h3><div class="table-wrap"><table class="data">
      <thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
      <tbody>${rows.map((r, i) => `<tr${i === bestIndex ? ' class="best"' : ''}>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
      </table></div></div>`;
  }

  /* ---------- Tabs ---------- */
  function openTab(name) {
    if (!$(name) || !$(name).classList.contains('tab-panel')) return;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === name));
  }
  document.querySelectorAll('.tab-btn').forEach(btn =>
    btn.addEventListener('click', () => openTab(btn.dataset.tab)));
  document.querySelectorAll('[data-goto]').forEach(a =>
    a.addEventListener('click', (e) => {
      e.preventDefault();
      openTab(a.dataset.goto);
      $('calculators').scrollIntoView({ behavior: 'smooth' });
    }));
  if (location.hash) openTab(location.hash.slice(1));

  /* ---------- 1. Simple Interest ---------- */
  function calcSimple() {
    const P = num('si-p'), r = num('si-r') / 100, t = num('si-t'), u = $('si-unit').value;
    const years = u === 'months' ? t / 12 : u === 'days' ? t / 365 : t;
    const I = P * r * years;
    $('r-simple').innerHTML = stats([
      ['Total Amount (A)', money(P + I), true],
      ['Interest Earned (I)', money(I)],
      ['Principal (P)', money(P)],
      ['Time in Years', years.toFixed(4)],
      ['Interest per Year', money(P * r)]
    ]) + `<p class="formula">I = ${money(P)} × ${(r * 100).toFixed(2)}% × ${years.toFixed(4)} = <b>${money(I)}</b></p>`;
  }

  /* ---------- 2. Compound Interest ---------- */
  function calcCompound() {
    const P = num('ci-p'), r = num('ci-r') / 100, t = Math.min(num('ci-t'), 100);
    const nv = $('ci-n').value, pmt = num('ci-pmt');
    const cont = nv === 'cont', n = cont ? 0 : +nv;

    const monthlyRate = cont ? Math.exp(r / 12) - 1 : Math.pow(1 + r / n, n / 12) - 1;
    const ear = cont ? Math.exp(r) - 1 : Math.pow(1 + r / n, n) - 1;
    const lumpOnly = cont ? P * Math.exp(r * t) : P * Math.pow(1 + r / n, n * t);

    const months = Math.round(t * 12);
    let bal = P, contrib = P;
    const rows = [];
    for (let m = 1; m <= months; m++) {
      bal = bal * (1 + monthlyRate) + pmt;
      contrib += pmt;
      if (m % 12 === 0 || m === months) {
        rows.push([(m / 12).toFixed(m % 12 ? 1 : 0), money(contrib), money(bal - contrib), money(bal)]);
      }
    }
    const interest = bal - contrib;

    $('r-compound').innerHTML = stats([
      ['Future Value', money(bal), true],
      ['Total Contributions', money(contrib)],
      ['Total Interest Earned', money(interest)],
      ['Effective Annual Yield', pct(ear, 3)],
      ['Lump Sum Only (no contributions)', money(lumpOnly)]
    ]) + `<p class="formula">${cont
      ? `A = ${money(P)} × e<sup>${r.toFixed(4)} × ${t}</sup> = <b>${money(lumpOnly)}</b>`
      : `A = ${money(P)} × (1 + ${r.toFixed(4)}/${n})<sup>${n} × ${t}</sup> = <b>${money(lumpOnly)}</b>`}</p>
      ${interest > 0 && contrib > 0 ? `<p class="tip">💡 Interest makes up <b>${pct(interest / bal, 1)}</b> of your final balance. That is compounding at work.</p>` : ''}`;

    $('t-compound').innerHTML = rows.length
      ? table('Year-by-Year Growth', ['Year', 'Total Contributed', 'Total Interest', 'Balance'], rows)
      : '';
  }

  /* ---------- 3. Loan Simulation ---------- */
  function schedule(P, rAnnual, n, method) {
    const i = rAnnual / 12;
    const ann = i === 0 ? P / n : P * i / (1 - Math.pow(1 + i, -n));
    let bal = P, totI = 0;
    const rows = [];
    for (let k = 1; k <= n; k++) {
      let interest, principal;
      if (method === 'flat')          { interest = P * i;   principal = P / n; }
      else if (method === 'effective'){ interest = bal * i; principal = P / n; }
      else                            { interest = bal * i; principal = ann - interest; }
      if (k === n) principal = bal;
      bal -= principal;
      totI += interest;
      rows.push({ k, pay: principal + interest, principal, interest, bal: Math.max(bal, 0) });
    }
    return { rows, totI, first: rows[0].pay, last: rows[rows.length - 1].pay };
  }

  // Effective annual rate equivalent to a flat rate (bisection)
  function flatToEffective(P, rAnnual, n) {
    if (rAnnual === 0 || P === 0) return 0;
    const target = (P + P * rAnnual / 12 * n) / n;
    let lo = 0, hi = 1;
    for (let k = 0; k < 100; k++) {
      const mid = (lo + hi) / 2;
      const pay = P * mid / (1 - Math.pow(1 + mid, -n));
      if (pay > target) hi = mid; else lo = mid;
    }
    return ((lo + hi) / 2) * 12;
  }

  const METHOD_NAMES = { annuity: 'Annuity', effective: 'Effective', flat: 'Flat' };

  function calcLoan() {
    const P = num('ln-p'), r = num('ln-r') / 100;
    const n = Math.max(1, Math.min(480, Math.round(num('ln-n')) || 1));
    const m = $('ln-m').value;
    const s = schedule(P, r, n, m);
    const eff = flatToEffective(P, r, n);

    let formula = '';
    if (m === 'annuity') formula = `PMT = P × i / (1 − (1+i)<sup>−n</sup>) with i = ${(r * 100).toFixed(2)}%/12, n = ${n}`;
    if (m === 'effective') formula = `Principal/month = ${money(P / n)}; Interest = Remaining Balance × ${(r * 100).toFixed(2)}%/12`;
    if (m === 'flat') formula = `Interest/month = ${money(P)} × ${(r * 100).toFixed(2)}% / 12 = ${money(P * r / 12)}`;

    $('r-loan').innerHTML = stats([
      [m === 'effective' ? 'First Monthly Payment' : 'Monthly Payment', money(s.first), true],
      ['Last Payment', money(s.last)],
      ['Total Interest', money(s.totI)],
      ['Total Paid', money(P + s.totI)],
      ['Interest / Loan', pct(P ? s.totI / P : 0, 1)]
    ]) + `<p class="formula">${formula}</p>` +
      (m === 'flat' && r > 0
        ? `<p class="tip">⚠️ A <b>${(r * 100).toFixed(2)}% flat</b> rate equals about <b>${(eff * 100).toFixed(2)}% effective</b> per year. Use this number to compare with other lenders.</p>`
        : '');

    // Comparison
    const methods = ['flat', 'effective', 'annuity'];
    const all = methods.map(k => schedule(P, r, n, k));
    let best = 0;
    all.forEach((x, i) => { if (x.totI < all[best].totI) best = i; });
    $('cmp-loan').innerHTML = table('Method Comparison (same rate & tenor)',
      ['Method', 'First Payment', 'Last Payment', 'Total Interest', 'Total Paid'],
      all.map((x, i) => [METHOD_NAMES[methods[i]], money(x.first), money(x.last), money(x.totI), money(P + x.totI)]),
      best);

    $('t-loan').innerHTML = table(`Amortization Schedule (${METHOD_NAMES[m]})`,
      ['Month', 'Payment', 'Principal', 'Interest', 'Remaining Balance'],
      s.rows.map(x => [x.k, money(x.pay), money(x.principal), money(x.interest), money(x.bal)]));
  }

  /* ---------- 4. Time Deposit ---------- */
  function calcDeposit() {
    const P = num('dp-p'), r = num('dp-r') / 100, m = +$('dp-m').value;
    const tax = Math.min(num('dp-tax'), 100) / 100;
    const gross = P * r * m / 12, taxAmt = gross * tax, net = gross - taxAmt;
    $('r-deposit').innerHTML = stats([
      ['Final Balance', money(P + net), true],
      ['Gross Interest', money(gross)],
      ['Tax Deducted', money(taxAmt)],
      ['Net Interest', money(net)],
      ['Net Rate per Year', pct(r * (1 - tax))]
    ]) + `<p class="formula">${money(P)} × ${(r * 100).toFixed(2)}% × ${m}/12 × (1 − ${(tax * 100).toFixed(0)}%) = <b>${money(net)}</b></p>`;
  }

  /* ---------- 5. APR ↔ APY + Rule of 72 ---------- */
  function calcRate() {
    const dir = $('rc-dir').value, v = num('rc-v') / 100, n = +$('rc-n').value;
    let apr, apy;
    if (dir === 'apr2apy') { apr = v; apy = Math.pow(1 + v / n, n) - 1; }
    else { apy = v; apr = n * (Math.pow(1 + v, 1 / n) - 1); }
    const r72 = apy > 0 ? 72 / (apy * 100) : Infinity;
    const exact = apy > 0 ? Math.log(2) / Math.log(1 + apy) : Infinity;
    $('r-rate').innerHTML = stats([
      [dir === 'apr2apy' ? 'APY (Effective Yield)' : 'APR (Nominal Rate)', pct(dir === 'apr2apy' ? apy : apr, 3), true],
      ['APR', pct(apr, 3)],
      ['APY', pct(apy, 3)],
      ['Doubling Time (Rule of 72)', isFinite(r72) ? r72.toFixed(2) + ' yrs' : '–'],
      ['Doubling Time (Exact)', isFinite(exact) ? exact.toFixed(2) + ' yrs' : '–']
    ]) + `<p class="formula">${dir === 'apr2apy'
      ? `APY = (1 + ${apr.toFixed(4)}/${n})<sup>${n}</sup> − 1 = <b>${pct(apy, 3)}</b>`
      : `APR = ${n} × [(1 + ${apy.toFixed(4)})<sup>1/${n}</sup> − 1] = <b>${pct(apr, 3)}</b>`}</p>`;
  }

  /* ---------- Wiring ---------- */
  const calcs = {
    'f-simple': calcSimple, 'f-compound': calcCompound, 'f-loan': calcLoan,
    'f-deposit': calcDeposit, 'f-rate': calcRate
  };
  Object.entries(calcs).forEach(([formId, fn]) => {
    const f = $(formId);
    f.addEventListener('submit', (e) => { e.preventDefault(); fn(); });
    f.addEventListener('input', fn);
    f.addEventListener('change', fn);
  });
  const runAll = () => Object.values(calcs).forEach(fn => fn());

  const sel = $('currency');
  sel.value = currency;
  sel.addEventListener('change', () => {
    currency = sel.value;
    try { localStorage.setItem('it_currency', currency); } catch (e) {}
    runAll();
  });

  $('year').textContent = new Date().getFullYear();
  runAll();
})();
