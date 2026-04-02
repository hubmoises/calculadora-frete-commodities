// painel.js — viagens salvas no localStorage

const STORAGE_KEY = 'freteagro_viagens';

function carregarViagens() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch { return []; }
}

function salvarStorage(viagens) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(viagens));
}

function salvarViagem() {
  const dados = lerFormulario();
  const r = calcularViagem(dados);

  const viagem = {
    id: Date.now(),
    data: new Date().toLocaleDateString('pt-BR'),
    destino: dados.destino,
    distancia: dados.distancia,
    diesel: dados.diesel,
    consumo: dados.consumo,
    carga: dados.carga,
    pedagio: dados.pedagio,
    motorista: dados.motorista,
    outros: dados.outros,
    total: r.total,
    porTon: r.porTon,
    porKm: r.porKm,
    litros: r.litros,
    custoComb: r.custoComb,
  };

  const viagens = carregarViagens();
  viagens.unshift(viagem);
  if (viagens.length > 50) viagens.splice(50);
  salvarStorage(viagens);
  renderizarPainel();

  // feedback visual
  const btn = document.querySelector('[onclick="salvarViagem()"]');
  const original = btn.textContent;
  btn.textContent = '✓ Salvo!';
  btn.style.background = '#1D9E75';
  setTimeout(() => { btn.textContent = original; btn.style.background = ''; }, 1800);
}

function excluirViagem(id) {
  const viagens = carregarViagens().filter(v => v.id !== id);
  salvarStorage(viagens);
  renderizarPainel();
}

function renderizarPainel() {
  const viagens = carregarViagens();
  const vazio = document.getElementById('painel-vazio');
  const lista = document.getElementById('painel-lista');

  if (!viagens.length) {
    vazio.style.display = 'block';
    lista.innerHTML = '';
    return;
  }

  vazio.style.display = 'none';
  lista.innerHTML = viagens.map(v => `
    <div class="painel-item">
      <div>
        <div class="painel-rota">Sinop → ${v.destino}</div>
        <div class="painel-meta">${v.data} · ${fmt(v.distancia)} km · ${v.carga} ton · Diesel R$ ${fmtD(v.diesel)}/L</div>
      </div>
      <div>
        <div class="painel-total">${fmtR(v.total)}</div>
        <div class="painel-por-ton">${fmtR(v.porTon)}/ton</div>
      </div>
      <div class="painel-actions">
        <button class="btn btn-outline btn-sm" onclick="exportarPDFViagem(${v.id})">PDF</button>
        <button class="btn btn-outline btn-sm" onclick="excluirViagem(${v.id})" style="color:#A32D2D;border-color:#f0b0b0">✕</button>
      </div>
    </div>
  `).join('');
}

function exportarPDFViagem(id) {
  const viagem = carregarViagens().find(v => v.id === id);
  if (viagem) gerarPDF(viagem);
}