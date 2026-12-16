'use strict';



class Jogo {
  constructor({
    id, title, genre, price, oldPrice = null, discount = 0, rating,
    isNew = false, appId, desc, developer, releaseYear, platforms,
    gameMode, gameplay, language
  }) {
    this.id = id;
    this.title = title;
    this.genre = genre;
    this.price = price;
    this.oldPrice = oldPrice;
    this.discount = discount;
    this.rating = rating;
    this.isNew = isNew;
    this.appId = appId;
    this.desc = desc;
    this.developer = developer;
    this.releaseYear = releaseYear;
    this.platforms = platforms;
    this.gameMode = gameMode;
    this.gameplay = gameplay;
    this.language = language;
  }

  getPrecoFormatado() {
    return money.format(this.price);
  }

  getPrecoAntigoFormatado() {
    return this.oldPrice ? money.format(this.oldPrice) : null;
  }

  getImagem(tipo = 'header') {
    return coverURL(this.appId, tipo);
  }
}

class Carrinho {
  constructor(itens = []) {
    this.itens = itens;
  }

  adicionar(jogoId) {
    const item = this.itens.find(item => item.id === jogoId);
    if (item) {
      item.qty++;
    } else {
      this.itens.push({ id: jogoId, qty: 1 });
    }
  }

  remover(jogoId) {
    this.itens = this.itens.filter(item => item.id !== jogoId);
  }

  limpar() {
    this.itens = [];
  }

  getQuantidade() {
    return this.itens.reduce((total, item) => total + item.qty, 0);
  }

  getTotal(catalogo) {
    return this.itens.reduce((total, item) => {
      const jogo = catalogo.find(j => j.id === item.id);
      return total + (jogo ? jogo.price * item.qty : 0);
    }, 0);
  }

  estaVazio() {
    return this.itens.length === 0;
  }
}

const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const coverURL = (id, type = 'header') => `https://cdn.akamai.steamstatic.com/steam/apps/${id}/${type}.jpg`;


const games = [
  new Jogo({
    id: 'cyberpunk', title: 'Cyberpunk 2077', genre: 'RPG',
    price: 89.99, oldPrice: 199.90, discount: 55, rating: 94,
    appId: 1091500, desc: 'Entre na pele de V em Night City em busca do segredo da imortalidade.',
    developer: 'CD PROJEKT RED', releaseYear: 2020,
    platforms: 'PC, PlayStation 4, PlayStation 5, Xbox One e Xbox Series X|S',
    gameMode: 'Um jogador', gameplay: 'RPG de ação em mundo aberto, com exploração, missões, escolhas narrativas e personalização do personagem.',
    language: 'Interface e legendas em português; dublagem em português.'
  }),
  new Jogo({
    id: 'elden-ring', title: 'Elden Ring', genre: 'RPG',
    price: 174.90, rating: 96, appId: 1245620,
    desc: 'Explore um vasto mundo de fantasia sombria e enfrente criaturas lendárias.',
    developer: 'FromSoftware', releaseYear: 2022,
    platforms: 'PC, PlayStation 4, PlayStation 5, Xbox One e Xbox Series X|S',
    gameMode: 'Um jogador e multijogador online', gameplay: 'RPG de ação com exploração livre, batalhas desafiadoras, chefes e evolução de atributos e equipamentos.',
    language: 'Interface e legendas em português.'
  }),
  new Jogo({
    id: 'hades-ii', title: 'Hades II', genre: 'Indie',
    price: 74.99, rating: 95, isNew: true, appId: 1145350,
    desc: 'Lute além do Submundo como a Princesa imortal dos mortos.',
    developer: 'Supergiant Games', releaseYear: 2024,
    platforms: 'PC e Nintendo Switch 2',
    gameMode: 'Um jogador', gameplay: 'Roguelike de ação: avance por cenários, enfrente inimigos e combine armas, habilidades e bênçãos.',
    language: 'Interface e legendas em português.'
  }),
  new Jogo({
    id: 'ark-asa', title: 'ARK: Survival Ascended', genre: 'Sobrevivência',
    price: 55.00, oldPrice: 220.00, discount: 75, rating: 60,
    isNew: true, appId: 2399830,
    desc: 'Sobreviva com dinossauros em uma versão reconstruída na Unreal Engine 5.',
    developer: 'Studio Wildcard', releaseYear: 2023,
    platforms: 'PC, PlayStation 5 e Xbox Series X|S',
    gameMode: 'Um jogador e multijogador online', gameplay: 'Sobrevivência em mundo aberto com coleta de recursos, construção, criação de itens e domesticação de criaturas.',
    language: 'Interface e legendas em português.'
  }),
  new Jogo({
    id: 'rdr2', title: 'Red Dead Redemption 2', genre: 'Ação',
    price: 69.90, oldPrice: 299.90, discount: 77, rating: 93,
    appId: 1174180, desc: 'Uma épica história de honra e lealdade no fim da era dos fora da lei.',
    developer: 'Rockstar Games', releaseYear: 2018,
    platforms: 'PC, PlayStation 4 e Xbox One',
    gameMode: 'Um jogador e Red Dead Online', gameplay: 'Aventura de ação em mundo aberto, com missões, exploração, caça e atividades em um cenário de Velho Oeste.',
    language: 'Interface e legendas em português.'
  }),
  new Jogo({
    id: 'stardew', title: 'Stardew Valley', genre: 'Indie',
    price: 14.99, oldPrice: 24.99, discount: 40, rating: 98,
    appId: 413150, desc: 'Transforme uma velha fazenda no seu lar. Plante, pesque e explore.',
    developer: 'ConcernedApe', releaseYear: 2016,
    platforms: 'PC, PlayStation, Xbox, Nintendo Switch, Android e iOS',
    gameMode: 'Um jogador e cooperativo', gameplay: 'Simulador de fazenda com plantio, criação de animais, pesca, mineração, relacionamentos e exploração.',
    language: 'Interface e legendas em português.'
  }),
  new Jogo({
    id: 'baldurs-gate', title: "Baldur's Gate 3", genre: 'RPG',
    price: 199.99, rating: 97, appId: 1086940,
    desc: 'Escreva uma história de amizade, traição e sobrevivência nos Reinos Esquecidos.',
    developer: 'Larian Studios', releaseYear: 2023,
    platforms: 'PC, PlayStation 5 e Xbox Series X|S',
    gameMode: 'Um jogador e cooperativo', gameplay: 'RPG por turnos inspirado em Dungeons & Dragons, com exploração, diálogos e escolhas que alteram a história.',
    language: 'Interface e legendas em português.'
  }),
  new Jogo({
    id: 'dead-cells', title: 'Dead Cells', genre: 'Ação',
    price: 18.49, oldPrice: 47.99, discount: 61, rating: 96,
    appId: 588650, desc: 'Roguelite de ação frenético com combate preciso e caminhos dinâmicos.',
    developer: 'Motion Twin', releaseYear: 2018,
    platforms: 'PC, PlayStation, Xbox, Nintendo Switch, Android e iOS',
    gameMode: 'Um jogador', gameplay: 'Roguelite de ação em plataforma, com combate rápido, armas variadas e fases que mudam a cada tentativa.',
    language: 'Interface e legendas em português.'
  }),
  new Jogo({
    id: 'valheim', title: 'Valheim', genre: 'Sobrevivência',
    price: 44.99, oldPrice: 89.99, discount: 50, rating: 92,
    appId: 892970, desc: 'Explore um mundo nórdico e construa sua própria saga viking.',
    developer: 'Iron Gate Studio', releaseYear: 2021,
    platforms: 'PC, Xbox One e Xbox Series X|S',
    gameMode: 'Um jogador e cooperativo online', gameplay: 'Sobrevivência em mundo aberto com exploração, construção, fabricação de equipamentos e combate contra criaturas.',
    language: 'Interface e legendas em português.'
  }),
  new Jogo({
    id: 'hollow-knight', title: 'Hollow Knight', genre: 'Indie',
    price: 19.99, oldPrice: 39.99, discount: 50, rating: 97,
    appId: 367520, desc: 'Aventure-se em um reino subterrâneo cheio de insetos e mistérios.',
    developer: 'Team Cherry', releaseYear: 2017,
    platforms: 'PC, PlayStation 4, Xbox One e Nintendo Switch',
    gameMode: 'Um jogador', gameplay: 'Metroidvania de ação e exploração, com mapas interconectados, habilidades desbloqueáveis e batalhas contra chefes.',
    language: 'Interface em português.'
  }),
  new Jogo({
    id: 'the-witcher-3', title: 'The Witcher 3: Wild Hunt', genre: 'RPG',
    price: 49.99, oldPrice: 99.99, discount: 50, rating: 97,
    appId: 292030, desc: 'Assuma o papel de Geralt de Rívia em uma jornada épica pelo Continente.',
    developer: 'CD PROJEKT RED', releaseYear: 2015,
    platforms: 'PC, PlayStation 4, PlayStation 5, Xbox One, Xbox Series X|S e Nintendo Switch',
    gameMode: 'Um jogador', gameplay: 'RPG de ação em mundo aberto, com exploração, contratos de caça a monstros e decisões narrativas.',
    language: 'Interface, legendas e dublagem em português.'
  }),
  new Jogo({
    id: 'slay-the-spire', title: 'Slay the Spire', genre: 'Indie',
    price: 44.99, rating: 90, appId: 646570,
    desc: 'Combine cartas e estratégias para escalar a torre e derrotar inimigos.',
    developer: 'Mega Crit', releaseYear: 2019,
    platforms: 'PC, PlayStation 4, Xbox One, Nintendo Switch, Android e iOS',
    gameMode: 'Um jogador', gameplay: 'Roguelike de construção de baralho, no qual cada partida exige combinar cartas, relíquias e estratégias.',
    language: 'Interface e legendas em português.'
  })
];

const state = {
  filter: 'all',
  genre: '',
  search: '',
  sort: 'default',
  favOnly: false,
  heroIdx: 0,
  favs: JSON.parse(localStorage.getItem('vault_favs') || '[]'),
  cart: new Carrinho(JSON.parse(localStorage.getItem('vault_cart') || '[]')),
  user: JSON.parse(localStorage.getItem('vault_user') || 'null')
};

const $ = (sel) => document.querySelector(sel);

function save() {
  localStorage.setItem('vault_favs', JSON.stringify(state.favs));
  localStorage.setItem('vault_cart', JSON.stringify(state.cart.itens));
  localStorage.setItem('vault_user', JSON.stringify(state.user));
}

function notify(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  $('#toastBox').append(el);
  setTimeout(() => el.remove(), 2500);
}

function createCard(g) {
  const isFav = state.favs.includes(g.id);
  return `
    <article class="card">
      <div class="card-cover" data-detail="${g.id}">
        <img src="${g.getImagem()}" alt="${g.title}" loading="lazy">
        ${g.discount ? `<span class="badge">-${g.discount}% OFF</span>` : g.isNew ? `<span class="badge">NOVO</span>` : ''}
        <button class="fav-btn ${isFav ? 'active' : ''}" data-fav="${g.id}" aria-label="Favoritar ${g.title}">${isFav ? '♥' : '♡'}</button>
      </div>
      <div class="card-body">
        <span class="card-cat">${g.genre}</span>
        <button class="card-title" data-detail="${g.id}">${g.title}</button>
        <div class="card-meta">★★★★★ ${g.rating}%</div>
        <div class="card-bottom">
          <div>
            ${g.getPrecoAntigoFormatado() ? `<span class="old-price">${g.getPrecoAntigoFormatado()}</span>` : ''}
            <span class="price">${g.getPrecoFormatado()}</span>
          </div>
          <div class="card-actions">
            <button class="details-btn" data-detail="${g.id}">Ver detalhes</button>
            <button class="add-btn" data-add="${g.id}" title="Adicionar ao carrinho" aria-label="Adicionar ${g.title} ao carrinho">+</button>
          </div>
        </div>
      </div>
    </article>`;
}

function renderCatalog() {
  let list = games.filter(g => {
    if (state.favOnly && !state.favs.includes(g.id)) return false;
    if (state.filter === 'deals' && !g.discount) return false;
    if (state.filter === 'new' && !g.isNew) return false;
    if (state.genre && g.genre !== state.genre) return false;
    if (state.search && !`${g.title} ${g.genre} ${g.developer}`.toLowerCase().includes(state.search.toLowerCase())) return false;
    return true;
  });

  if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  if (state.sort === 'rating') list.sort((a, b) => b.rating - a.rating);

  $('#catalogGrid').innerHTML = list.map(createCard).join('');
  $('#emptyMsg').hidden = list.length > 0;
  $('#favCount').textContent = state.favs.length;
  $('#favFilterBtn').classList.toggle('active', state.favOnly);
}

function renderHero() {
  const featured = games.slice(0, 3);
  const g = featured[state.heroIdx];
  $('#hero').style.backgroundImage = `url(${g.getImagem('library_hero')})`;
  $('#heroTitle').textContent = g.title;
  $('#heroDesc').textContent = g.desc;
  $('#heroActionBtn').dataset.detail = g.id;
}

function renderCart() {
  $('#cartCount').textContent = state.cart.getQuantidade();
  $('#cartTotal').textContent = money.format(state.cart.getTotal(games));
  $('#cartList').innerHTML = !state.cart.estaVazio()
    ? state.cart.itens.map(item => {
        const g = games.find(x => x.id === item.id);
        if (!g) return '';
        return `<div class="cart-item">
          <div><strong>${g.title}</strong><small>Qtd: ${item.qty} · ${money.format(g.price * item.qty)}</small></div>
          <button data-remove="${g.id}">Remover</button>
        </div>`;
      }).join('')
    : '<p style="color:var(--muted)">Seu carrinho está vazio.</p>';
}

function openModal(html) {
  $('#modalContent').innerHTML = html;
  $('#appModal').showModal();
}

function showDetails(id) {
  const g = games.find(jogo => jogo.id === id);
  if (!g) return;

  openModal(`
    <span class="kicker">${g.genre} · ${g.rating}% DE APROVAÇÃO</span>
    <h2>${g.title}</h2>
    <img src="${g.getImagem()}" alt="Imagem de ${g.title}">
    <p class="detail-description">${g.desc}</p>
    <div class="detail-grid">
      <div><strong>Desenvolvedora</strong><span>${g.developer}</span></div>
      <div><strong>Ano de lançamento</strong><span>${g.releaseYear}</span></div>
      <div><strong>Gênero</strong><span>${g.genre}</span></div>
      <div><strong>Modo de jogo</strong><span>${g.gameMode}</span></div>
      <div class="detail-wide"><strong>Plataformas</strong><span>${g.platforms}</span></div>
      <div class="detail-wide"><strong>Como é a jogabilidade?</strong><span>${g.gameplay}</span></div>
      <div class="detail-wide"><strong>Idiomas</strong><span>${g.language}</span></div>
    </div>
    <div class="detail-footer">
      <strong class="price">${g.getPrecoFormatado()}</strong>
      <button class="btn btn-primary" data-add="${g.id}" onclick="document.querySelector('#appModal').close()">Adicionar ao Carrinho +</button>
    </div>`);
}

function toggleCart(open) {
  $('#cartDrawer').classList.toggle('open', open);
  $('#backdrop').hidden = !open;
}

document.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn) return;

  if (btn.dataset.detail) showDetails(btn.dataset.detail);

  if (btn.dataset.fav) {
    const id = btn.dataset.fav;
    state.favs = state.favs.includes(id) ? state.favs.filter(x => x !== id) : [...state.favs, id];
    save(); renderCatalog(); notify('Favoritos atualizados');
  }

  if (btn.dataset.add) {
    state.cart.adicionar(btn.dataset.add);
    save(); renderCart(); notify('Jogo adicionado ao carrinho');
  }

  if (btn.dataset.remove) {
    state.cart.remover(btn.dataset.remove);
    save(); renderCart();
  }

  if (btn.dataset.filter) {
    state.filter = btn.dataset.filter; state.genre = ''; state.favOnly = false;
    document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t === btn));
    renderCatalog();
  }

  if (btn.dataset.genre) {
    state.genre = state.genre === btn.dataset.genre ? '' : btn.dataset.genre;
    state.filter = 'all'; state.favOnly = false;
    renderCatalog();
    $('#catalogo').scrollIntoView();
  }
});

$('#searchInput').addEventListener('input', e => { state.search = e.target.value; renderCatalog(); });
$('#sortSelect').addEventListener('change', e => { state.sort = e.target.value; renderCatalog(); });
$('#favFilterBtn').addEventListener('click', () => { state.favOnly = !state.favOnly; renderCatalog(); });
$('#heroNextBtn').addEventListener('click', () => { state.heroIdx = (state.heroIdx + 1) % 3; renderHero(); });
$('#cartOpenBtn').addEventListener('click', () => toggleCart(true));
$('#cartCloseBtn').addEventListener('click', () => toggleCart(false));
$('#backdrop').addEventListener('click', () => toggleCart(false));
$('#modalCloseBtn').addEventListener('click', () => $('#appModal').close());

$('#loginBtn').addEventListener('click', () => {
  if (state.user) { state.user = null; save(); $('#loginBtn').textContent = 'Entrar'; return notify('Você saiu da conta'); }
  openModal(`<h2>Entrar na VAULT<span>.</span></h2>
    <form id="loginForm">
      <input name="nick" placeholder="Seu nickname" required>
      <input type="password" placeholder="Senha" required>
      <button class="btn btn-primary full" type="submit">Acessar</button>
    </form>`);
  $('#loginForm').onsubmit = e => {
    e.preventDefault();
    state.user = e.target.nick.value; save();
    $('#loginBtn').textContent = state.user;
    $('#appModal').close(); notify(`Bem-vindo, ${state.user}!`);
  };
});

$('#checkoutBtn').addEventListener('click', () => {
  if (state.cart.estaVazio()) return;
  state.cart.limpar(); save(); renderCart(); toggleCart(false);
  openModal(`<h2>Compra simulada! ✓</h2><p style="color:var(--muted);margin-top:8px">Pedido demonstrativo concluído com sucesso.</p>`);
});

$('#dealsGrid').innerHTML = games.filter(g => g.discount >= 55).map(createCard).join('');
if (state.user) $('#loginBtn').textContent = state.user;
renderHero(); renderCatalog(); renderCart();

let sec = 31336;
setInterval(() => {
  sec = sec > 0 ? sec - 1 : 31336;
  const h = String(Math.floor(sec / 3600)).padStart(2, '0');
  const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  $('#countdown').textContent = `${h}:${m}:${s}`;
}, 1000);