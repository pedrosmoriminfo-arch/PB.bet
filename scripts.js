/*
  Script central: dados dos times, header dinâmico, favorito, usuário e renderização/filtragem
*/

const TEAMS = [
  { id: 1, nome: 'Botafogo-PB', cidade: 'João Pessoa', escudo: 'https://i.ibb.co/rGmJkF1r/image.png', historia: 'Fundado em 1931. Um dos maiores da PB.', fundacao: 1931, estadio: 'Almeidão', titulos: 7, jogadoresDestaque: ['João Silva','Lucas Santos'], escalacao: ['Guilherme (G)', 'Pedro Lima', 'Rafael Costa', 'Marcos Henrique', 'Diego Ramos', 'Victor Hugo', 'Henrique', 'Lucas Nascimento', 'Matheus Oliveira', 'Rodrigo', 'Elias'] },
  { id: 2, nome: 'Treze', cidade: 'Campina Grande', escudo: 'https://i.ibb.co/B5PYR08b/image.png', historia: 'Galo da Borborema.', fundacao: 1925, estadio: 'Amigão', titulos: 6, jogadoresDestaque: ['Rafael Souza','Marcos'], escalacao: ['André (G)', 'Bruno Silva', 'Igor', 'Fábio', 'Cássio', 'Wellington', 'Thiago', 'Rafael Souza', 'Gustavo', 'Leandro', 'Edgar'] },
  { id: 3, nome: 'Campinense', cidade: 'Campina Grande', escudo: 'https://i.ibb.co/tPkzBLCD/logo-campinense-4096-removebg-preview.png', historia: 'Rubro-negro tradicional.', fundacao: 1915, estadio: 'Amigão', titulos: 20, jogadoresDestaque: ['Diego Fernandes'], escalacao: ['Mauro (G)', 'Paulo Victor', 'Diego Fernandes', 'Samuel', 'Raimundo', 'Gabriel', 'Osmar', 'Felipe', 'Júnior', 'Cícero', 'Jean'] },
  { id: 4, nome: 'Sousa', cidade: 'Sousa', escudo: 'https://i.ibb.co/wh8bptsk/R-removebg-preview.png', historia: 'Dinossauro do sertão.', fundacao: 1963, estadio: 'Marizirão', titulos: 2, jogadoresDestaque: ['Miguel'], escalacao: ['Eron (G)', 'Antônio', 'Cauê', 'Renan', 'Marcel', 'Alex', 'Miguel', 'Diego', 'Bruno', 'Rafael', 'Lucas'] },
  { id: 5, nome: 'Auto Esporte', cidade: 'João Pessoa', escudo: 'https://i.ibb.co/zVVSxzfy/image.png', historia: 'Trovão Azul.', fundacao: 1936, estadio: 'Almeidão', titulos: 3, jogadoresDestaque: ['Felipe'], escalacao: ['Sérgio (G)', 'Carlos', 'Victor', 'Ricardo', 'Anderson', 'Felipe', 'Alan', 'Mateus', 'Renato', 'Marcelo', 'Hugo'] },
  { id: 6, nome: 'Nacional de Patos', cidade: 'Patos', escudo: 'https://i.ibb.co/MkXD6ycp/image.png', historia: 'Clube do sertão.', fundacao: 1965, estadio: 'José Cavalcanti', titulos: 1, jogadoresDestaque: ['Ronaldo'], escalacao: ['Diego (G)', 'Ronaldo', 'Guilherme', 'Paulo', 'Sandro', 'Jeferson', 'Ronaldo J.', 'Marcos', 'Neto', 'Robson', 'Adalberto'] },
  { id: 7, nome: 'Atlético Cajazeirense', cidade: 'Cajazeiras', escudo: 'https://i.ibb.co/C36tkTx9/Atletico-Cajazeirense-D.png', historia: 'Representante do alto sertão.', fundacao: 1941, estadio: 'Perpétuo Corrêa', titulos: 0, jogadoresDestaque: ['Leandro'], escalacao: ['Rafael (G)', 'Leandro', 'Willian', 'Joel', 'Eder', 'Ruan', 'Zé Carlos', 'Lucas', 'Pedro', 'Vagner', 'Fabio'] },
  { id: 8, nome: 'Serrano-PB', cidade: 'Campina Grande', escudo: 'https://i.ibb.co/b5w1B4c1/image.png', historia: 'Clube tradicional de Campina.', fundacao: 1948, estadio: 'Amigão', titulos: 0, jogadoresDestaque: ['Paulo'], escalacao: ['Vitor (G)', 'Paulo', 'Luan', 'Tião', 'Davi', 'Jônio', 'Silas', 'Breno', 'Cauã', 'Rodolfo', 'Hernane'] },
  { id: 9, nome: 'Desportiva Perilima', cidade: 'Campina Grande', escudo: 'https://i.ibb.co/j9X1GV60/OIP-Q9-H8-Brs-Ax0n-PHvx-Fcy2pw-AAAA-w-192-h-211-c-8-rs-1-qlt-90-o-6-cb-12-pid-3.jpg', historia: 'Equipe de fábrica.', fundacao: 1992, estadio: 'Perpetão', titulos: 0, jogadoresDestaque: ['Cícero'], escalacao: ['Elias (G)', 'Cícero', 'Mauro', 'Ronald', 'Alan', 'Emanuel', 'Givanildo', 'Sandro', 'Felipe', 'Kleber', 'Natan'] },
  { id: 10, nome: 'CSP', cidade: 'João Pessoa', escudo: 'https://i.ibb.co/HLyRTyQJ/OIP-K6g-FIq-ZRh9-QUo-TQUMWwu-EAHa-Ha-w-203-h-211-c-8-rs-1-qlt-90-o-6-cb-12-pid-3.jpg', historia: 'Centro Sportivo Paraibano.', fundacao: 1996, estadio: 'Almeidão', titulos: 0, jogadoresDestaque: ['Levi'], escalacao: ['Levi (G)', 'Igor P.', 'Léo', 'Matias', 'Ronaldo P.', 'Everaldo', 'Levi N.', 'Alexandre', 'Victor', 'Paulo R.', 'Gustavo'] },
  { id: 12, nome: 'Campina Velha FC', cidade: 'Campina Grande', escudo: 'https://i.ibb.co/HJVNPTB/image.png', historia: 'Clube de bairro.', fundacao: 1984, estadio: 'Amigão', titulos: 0, jogadoresDestaque: ['Bruno'], escalacao: ['Bruno (G)', 'Tiago', 'Marcos A.', 'César', 'Naldo', 'Hermes', 'Henrique', 'Marquinhos', 'Gil', 'Alex P.', 'Lucas G.'] },
  { id: 13, nome: 'Treze B', cidade: 'Campina Grande', escudo: 'https://i.ibb.co/B5PYR08b/image.png', historia: 'Equipe de base (exemplo).', fundacao: 2005, estadio: 'Amigão', titulos: 0, jogadoresDestaque: ['Gabriel'], escalacao: ['Marcos (G)', 'Gabriel', 'Ernesto', 'Levi J.', 'Ramon', 'Caio', 'Pedro Neto', 'Rafael B.', 'Gabe', 'Enzo', 'Léo C.'] },
  { id: 14, nome: 'São Paulo Crystal', cidade: 'João Pessoa', escudo: 'https://i.ibb.co/Zp24hLbQ/image.png', historia: 'Projeto de formação.', fundacao: 1940, estadio: 'Municipal', titulos: 0, jogadoresDestaque: ['André Santos'], escalacao: ['André (G)', 'Cadu', 'Marcos P.', 'Netinho', 'Vander', 'Eder J.', 'Ramiro', 'Alan S.', 'Cleyton', 'Estêvão', 'Sávio'] },
  { id: 15, nome: 'Perilima B', cidade: 'Campina Grande', escudo: 'https://i.ibb.co/j9X1GV60/OIP-Q9-H8-Brs-Ax0n-PHvx-Fcy2pw-AAAA-w-192-h-211-c-8-rs-1-qlt-90-o-6-cb-12-pid-3.jpg', historia: 'Segunda equipe (exemplo).', fundacao: 2010, estadio: 'Perpetão', titulos: 0, jogadoresDestaque: ['César'], escalacao: ['César (G)', 'Júnior', 'Zé M.', 'Cícero B.', 'Darlan', 'Fabinho', 'Ronaldo C.', 'Vítor', 'Samuel B.', 'Ícaro', 'Pedro S.'] },
  { id: 16, nome: 'Esporte de Patos', cidade: 'Patos', escudo: 'https://i.ibb.co/qMcz1QjW/OIP-v-Ia2-ES7-BSA8-U8-Xo-JLFENSg-Ha-Ha-w-156-h-180-c-7-r-0-o-7-cb-12-pid-1.webp', historia: 'Clube regional.', fundacao: 1972, estadio: 'José Cavalcanti', titulos: 0, jogadoresDestaque: ['Elias'], escalacao: ['Elias (G)', 'Ramon P.', 'Beto', 'Guto', 'Nelson', 'Rafael C.', 'Túlio', 'Ricardo', 'Wander', 'Felipão', 'Marcos V.'] },
  { id: 18, nome: 'União Baraúnas', cidade: 'Baraúna', escudo: 'https://i.ibb.co/WWKMZRXf/image.png', historia: 'Clube representativo.', fundacao: 1988, estadio: 'Municipal', titulos: 0, jogadoresDestaque: ['Vitor'], escalacao: ['Vitor (G)', 'Rafael M.', 'João P.', 'Célio', 'Washington', 'Rui', 'Gerson', 'Alisson', 'Fagner', 'Joelson', 'Carlos'] },
  { id: 19, nome: 'Atlético Várzea', cidade: 'Várzea', escudo: 'https://i.ibb.co/GQ1WV4k9/image.png', historia: 'Time comunitário.', fundacao: 1995, estadio: 'Municipal', titulos: 0, jogadoresDestaque: ['Fábio'], escalacao: ['Fábio (G)', 'Mauro L.', 'Ramon S.', 'Dudu', 'Rogério', 'Sandro L.', 'Nilton', 'Vander', 'Paulo S.', 'Darlan', 'Tiago'] },
  { id: 20, nome: 'Ferroviário PB', cidade: 'Campina Grande', escudo: 'https://i.ibb.co/1fFdkS88/OIP-a-GJVk-Ct-Iqwe-NPnt1-MTr-BRAHa-Ha-w-175-h-180-c-7-r-0-o-7-cb-12-pid-1.webp', historia: 'Equipe ligada a ferroviários.', fundacao: 1945, estadio: 'Amigão', titulos: 0, jogadoresDestaque: ['Sérgio'], escalacao: ['Sérgio (G)', 'Cauê B.', 'Alex C.', 'Helder', 'Ramon F.', 'Osvaldo', 'Givan', 'Naldo P.', 'Edson', 'Ronaldo V.', 'Murilo'] }
];

// --- storage / favoritos / usuário (mantidos) ---
function setFavorite(name){
  if(name) {
    localStorage.setItem('pb_timeFavorito', name);
    alert(`Time favorito selecionado: ${name}`);
  } else {
    localStorage.removeItem('pb_timeFavorito');
  }
  updateHeaderFavorite();
  // re-render teams if on teams page
  if(document.getElementById('teams-list')) renderTeamsInto('teams-list');
}
function getFavorite(){ return localStorage.getItem('pb_timeFavorito'); }

function setSelectedTeamId(id){ localStorage.setItem('pb_selectedTeamId', String(id)); }
function getSelectedTeam(){ const id = parseInt(localStorage.getItem('pb_selectedTeamId'),10); return TEAMS.find(t=>t.id===id) || null; }

function setUser(user){ if(!user) { localStorage.removeItem('pb_user'); return; } localStorage.setItem('pb_user', JSON.stringify(user)); }
function getUser(){ try{return JSON.parse(localStorage.getItem('pb_user'));}catch(e){return null;} }
function removeUser(){ localStorage.removeItem('pb_user'); }

/* header dinâmico e user area */
function updateHeaderFavorite(){
  const fav = getFavorite();
  const favEl = document.getElementById('header-favorite');
  if(!favEl) return;
  const user = getUser();
  favEl.textContent = fav ? `🏆 ${fav}` : (user ? `Olá, ${user.username}` : '');
}
function renderHeader(){
  const header = document.querySelector('header.container');
  if(!header) return;
  header.classList.add('site-header');
  header.innerHTML = `
    <div class="brand" id="brand">
      <a href="index.htm" aria-label="Ir para a página inicial" style="display:flex;align-items:center;gap:12px;text-decoration:none;color:inherit">
        <div class="logo" id="brand-logo">
          <img
            src="https://i.ibb.co/chTnDPjq/PB-BET2-4-K-3-D-removebg-preview.png"
            srcset="assets/logo@2x.png 2x"
            alt="PB.BET Logo"
            width="180" height="180"
            onerror="this.parentNode.classList.add('no-image'); this.style.display='none'">
          <div class="logo-fallback">PB</div>
        </div>
      </a>
    </div>

    <nav class="main-nav" id="main-nav">
      <a class="nav-link" href="index.html">Início</a>
      <a class="nav-link" href="times.html">Times</a>
      <a class="nav-link" href="tabela.html">Tabela</a>
      <a class="nav-link" href="resultados.html">Resultados</a>
      <a class="nav-link" href="canais.html">Canais</a>
      <a class="nav-link" href="escalacao.html">Escalação</a>
      <a class="nav-link" href="profile.html">Perfil</a>
    </nav>

    <div class="header-controls">
      <input class="search" id="global-search" placeholder="Pesquisar times..." />
      <div class="user-area" id="header-user-area">
        <div id="header-favorite" class="small"></div>
      </div>
      <!-- auth links sempre acessíveis para usuários deslogados -->
      <div id="auth-links" style="display:flex;gap:8px;align-items:center;margin-left:8px"></div>
    </div>
  `;

  const brand = document.getElementById('brand');
  if(brand) brand.addEventListener('click', ()=> location.href = 'index.html');

  // preenche search se veio por query
  const search = document.getElementById('global-search');
  if(search){
    const params = new URLSearchParams(location.search);
    if(params.get('q')) search.value = params.get('q');
    search.addEventListener('keydown', (e)=>{
      if(e.key === 'Enter'){
        const q = encodeURIComponent(search.value.trim());
        location.href = `times.html?q=${q}`;
      }
    });
  }

  setActiveNav();
  updateHeaderUser();
  updateHeaderFavorite();
}

function setActiveNav(){
  const file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.nav-link').forEach(a=>{
    const href = (a.getAttribute('href')||'').toLowerCase();
    a.classList.toggle('is-active', href === file);
  });
}
function updateHeaderUser(){
  const header = document.querySelector('header.container');
  if(!header) return;
  const user = getUser();
  const nav = header.querySelector('#main-nav');
  const userArea = document.getElementById('header-user-area');
  const authLinks = document.getElementById('auth-links');

  // mostra nav apenas quando logado
  if(nav) nav.style.display = user ? '' : 'none';

  // atualiza área do usuário (nome + logout)
  userArea.innerHTML = '';
  if(user){
    const span = document.createElement('div');
    span.className = 'small';
    span.style.marginRight = '8px';
    span.textContent = user.username;
    const logoutBtn = document.createElement('button');
    logoutBtn.className = 'btn';
    logoutBtn.setAttribute('style', 'background:#dc2626; color:#fff;');
    logoutBtn.textContent = 'Sair';
    logoutBtn.onclick = () => { removeUser(); updateHeaderUser(); updateHeaderFavorite(); location.href = 'index.html'; };
    userArea.appendChild(span);
    userArea.appendChild(logoutBtn);

    // esconde links de auth quando logado
    if(authLinks) authLinks.innerHTML = '';
  } else {
    // sem usuário: mostra Entrar / Cadastrar (fora da nav)
    if(authLinks) authLinks.innerHTML = `
      <a href="login.html" class="btn ghost" style="padding:6px 10px">Entrar</a>
      <a href="cadastro.html" class="btn" style="padding:6px 10px">Cadastrar</a>
    `;
  }
}

/* utilitários de query e busca */
function q(name){ const params = new URLSearchParams(window.location.search); return params.get(name); }
function findTeamByIdParam(){ const id = parseInt(q('id'),10); return TEAMS.find(t=>t.id===id) || null; }

/* ------------------ Renderização dinâmica de times (busca/filtra/ordena) ------------------ */
function renderTeamCard(t){
  return `
    <div class="card team-card" data-id="${t.id}">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <h3 style="margin:0;color:var(--yellow)">${t.nome}</h3>
          <div class="small">${t.cidade} • Fundado ${t.fundacao}</div>
        </div>
        <img src="${t.escudo}" alt="${t.nome} escudo" style="width:50px;height:50px;" onerror="this.src='https://via.placeholder.com/50x50?text=No+Image';" />
      </div>
      <div style="margin-top:10px;display:flex;gap:8px">
        <button class="btn ${t.nome === getFavorite() ? 'selected' : ''}" onclick="setFavorite('${t.nome}');event.stopPropagation();">Escolher favorito</button>
        <!-- Navegação por href apenas; time-detalhes.html deve ler ?id= -->
        <a class="btn" href="time-detalhes.html?id=${t.id}">Ver detalhes</a>
      </div>
    </div>
  `;
}

function filterAndSortTeams({ search = '', city = 'all', sort = 'default' } = {}){
  let list = TEAMS.slice();
  if(search){
    const s = search.toLowerCase();
    list = list.filter(t => t.nome.toLowerCase().includes(s) || t.cidade.toLowerCase().includes(s) || (t.jogadoresDestaque||[]).join(' ').toLowerCase().includes(s));
  }
  if(city && city !== 'all'){
    list = list.filter(t => t.cidade.toLowerCase() === city.toLowerCase());
  }
  if(sort === 'nome') list.sort((a,b)=>a.nome.localeCompare(b.nome));
  if(sort === 'titulos') list.sort((a,b)=> (b.titulos||0) - (a.titulos||0) );
  return list;
}

function renderTeamsInto(containerId = 'teams-list'){
  const container = document.getElementById(containerId);
  if(!container) return;
  const search = (document.getElementById('teams-search')||{value:''}).value.trim();
  const city = (document.getElementById('teams-filter-city')||{value:'all'}).value;
  const sort = (document.getElementById('teams-sort')||{value:'default'}).value;
  const list = filterAndSortTeams({ search, city, sort });
  container.innerHTML = list.map(renderTeamCard).join('') || '<div class="card">Nenhum time encontrado.</div>';
}

/* popula filtro de cidades dinamicamente */
function populateCityFilter(){
  const sel = document.getElementById('teams-filter-city');
  if(!sel) return;
  const cities = Array.from(new Set(TEAMS.map(t=>t.cidade))).sort();
  sel.innerHTML = `<option value="all">Todas as cidades</option>` + cities.map(c=>`<option value="${c}">${c}</option>`).join('');
}

/* hookup: liga controles da página times.htm */
function attachTeamsControls(){
  const search = document.getElementById('teams-search');
  const city = document.getElementById('teams-filter-city');
  const sort = document.getElementById('teams-sort');
  if(search) search.addEventListener('input', ()=> renderTeamsInto('teams-list'));
  if(city) city.addEventListener('change', ()=> renderTeamsInto('teams-list'));
  if(sort) sort.addEventListener('change', ()=> renderTeamsInto('teams-list'));
}

/* inicialização global */
document.addEventListener('DOMContentLoaded', ()=>{
  renderHeader();
  updateHeaderFavorite();
  // se estiver na página de times, prepare controles
  if(document.getElementById('teams-list')){
    populateCityFilter();
    attachTeamsControls();
    // preenche search se veio por query
    const searchInput = document.getElementById('teams-search');
    if(searchInput){
      const qParam = q('q');
      if(qParam) searchInput.value = qParam;
    }
    renderTeamsInto('teams-list');
  }
  // dentro do script de time-detalhes.htm
  const team = findTeamByIdParam(); // usa query string ?id=...
  // renderiza team...
});
/* delegação de clique para garantir navegação nos cards de time */
document.addEventListener('DOMContentLoaded', ()=>{
  const list = document.getElementById('teams-list');
  if(!list) return;

  // evita duplicar o handler se o arquivo for carregado mais de uma vez
  if(!list._hasClickDelegate){
    list.addEventListener('click', (ev)=>{
      const btn = ev.target.closest('button');
      if(btn && btn.matches('button')) {
        // clique num botão — deixa o handler do botão tratar (ex: Favorito)
        return;
      }
      const anchor = ev.target.closest('.team-card')?.querySelector('a.btn');
      if(anchor){
        // garante navegação, mesmo que algum outro handler esteja interferindo
        ev.preventDefault();
        location.href = anchor.getAttribute('href');
      }
    });
    list._hasClickDelegate = true;
  }
});