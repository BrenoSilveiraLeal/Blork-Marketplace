/* Blork — camada de dados da prévia.
   Na versão final estas funções chamam a API (Supabase/Postgres) em vez do localStorage. */
(function () {
  const IMG = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w || 900}&q=70`;
  const SECTORS = {
    alimentacao: { nome: 'Alimentação', cor: '#ff5b2e', icone: '🍽️' },
    autonomos: { nome: 'Autônomos', cor: '#6b4bff', icone: '🛠️' },
    temporada: { nome: 'Temporada', cor: '#00a99d', icone: '🏖️' }
  };
  const SEED = {
    taxas: { alimentacao: 12, autonomos: 10, temporada: 15 },
    anuncios: [
      { id: 'a1', setor: 'temporada', titulo: 'Casa pé na areia com piscina', local: 'Búzios, RJ', preco: 680, unidade: 'noite', hospedes: 8, quartos: 4, fotos: ['1605549339992-83721992836e', '1562925246-25f01be5471c', '1511840831832-3efd661c1d0f', '1628214457196-676766da086e'], anunciante: 'Marina S.', status: 'aprovado', nota: 4.9, desc: 'Casa ampla a 20 m da praia, com piscina, churrasqueira e varanda com rede. Ideal para famílias e grupos de amigos.', comodidades: ['Wi‑Fi', 'Piscina', 'Ar-condicionado', 'Estacionamento', 'Churrasqueira', 'Pet friendly'] },
      { id: 'a2', setor: 'temporada', titulo: 'Chalé de madeira na serra', local: 'Teresópolis, RJ', preco: 420, unidade: 'noite', hospedes: 4, quartos: 2, fotos: ['1628214457196-676766da086e', '1695259496167-c05f25f1d793', '1544143086-828f66ac3945', '1605549339992-83721992836e'], anunciante: 'Paulo R.', status: 'aprovado', nota: 4.8, desc: 'Chalé aconchegante com lareira, vista para a montanha e café da manhã opcional.', comodidades: ['Lareira', 'Wi‑Fi', 'Cozinha completa', 'Vista para a serra'] },
      { id: 'a3', setor: 'alimentacao', titulo: 'Marmitas fit da Ju', local: 'Centro · entrega em 40 min', preco: 24.9, unidade: 'marmita', fotos: ['1622688717978-52b2089546c8', '1626379907504-327b925f4b79'], anunciante: 'Juliana M.', status: 'aprovado', nota: 4.9, desc: 'Marmitas caseiras com cardápio da semana, opções low carb e vegetarianas.', itens: [['Frango grelhado com legumes', 24.9], ['Carne moída com purê', 26.9], ['Vegetariana de grão-de-bico', 23.9]] },
      { id: 'a4', setor: 'alimentacao', titulo: 'Café colonial em casa', local: 'Zona Sul · retirada ou entrega', preco: 89, unidade: 'cesta', fotos: ['1583549323543-7ae855a78d6d', '1583549322669-af8248a306c1'], anunciante: 'Dona Cida', status: 'aprovado', nota: 5.0, desc: 'Cestas de café da manhã artesanais para presentear ou receber visitas.', itens: [['Cesta para 2 pessoas', 89], ['Cesta família (4)', 149]] },
      { id: 'a5', setor: 'autonomos', titulo: 'Eletricista residencial', local: 'Atende toda a região', preco: 120, unidade: 'visita', fotos: ['1562259929-b4e1fd3aef09', '1676311396794-f14881e9daaa'], anunciante: 'Carlos E.', status: 'aprovado', nota: 4.7, desc: 'Instalações, troca de disjuntores, chuveiros e quadros de luz com garantia.', itens: [['Visita técnica', 120], ['Instalação de chuveiro', 150], ['Troca de disjuntor', 90]] },
      { id: 'a6', setor: 'autonomos', titulo: 'Diarista com produtos inclusos', local: 'Zona Norte e Centro', preco: 180, unidade: 'diária', fotos: ['1505798577917-a65157d3320a', '1645651964715-d200ce0939cc'], anunciante: 'Rosa L.', status: 'aprovado', nota: 4.9, desc: 'Limpeza completa de casas e apartamentos, com produtos e materiais.', itens: [['Diária (8h)', 180], ['Meia diária (4h)', 110]] },
      { id: 'a7', setor: 'temporada', titulo: 'Loft com vista para o mar', local: 'Cabo Frio, RJ', preco: 350, unidade: 'noite', hospedes: 3, quartos: 1, fotos: ['1562925246-25f01be5471c', '1511840831832-3efd661c1d0f'], anunciante: 'Novo anunciante', status: 'pendente', nota: 0, desc: 'Loft reformado a 2 quadras da praia do Forte.', comodidades: ['Wi‑Fi', 'Varanda'] },
      { id: 'a8', setor: 'alimentacao', titulo: 'Hambúrguer artesanal do Léo', local: 'Delivery noturno', preco: 32, unidade: 'combo', fotos: ['1751890893837-d43f80a5baf8'], anunciante: 'Léo B.', status: 'pendente', nota: 0, desc: 'Smash burgers e batata rústica.', itens: [['Combo smash', 32]] }
    ],
    pedidos: [
      { id: 'P-1042', anuncio: 'a1', cliente: 'Fernanda A.', valor: 2040, status: 'pago', data: '2026-11-28', periodo: '20/12 a 23/12' },
      { id: 'P-1041', anuncio: 'a3', cliente: 'Rafael T.', valor: 74.7, status: 'pago', data: '2026-11-27' },
      { id: 'P-1040', anuncio: 'a5', cliente: 'Lúcia P.', valor: 150, status: 'pendente', data: '2026-11-27' }
    ],
    ocupado: { a1: [3, 4, 5, 12, 13, 14, 15, 24, 25, 26, 27], a2: [6, 7, 8, 19, 20, 31, 32] }
  };
  const KEY = 'blork-demo-v1';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || structuredClone(SEED); } catch (e) { return structuredClone(SEED); } };
  let db = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {} };
  const brl = (v) => 'R$ ' + Number(v).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  window.Blork = {
    IMG, SECTORS, brl,
    get db() { return db; },
    aprovados: (setor) => db.anuncios.filter((a) => a.status === 'aprovado' && (!setor || a.setor === setor)),
    anuncio: (id) => db.anuncios.find((a) => a.id === id),
    taxa: (setor) => db.taxas[setor],
    setTaxa(setor, v) { db.taxas[setor] = Math.max(0, Math.min(40, +v)); save(); },
    setStatus(id, st) { const a = this.anuncio(id); if (a) { a.status = st; save(); } },
    novoAnuncio(a) { a.id = 'a' + Date.now(); a.status = 'pendente'; a.nota = 0; a.fotos = a.fotos && a.fotos.length ? a.fotos : ['1605549339992-83721992836e']; db.anuncios.unshift(a); save(); return a; },
    novoPedido(p) { p.id = 'P-' + (1043 + db.pedidos.length); p.data = new Date().toISOString().slice(0, 10); db.pedidos.unshift(p); save(); return p; },
    ocupados: (id) => db.ocupado[id] || [],
    reset() { db = structuredClone(SEED); save(); }
  };

  /* Cabeçalho e rodapé comuns (inseridos antes do core.js ligar o menu) */
  const page = document.body.dataset.page || '';
  const L = [['index.html', 'Explorar', 'home'], ['index.html#temporada', 'Temporada', 't'], ['painel.html', 'Meu painel', 'painel'], ['admin.html', 'Admin', 'admin']];
  const hd = document.getElementById('hd');
  if (hd) hd.outerHTML = `<header data-header><div class="wrap nav"><a href="index.html" class="logo"><i>b</i>blork</a>
    <nav class="links">${L.map(([h, t, k]) => `<a href="${h}" class="${k === page ? 'on' : ''}">${t}</a>`).join('')}</nav>
    <a href="painel.html#novo" class="btn btn-o" style="padding:11px 18px">Anunciar</a>
    <button class="burger" data-menu-btn aria-label="Abrir menu" aria-expanded="false"><span></span><span></span></button></div></header>
    <div class="mob">${L.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}<a href="painel.html#novo" class="btn btn-o">Anunciar no Blork</a></div>`;
  const ft = document.getElementById('ft');
  if (ft) ft.outerHTML = `<footer><div class="wrap"><a href="index.html" class="logo"><i>b</i>blork</a><p>Comida caseira, serviços de confiança e casas para a sua temporada.</p>
    <nav><a href="index.html">Explorar</a><a href="painel.html">Anunciar</a><a href="admin.html">Administração</a><a href="#">Termos</a><a href="#">Privacidade</a></nav>
    <p>© ${new Date().getFullYear()} Blork</p><p class="previa">Prévia funcional: dados de exemplo salvos no navegador. Pagamentos via Mercado Pago em modo de teste.</p></div></footer>
    <div class="toast" id="toast"></div>`;
  window.toast = (m) => { const t = document.getElementById('toast'); if (!t) return; t.textContent = m; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600); };
})();
