/* تشغيل الموقع. مش محتاج تعدل هنا: المنتجات من لوحة التحكم والأرقام في config.js */
(() => {
  'use strict';

  const $ = s => document.querySelector(s);
  const all = s => [...document.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const text = v => (v === undefined || v === null ? '' : String(v)).trim();
  const icon = n => `<svg aria-hidden="true"><use href="#${n}"/></svg>`;
  const cfg = typeof CONFIG === 'undefined' ? {} : CONFIG;

  /* ---------- المنتجات ---------- */
  const broken = typeof PRODUCTS === 'undefined';
  const shown = (broken ? [] : PRODUCTS).filter(p => p && p.active === true && text(p.name));
  // المنتج الجديد يظهر جنب منتجات قسمه
  const order0 = [...new Set(shown.map(p => text(p.category)))];
  const products = shown
    .sort((a, b) => order0.indexOf(text(a.category)) - order0.indexOf(text(b.category)))
    .map((p, i) => ({
      i,
      name: text(p.name),
      brand: text(p.brand),
      model: text(p.model),
      category: text(p.category) || 'منتجات تانية',
      sizes: [].concat(p.sizes || []).map(text).filter(Boolean),
      image: text(p.image).split('/').pop()
    }));
  products.forEach(p => { p.id = [p.name, p.brand, p.model].join('|'); });
  const byId = id => products.find(p => p.id === id);
  const fullName = p => [p.name, p.brand, p.model].filter(Boolean).join(' ');

  // الرسمة اللي بتظهر لو مفيش صورة، حسب اسم المنتج
  const DRAWINGS = [
    [/ضغط(?!ة)/, 'bp'], [/ماسك.*بخار/, 'mask'], [/بخار|نيبولايزر/, 'neb'],
    [/شرائط|شكاك|سكر/, 'glu'], [/أكسجين|اكسجين/, 'oxy'], [/عن بعد/, 'ir'], [/ترمومتر/, 'thermo'],
    [/سرنج|كانيولا/, 'syringe'], [/محاليل|محلول/, 'drip'], [/جوانتي/, 'glove'], [/كمام|ماسك/, 'mask'],
    [/غيار|بلاستر|لاصق/, 'patch'], [/شاش|قطن|أربطة|رباط/, 'roll'],
    [/برمنجنات|زيت|كحول|محلول|جلسرين|بيتادين|صبغة/, 'bottle'], [/دعامة|حزام|حمالة|ركبة/, 'brace']
  ];
  const drawing = p => (DRAWINGS.find(([re]) => re.test(p.name)) || [0, 'box'])[1];

  // بحث يتجاهل الهمزات والتاء المربوطة والمسافات والشرط
  const norm = s => s.toLowerCase()
    .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
    .replace(/[\u064b-\u0652\u0640]/g, '').replace(/[\s\-.]+/g, '');

  /* ---------- الطلب ---------- */
  const KEY = 'cura-order';
  let order = [];
  let category = '';
  const picked = {};
  try {
    order = (JSON.parse(localStorage.getItem(KEY)) || []).filter(o => {
      const p = byId(o.id);
      return p && o.q > 0 && (p.sizes.length ? p.sizes.includes(o.size) : !o.size);
    });
  } catch (e) { order = []; }

  const sizeOf = p => p.sizes.length ? (picked[p.id] || p.sizes[0]) : '';
  const wa = msg => `https://wa.me/${text(cfg.whatsapp)}?text=${encodeURIComponent(msg)}`;

  function message() {
    // \u200f بيخلي الكمية تظهر في مكانها الصح جنب الموديل الإنجليزي
    const lines = order.map(o => `- ${fullName(byId(o.id))}${o.size ? ' ' + o.size : ''}\u200f × ${o.q}`);
    return ['السلام عليكم، عايز أطلب:', ...(lines.length ? lines : ['- ']),
      'اسم الصيدلية/العيادة:', 'المنطقة:'].join('\n');
  }

  function change(id, size, by) {
    let o = order.find(x => x.id === id && x.size === size);
    if (!o) { o = { id, size, q: 0 }; order.push(o); }
    o.q = Math.min(999, o.q + by);
    if (o.q < 1) order = order.filter(x => x !== o);
    try { localStorage.setItem(KEY, JSON.stringify(order)); } catch (e) { /* من غير حفظ */ }
    sync();
  }

  /* ---------- العرض ---------- */
  const qty = o => `<div class="qty"><button data-a="up" aria-label="زوّد">${icon('plus')}</button><b aria-live="polite">${o.q}</b><button data-a="down" aria-label="قلّل">${icon('minus')}</button></div>`;
  const brandLine = p => p.brand || p.model
    ? `<div class="model"><span dir="auto">${esc(p.brand)} <i>${esc(p.model)}</i></span></div>` : '';

  function card(p) {
    const size = sizeOf(p);
    const o = order.find(x => x.id === p.id && x.size === size);
    const img = p.image ? `<img src="images/${encodeURIComponent(p.image)}" alt="${esc(fullName(p))}" width="560" height="560" loading="lazy" onerror="this.remove()">` : '';
    const sizes = p.sizes.length ? `<div class="sizes" role="group" aria-label="المقاس">${p.sizes.map((z, i) => `<button data-a="size${i}" aria-pressed="${z === size}">${esc(z)}</button>`).join('')}</div>` : '';
    return `<div class="pic">${icon(drawing(p))}${img}</div><div class="info"><h3>${esc(p.name)}</h3>${brandLine(p)}${sizes}<div class="act">${o ? qty(o) : `<button class="btn" data-a="add">${icon('plus')}أضف للطلب</button>`}</div></div>`;
  }

  function grid() {
    const q = norm($('#q').value);
    const list = products.filter(p => (!category || p.category === category) && norm(fullName(p) + p.category).includes(q));
    $('#grid').innerHTML = list.map(p => `<li data-i="${p.i}">${card(p)}</li>`).join('');
    $('#none').hidden = list.length > 0;
    if (broken) $('#none').textContent = 'المنتجات مش ظاهرة دلوقتي. ابعتلنا طلبك على الواتساب.';
  }

  function categories() {
    const list = ['', ...new Set(products.map(p => p.category))];
    $('#cats').innerHTML = list.map(c => `<button data-c="${esc(c)}" aria-pressed="${c === category}">${esc(c || 'الكل')}</button>`).join('');
  }

  function sync() {
    const n = order.length;
    const link = wa(message());
    all('.wa').forEach(a => {
      a.href = link;
      a.querySelector('.t').textContent = n ? 'ابعت الطلب' : (a.dataset.label || 'واتساب');
      const badge = a.querySelector('.n');
      badge.hidden = !n;
      badge.textContent = n;
    });
    $('#send').href = link;
    $('#items').innerHTML = order.map((o, i) => {
      const p = byId(o.id);
      return `<li data-o="${i}"><h3>${esc(p.name)}${o.size ? ' - ' + esc(o.size) : ''}</h3>${brandLine(p)}<div class="row">${qty(o)}<button class="del" data-a="del">${icon('bin')}امسح</button></div></li>`;
    }).join('');
    if (!n && $('#dlg').open) $('#dlg').close();
  }

  function contact() {
    const phone = text(cfg.phone);
    const tel = 'tel:' + (phone.startsWith('0') ? '+2' + phone : phone);
    all('.tel').forEach(a => { a.href = tel; });
    const map = (address, link) => text(link) || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address);
    const rows = [
      ['wa', 'واتساب', phone, wa('السلام عليكم'), true],
      ['tel', 'تليفون', phone, tel, true],
      ['pin', 'المخزن', text(cfg.warehouse), map(text(cfg.warehouse), cfg.warehouseMap)],
      ['pin', 'المكتب', text(cfg.office), map(text(cfg.office), cfg.officeMap)],
      ['fb', 'فيسبوك', text(cfg.facebook) && 'CURA Medical Supplies', text(cfg.facebook), true],
      ['clock', 'المواعيد', text(cfg.hours), '']
    ].filter(r => r[2]);
    $('#links').innerHTML = rows.map(([ic, title, value, href, ltr]) => {
      const body = `${icon(ic)}<span><b>${title}</b><span${ltr ? ' dir="ltr"' : ''}>${esc(value)}</span></span>`;
      if (!href) return `<div>${body}</div>`;
      return `<a href="${esc(href)}"${href.startsWith('tel:') ? '' : ' target="_blank" rel="noopener"'}>${body}</a>`;
    }).join('');
  }

  /* ---------- الأزرار ---------- */
  $('#grid').addEventListener('click', e => {
    const b = e.target.closest('[data-a]');
    if (!b) return;
    const li = b.closest('li'), p = products[li.dataset.i], a = b.dataset.a;
    if (a.startsWith('size')) picked[p.id] = p.sizes[a.slice(4)];
    else change(p.id, sizeOf(p), a === 'down' ? -1 : 1);
    li.innerHTML = card(p);
    (li.querySelector(`[data-a="${a === 'add' ? 'up' : a}"]`) || li.querySelector('[data-a=add]')).focus({ preventScroll: true });
  });

  $('#items').addEventListener('click', e => {
    const b = e.target.closest('[data-a]');
    if (!b) return;
    const i = +b.closest('li').dataset.o, o = order[i], a = b.dataset.a;
    change(o.id, o.size, a === 'up' ? 1 : a === 'down' ? -1 : -o.q);
    grid();
    const next = $(`#items [data-o="${Math.min(i, order.length - 1)}"] [data-a="${a}"]`);
    if (next) next.focus();
  });

  $('#cats').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    category = b.dataset.c;
    all('#cats button').forEach(x => x.setAttribute('aria-pressed', x === b));
    grid();
  });

  $('#q').addEventListener('input', grid);
  // فيه منتجات في الطلب؟ افتح المراجعة الأول. مفيش؟ افتح الواتساب على طول
  all('.wa').forEach(a => a.addEventListener('click', e => {
    if (order.length) { e.preventDefault(); $('#dlg').showModal(); }
  }));
  $('#shut').addEventListener('click', () => $('#dlg').close());
  $('#dlg').addEventListener('click', e => { if (e.target === $('#dlg')) $('#dlg').close(); });
  $('#ask').href = wa('السلام عليكم، محتاج منتج مش لاقيه على الموقع:\n');

  contact();
  categories();
  grid();
  sync();
})();
