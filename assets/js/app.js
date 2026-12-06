/* =========================================================
   Sabor no Detalhe — Chef Pollyanna Sobral Serrano
   ---------------------------------------------------------
   CONFIGURAÇÃO — troque os itens marcados como PENDENTE
   ========================================================= */
const CONFIG = {
  whatsapp: '5500000000000',        // PENDENTE: DDI + DDD + número, só dígitos
  taxaEntrega: 10,                  // PENDENTE: taxa de entrega na região (R$)
  precosIlustrativos: true,         // PENDENTE: mude para false quando os preços forem reais
  instagram: 'https://www.instagram.com/sabor_no_detalhe/',
};

const IMG = 'assets/img/';

/* ---------- produtos (fonte única para loja + cardápio) ---------- */
// preco/peso: PENDENTE — valores ilustrativos até a Chef confirmar
const PRODUCTS = [
  { id:'spaghetti', cat:'longas', menu:'Massas Longas', name:'Spaghetti Tradicional', desc:'Sêmola e ovos, cortado no ponto para segurar o molho.', img:'post-6-Cr3un8yOzrO', alt:'post-11-CnAc4ruPVKA', peso:'500 g · 4 porções', coz:'3–4 min', preco:28, tags:['v'], disp:'pe' },
  { id:'fett-cenoura', cat:'longas', menu:'Massas Longas', name:'Fettuccine Cenoura & Açafrão', desc:'Cor dourada natural de cenoura com açafrão.', img:'destaque-4', alt:'destaque-9', peso:'500 g · 4 porções', coz:'3 min', preco:32, tags:['v'], disp:'pe' },
  { id:'pappardelle-beterraba', cat:'longas', menu:'Massas Longas', name:'Pappardelle de Beterraba', desc:'Fitas largas rosadas, cor 100% da beterraba.', img:'post-7-Cr3s28bufDL', alt:'destaque-9', peso:'500 g · 4 porções', coz:'3 min', preco:32, tags:['v'], disp:'se' },
  { id:'tricolore', cat:'longas', menu:'Massas Longas', name:'Tagliatelle Tricolore', desc:'Espinafre, beterraba e cenoura com açafrão no mesmo ninho.', img:'destaque-9', alt:'post-12-CmjOHpluILm', peso:'500 g · 4 porções', coz:'3 min', preco:34, tags:['v'], disp:'se' },
  { id:'nhoque', cat:'curtas', menu:'Nhoques', name:'Nhoque de Batata', desc:'Leve, macio, cortado à mão. O queridinho da casa.', img:'destaque-3', alt:'post-10-Cn_9cSCOvCS', peso:'500 g · 3 porções', coz:'até boiar', preco:30, tags:['v'], disp:'pe' },
  { id:'rav-espinafre', cat:'recheadas', menu:'Massas Recheadas', name:'Ravioli Verde de Espinafre', desc:'Massa de espinafre com recheio cremoso de queijos.', img:'post-5-Cr3wQrjulrA', alt:'post-3-Cr8KhPXOhFH', peso:'400 g · 20 un.', coz:'4–5 min', preco:42, tags:['v'], disp:'se' },
  { id:'rav-brie', cat:'recheadas', menu:'Massas Recheadas', name:'Ravioli de Brie com Damasco', desc:'O agridoce que virou assinatura: brie derretido e damasco.', img:'destaque-1', alt:'post-3-Cr8KhPXOhFH', peso:'400 g · 20 un.', coz:'4–5 min', preco:48, tags:['v'], disp:'se' },
  { id:'rav-tradicional', cat:'recheadas', menu:'Massas Recheadas', name:'Ravioli Tradicional', desc:'Massa amarela de gema, fechada à mão, borda rendada.', img:'destaque-5', alt:'post-3-Cr8KhPXOhFH', peso:'400 g · 20 un.', coz:'4–5 min', preco:40, tags:['v'], disp:'pe' },
  { id:'sugo', cat:'molhos', menu:'Molhos Artesanais', name:'Molho de Tomate Artesanal', desc:'Tomates maduros, azeite e manjericão. Sem conservantes.', img:'destaque-2', alt:'post-8-CoInx2NvWWz', peso:'pote 500 ml', coz:'aquecer 5 min', preco:24, tags:['v','sl'], disp:'pe' },
  { id:'pesto', cat:'molhos', menu:'Molhos Artesanais', name:'Pesto Caseiro', desc:'Manjericão fresco, castanhas, parmesão e azeite.', img:'destaque-10', alt:'destaque-9', peso:'pote 200 ml', coz:'não vai ao fogo', preco:26, tags:['v'], disp:'pe' },
  { id:'kit-jantar', cat:'kits', menu:'Kits & Encomendas', name:'Kit Jantar a Dois', desc:'1 massa longa + 1 molho artesanal à escolha.', img:'post-4-Cr32yIOvNaW', alt:'post-6-Cr3un8yOzrO', peso:'2–3 porções', coz:'15 min de mesa posta', preco:49, tags:[], disp:'pe' },
  { id:'kit-presente', cat:'kits', menu:'Kits & Encomendas', name:'Kit Presente da Chef', desc:'Seleção de massas e molho em embalagem para presentear.', img:'post-12-CmjOHpluILm', alt:'post-4-Cr32yIOvNaW', peso:'sob consulta', coz:'—', preco:89, tags:[], disp:'se' },
];

/* ---------- receitas ---------- */
const RECIPES = [
  { id:'ravioli-sugo', name:'Ravioli ao Sugo da Nonna', img:'post-3-Cr8KhPXOhFH', thumb:'destaque-5', tempo:'15 min', nivel:'Fácil', porcoes:'2 pessoas',
    ing:['400 g de Ravioli Tradicional','1 pote de Molho de Tomate Artesanal','2 col. (sopa) de azeite','1 dente de alho','Folhas de manjericão','Parmesão ralado a gosto','Sal grosso para a água'],
    kit:['rav-tradicional','sugo'],
    steps:['Ferva 3 litros de água com 1 colher (sopa) de sal grosso.','Em uma frigideira, doure o alho no azeite e junte o molho. Deixe apurar 5 min.','Cozinhe o ravioli em fervura branda por 4–5 min — ele está pronto quando boiar e a borda ficar macia.','Transfira com escumadeira direto para o molho e adicione 1 concha da água do cozimento.','Mexa a frigideira por 1 min, finalize com manjericão e parmesão.'],
    tip:'Fervura branda: água borbulhando forte pode abrir o ravioli. A água do cozimento tem amido — é ela que deixa o molho brilhante e envolvente.' },
  { id:'fettuccine-pesto', name:'Fettuccine Dourado ao Pesto', img:'destaque-4', thumb:'destaque-10', tempo:'10 min', nivel:'Fácil', porcoes:'3 pessoas',
    ing:['500 g de Fettuccine Cenoura & Açafrão','1 pote de Pesto Caseiro','Raspas de 1 limão-siciliano','Tomatinhos-cereja','Parmesão em lascas'],
    kit:['fett-cenoura','pesto'],
    steps:['Cozinhe o fettuccine em água fervente salgada por 3 min.','Reserve 1 xícara da água do cozimento antes de escorrer.','Em uma tigela morna, misture o pesto com 3 colheres da água reservada.','Junte a massa e mexa até virar um creme verde que envolve cada fita.','Finalize com raspas de limão, tomatinhos e parmesão.'],
    tip:'Pesto nunca vai ao fogo: o calor escurece o manjericão. Emulsione com a água do cozimento fora do fogo.' },
  { id:'nhoque-manteiga', name:'Nhoque na Manteiga & Sálvia', img:'destaque-3', thumb:'destaque-3', tempo:'12 min', nivel:'Médio', porcoes:'3 pessoas',
    ing:['500 g de Nhoque de Batata','80 g de manteiga','8 folhas de sálvia','Parmesão ralado','Pimenta-do-reino moída na hora'],
    kit:['nhoque','sugo'],
    steps:['Leve uma panela larga de água salgada à fervura.','Coloque o nhoque aos poucos; retire assim que subir à superfície.','Em uma frigideira, derreta a manteiga com a sálvia até ficar levemente dourada (cor de avelã).','Junte o nhoque e salteie 1 min para dourar levemente.','Sirva com parmesão e pimenta. Quer vermelho? Troque a manteiga pelo molho de tomate.'],
    tip:'Nhoque fresco cozinha rápido: tirou da água assim que boiou, está no ponto. Passar disso deixa ele pesado.' },
];

/* ---------- cursos ---------- */
const COURSES = [
  { name:'Massa Fresca do Zero', mode:'Presencial', level:'Iniciante', img:'post-1-Chf2SxvO2s_',
    learn:['Proporção de farinha, sêmola e ovos','Sovar, descansar e abrir a massa','Cortes: tagliatelle, pappardelle e spaghetti'], bonus:'Bônus: apostila de receitas + molho de tomate da Chef' },
  { name:'Massas Recheadas', mode:'Presencial ou online', level:'Intermediário', img:'post-5-Cr3wQrjulrA',
    learn:['Raviolis, cappelletti e fagottini','Recheios que não vazam','Congelamento e conservação'], bonus:'Bônus: receita do recheio de brie com damasco' },
  { name:'Massas Coloridas Naturais', mode:'Online', level:'Todos os níveis', img:'post-12-CmjOHpluILm',
    learn:['Espinafre, beterraba, cenoura e açafrão','Equilíbrio de umidade com purês','Tricolore e massas listradas'], bonus:'Bônus: guia de cores naturais em PDF' },
];

/* ---------- instagram (posts reais do perfil) ---------- */
const IG = [
  { img:'post-1-Chf2SxvO2s_', url:'https://www.instagram.com/sabor_no_detalhe/reel/Chf2SxvO2s_/', label:'Mãos na massa', reel:true, cls:'tall' },
  { img:'post-7-Cr3s28bufDL', url:'https://www.instagram.com/sabor_no_detalhe/p/Cr3s28bufDL/', label:'Pappardelle de beterraba', cls:'wide' },
  { img:'post-9-CoC8RNPp6BJ', url:'https://www.instagram.com/sabor_no_detalhe/reel/CoC8RNPp6BJ/', label:'Finalização', reel:true, cls:'tall' },
  { img:'post-5-Cr3wQrjulrA', url:'https://www.instagram.com/sabor_no_detalhe/p/Cr3wQrjulrA/', label:'Ravioli verde' },
  { img:'post-4-Cr32yIOvNaW', url:'https://www.instagram.com/sabor_no_detalhe/p/Cr32yIOvNaW/', label:'Nossos produtos' },
  { img:'post-2-Ct6p1KuPM4U', url:'https://www.instagram.com/sabor_no_detalhe/reel/Ct6p1KuPM4U/', label:'Bastidores', reel:true },
  { img:'post-8-CoInx2NvWWz', url:'https://www.instagram.com/sabor_no_detalhe/p/CoInx2NvWWz/', label:'Dia do Tomate' },
  { img:'post-11-CnAc4ruPVKA', url:'https://www.instagram.com/sabor_no_detalhe/p/CnAc4ruPVKA/', label:'Dia do Spaghetti', cls:'wide' },
  { img:'post-6-Cr3un8yOzrO', url:'https://www.instagram.com/sabor_no_detalhe/p/Cr3un8yOzrO/', label:'Massa + molho' },
  { img:'post-3-Cr8KhPXOhFH', url:'https://www.instagram.com/sabor_no_detalhe/p/Cr8KhPXOhFH/', label:'Ravioli ao sugo' },
];

/* ---------- logo (vetor redesenhado a partir do perfil) ---------- */
let logoN = 0;
const LOGO = () => { const g = 'lg' + (logoN++); return `<svg viewBox="0 0 240 240" role="img" aria-label="Logo Sabor no Detalhe"><defs><radialGradient id="${g}" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="#F7931E"/><stop offset=".6" stop-color="#E4572E"/><stop offset="1" stop-color="#B3261E"/></radialGradient></defs><circle cx="120" cy="120" r="118" fill="url(#${g})"/><circle cx="120" cy="120" r="108" fill="none" stroke="#FBF7F0" stroke-opacity=".35" stroke-width="1.5" stroke-dasharray="2 5"/><ellipse cx="120" cy="122" rx="96" ry="58" fill="#FBF7F0"/><ellipse cx="120" cy="122" rx="90" ry="52" fill="none" stroke="#C82333" stroke-width="1.2"/><path d="M34 92c10-18 30-22 38-14-12 2-26 8-38 14z" fill="#2E6F40"/><path d="M40 100c6-14 22-20 30-12-10 0-20 6-30 12z" fill="#3E8E55"/><g transform="translate(4 26)"><path d="M176 160c18-4 30-16 34-30 2 10-6 30-30 36z" fill="#C82333"/><path d="M206 128c2-6 6-8 10-8" stroke="#2E6F40" stroke-width="3" fill="none" stroke-linecap="round"/></g><text x="120" y="126" text-anchor="middle" font-family="'Great Vibes',cursive" font-size="31" fill="#C82333">Sabor no Detalhe</text><text x="120" y="150" text-anchor="middle" font-family="'Plus Jakarta Sans',sans-serif" font-size="10" letter-spacing="3" fill="#5A3A2E">DELÍCIAS GOURMET</text></svg>`; };

/* ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const brl = n => n.toLocaleString('pt-BR', { style:'currency', currency:'BRL' });
const byId = id => PRODUCTS.find(p => p.id === id);
const pic = (name, alt, extra = '') => `<img src="${IMG}${name}.webp" alt="${alt}" loading="lazy" decoding="async" ${extra}>`;
const TAGS = { v:'<span class="tag v" title="Vegetariano">V</span>', sl:'<span class="tag sl" title="Sem lactose">SL</span>', p:'<span class="tag p" title="Picante">🌶</span>' };
const CAT_LABEL = { longas:'Massa longa', curtas:'Nhoque', recheadas:'Recheada', molhos:'Molho', kits:'Kit' };

$$('[data-logo]').forEach(el => el.innerHTML = LOGO());
$('[data-year]').textContent = new Date().getFullYear();
if (CONFIG.precosIlustrativos) $('[data-pending-note]').hidden = false;
const priceNote = CONFIG.precosIlustrativos ? '<small>a confirmar</small>' : '';

/* ---------- loja ---------- */
$('[data-products]').innerHTML = PRODUCTS.map(p => `
  <article class="card" data-cat="${p.cat}">
    <div class="card-media">
      ${pic(p.img, p.name, 'width="640" height="640"')}
      <img class="alt" src="${IMG}${p.alt}.webp" alt="" loading="lazy" aria-hidden="true">
      <span class="card-tag">${CAT_LABEL[p.cat]}</span>
    </div>
    <div class="card-body">
      <h3>${p.name}</h3>
      <p class="card-desc">${p.desc}</p>
      <div class="meta"><span>⚖ ${p.peso}</span><span>⏱ ${p.coz}</span></div>
      <div class="card-foot">
        <span class="price">${brl(p.preco)}${priceNote}</span>
        <button class="add" type="button" data-add="${p.id}">+ Adicionar</button>
      </div>
    </div>
  </article>`).join('');

$$('.filters button').forEach(b => b.addEventListener('click', () => {
  $$('.filters button').forEach(x => x.setAttribute('aria-selected', x === b));
  const f = b.dataset.filter;
  $$('.card').forEach(c => c.classList.toggle('hide', f !== 'todas' && c.dataset.cat !== f));
}));

/* ---------- cardápio ---------- */
const groups = {};
PRODUCTS.forEach(p => (groups[p.menu] ||= []).push(p));
const GROUP_SUB = { 'Massas Longas':'Primi · cortadas à mão', 'Nhoques':'Primi · leves e macios', 'Massas Recheadas':'Primi · fechadas uma a uma', 'Molhos Artesanais':'Sem conservantes', 'Kits & Encomendas':'Para presentear ou receber' };
$('[data-menu]').innerHTML = Object.entries(groups).map(([g, items]) => `
  <div class="menu-group">
    <h3>${g}<small>${GROUP_SUB[g] || ''}</small></h3>
    ${items.map(p => `
      <div class="mi">
        <span class="mi-name">${p.name}</span>
        <span class="mi-price">${brl(p.preco)}</span>
        <p class="mi-desc"><span class="dot ${p.disp}" title="${p.disp === 'pe' ? 'Pronta-entrega' : 'Sob encomenda'}"></span>${p.desc} ${p.tags.map(t => TAGS[t]).join(' ')}</p>
        <button class="mi-btn" type="button" data-add="${p.id}">Adicionar ao pedido</button>
      </div>`).join('')}
  </div>`).join('');
$('[data-print]').addEventListener('click', () => window.print());

/* ---------- receitas ---------- */
const tabs = $('[data-recipe-tabs]');
tabs.innerHTML = RECIPES.map((r, i) => `<button class="rtab" role="tab" type="button" aria-selected="${i === 0}" data-recipe-id="${r.id}">${pic(r.thumb, '')}${r.name}</button>`).join('');
function showRecipe(id) {
  const r = RECIPES.find(x => x.id === id);
  $$('.rtab').forEach(t => t.setAttribute('aria-selected', t.dataset.recipeId === id));
  const box = $('[data-recipe]');
  box.style.animation = 'none'; box.offsetHeight; box.style.animation = '';
  box.innerHTML = `
    <div class="recipe-media">${pic(r.img, r.name)}<div class="chips"><span class="chip">⏱ ${r.tempo}</span><span class="chip">◆ ${r.nivel}</span><span class="chip">🍽 ${r.porcoes}</span></div></div>
    <div class="recipe-body">
      <h3>${r.name}</h3>
      <h4>Ingredientes</h4>
      <ul class="ing">${r.ing.map(i => `<li>${i}</li>`).join('')}</ul>
      <button class="btn buy-kit" type="button" data-buy-kit="${r.kit.join(',')}">Comprar esta massa e molho para fazer em casa · ${brl(r.kit.reduce((s, id) => s + byId(id).preco, 0))}</button>
      <h4>Modo de preparo</h4>
      <ol class="steps">${r.steps.map(s => `<li><span>${s}</span></li>`).join('')}</ol>
      <p class="tip"><strong>Dica da Chef:</strong> ${r.tip}</p>
    </div>`;
}
tabs.addEventListener('click', e => { const t = e.target.closest('.rtab'); if (t) showRecipe(t.dataset.recipeId); });
showRecipe(RECIPES[0].id);

/* ---------- cursos ---------- */
$('[data-courses]').innerHTML = COURSES.map(c => `
  <article class="course">
    <div class="course-media">${pic(c.img, 'Bastidores do curso ' + c.name)}<span class="mode">${c.mode}</span><span class="level">${c.level}</span></div>
    <div class="course-body">
      <h3>${c.name}</h3>
      <ul>${c.learn.map(l => `<li>${l}</li>`).join('')}</ul>
      <p class="bonus">★ ${c.bonus}</p>
      <a class="btn btn-primary" target="_blank" rel="noopener" href="${waUrl(`Olá, Chef Polly! Quero saber datas e valores do curso "${c.name}".`)}">Quero me inscrever</a>
    </div>
  </article>`).join('');

/* ---------- instagram ---------- */
$('[data-ig]').innerHTML = IG.map(i => `
  <a class="ig-item ${i.cls || ''}" href="${i.url}" target="_blank" rel="noopener" aria-label="Abrir no Instagram: ${i.label}">
    ${pic(i.img, i.label)}${i.reel ? '<span class="play" aria-hidden="true"></span>' : ''}
    <span class="ig-label">${i.label}</span>
  </a>`).join('');

/* ---------- carrinho ---------- */
let cart = {};
try { cart = JSON.parse(localStorage.getItem('snd-cart') || '{}'); } catch (e) {}
const drawer = $('[data-drawer]'), backdrop = $('.drawer-backdrop');
$('[data-fee-label]').textContent = brl(CONFIG.taxaEntrega);

function save() { try { localStorage.setItem('snd-cart', JSON.stringify(cart)); } catch (e) {} render(); }
function add(id, qty = 1) { cart[id] = (cart[id] || 0) + qty; save(); }
function fee() { return $('input[name="entrega"]:checked').value === 'local' ? CONFIG.taxaEntrega : 0; }
function render() {
  const ids = Object.keys(cart).filter(id => cart[id] > 0 && byId(id));
  const count = ids.reduce((s, id) => s + cart[id], 0);
  const sub = ids.reduce((s, id) => s + cart[id] * byId(id).preco, 0);
  $$('[data-cart-count]').forEach(el => { el.textContent = count; el.classList.toggle('zero', count === 0); el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); });
  $('[data-cart-items]').innerHTML = ids.map(id => { const p = byId(id); return `
    <li class="ci">${pic(p.img, p.name)}<div><h4>${p.name}</h4><span class="ci-price">${brl(p.preco)} · ${p.peso}</span></div>
      <div class="qty"><button type="button" data-dec="${id}" aria-label="Diminuir">−</button><span>${cart[id]}</span><button type="button" data-inc="${id}" aria-label="Aumentar">+</button></div></li>`; }).join('');
  $('[data-cart-empty]').hidden = ids.length > 0;
  $('[data-cart-foot]').hidden = ids.length === 0;
  const f = ids.length ? fee() : 0;
  $('[data-subtotal]').textContent = brl(sub);
  $('[data-fee]').textContent = brl(f);
  $('[data-total]').textContent = brl(sub + f);
  updateCheckout();
}
function openCart() { drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); backdrop.hidden = false; $('.x', drawer).focus(); }
function closeCart() { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); backdrop.hidden = true; }
function toast(msg) { const t = $('[data-toast]'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 2200); }
function waUrl(text) { return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`; }

document.addEventListener('click', e => {
  const a = e.target.closest('[data-add]');
  if (a) { add(a.dataset.add); toast(`✓ ${byId(a.dataset.add).name} no pedido`);
    if (a.classList.contains('add')) { a.classList.add('done'); a.textContent = '✓ Adicionado'; setTimeout(() => { a.classList.remove('done'); a.textContent = '+ Adicionar'; }, 1400); } }
  const k = e.target.closest('[data-buy-kit]');
  if (k) { k.dataset.buyKit.split(',').forEach(id => add(id)); toast('✓ Massa e molho no pedido'); openCart(); }
  if (e.target.closest('[data-open-cart]')) openCart();
  if (e.target.closest('[data-close-cart]')) closeCart();
  const inc = e.target.closest('[data-inc]'); if (inc) add(inc.dataset.inc);
  const dec = e.target.closest('[data-dec]'); if (dec) { cart[dec.dataset.dec]--; if (cart[dec.dataset.dec] <= 0) delete cart[dec.dataset.dec]; save(); }
});
$$('input[name="entrega"]').forEach(r => r.addEventListener('change', render));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });

// link real (<a href>) para o WhatsApp — atualizado a cada mudança no carrinho
function updateCheckout() {
  const ids = Object.keys(cart).filter(id => cart[id] > 0 && byId(id));
  const lines = ids.map(id => `• ${cart[id]}x ${byId(id).name} — ${brl(cart[id] * byId(id).preco)}`);
  const local = fee() > 0;
  const total = ids.reduce((s, id) => s + cart[id] * byId(id).preco, 0) + fee();
  const msg = `Olá, Chef Polly! Quero fazer um pedido na Sabor no Detalhe:\n\n${lines.join('\n')}\n\nEntrega: ${local ? 'na região' : 'retirada'}\nTotal estimado: ${brl(total)}\n\nQual a próxima data de produção?`;
  $('[data-checkout]').href = waUrl(msg);
}
$('[data-wa-link]').href = waUrl('Olá, Chef Polly! Vim pelo site da Sabor no Detalhe.');
render();

/* ---------- topbar + parallax ---------- */
const topbar = $('.topbar');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const para = $('[data-parallax]');
addEventListener('scroll', () => {
  topbar.classList.toggle('solid', scrollY > 40);
  if (!reduce && para && scrollY < innerHeight * 1.2) para.style.transform = `translate3d(0, ${scrollY * +para.dataset.parallax}px, 0)`;
}, { passive:true });

/* ---------- explosão de ingredientes ---------- */
if (!reduce) {
  const burst = $('[data-burst]');
  const kinds = ['flour','flour','flour','flour','yolk','basil','basil','cheese','cheese','tomato'];
  const frag = document.createDocumentFragment();
  for (let i = 0; i < 46; i++) {
    const s = document.createElement('span');
    const k = kinds[i % kinds.length];
    const ang = Math.random() * Math.PI * 2, dist = 180 + Math.random() * 520;
    s.className = 'p ' + k;
    s.style.cssText = `--x:${62 + Math.random() * 10}%;--y:${48 + Math.random() * 10}%;--tx:${Math.cos(ang) * dist}px;--ty:${Math.sin(ang) * dist - 80}px;--rot:${Math.random() * 540 - 270}deg;--s:${k === 'flour' ? 3 + Math.random() * 5 : 10 + Math.random() * 14}px;--d:${4 + Math.random() * 4}s;--delay:${-Math.random() * 8}s`;
    frag.appendChild(s);
  }
  burst.appendChild(frag);
}
