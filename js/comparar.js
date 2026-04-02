// comparar.js — comparação de rotas

let rotasComparacao = [];

function abrirModalComparacao() {
  document.getElementById('modal-overlay').classList.add('open');
}

function fecharModal() {
  document.getElementById('modal-overlay').classList.remove('open');
}

function adicionarComparacao() {
  if (rotasComparacao.length >= 3) {
    alert('Máximo de 3 rotas para comparar.');
    return;
  }

  const destino  = document.getElementById('m-destino').value || 'Destino';
  const distancia = parseFloat(document.getElementById('m-km').value) || 0;
  const diesel   = parseFloat(document.getElementById('m-diesel').value) || 0;
  const consumo  = parseFloat(document.getElementById('m-consumo').value) || 1;
  const carga    = parseFloat(document.getElementById('m-carga').value) || 1;
  const pedagio  = parseFloat(document.getElementById('m-pedagio').value) || 0;
  const motorista = parseFloat(document.getElementById('m-motorista').value) || 0;

  const litros = distancia / consumo;
  const custoComb = litros * diesel;
  const total = custoComb + pedagio + motorista;
  const porTon = total / carga;
  const porKm = total / distancia;

  rotasComparacao.push({ destino, distancia, diesel, consumo, carga, pedagio, motorista, litros, custoComb, total, porTon, porKm });
  fecharModal();
  renderizarComparacao();
}

function removerComparacao(idx) {
  rotasComparacao.splice(idx, 1);
  renderizarComparacao();
}

function renderizarComparacao() {
  const grid = document.getElementById('comparativo-grid');

  if (!rotasComparacao.length) {
    grid.innerHTML = '<p class="comp-vazio">Nenhuma rota adicionada ainda. Clique em "+ Adicionar rota para comparar".</p>';
    return;
  }

  // identifica o menor custo total
  const menorTotal = Math.min(...rotasComparacao.map(r => r.total));

  grid.innerHTML = rotasComparacao.map((r, i) => {
    const melhor = r.total === menorTotal && rotasComparacao.length > 1;
    return `
      <div class="comp-card ${melhor ? 'melhor' : ''}">
        ${melhor ? '<div class="comp-badge">Melhor opção</div>' : ''}
        <button class="comp-remove" onclick="removerComparacao(${i})">✕</button>
        <div class="comp-title">Sinop → ${r.destino}</div>
        <div class="comp-row"><span>Distância</span><span>${fmt(r.distancia)} km</span></div>
        <div class="comp-row"><span>Litros</span><span>${fmt(r.litros)} L</span></div>
        <div class="comp-row"><span>Combustível</span><span>${fmtR(r.custoComb)}</span></div>
        <div class="comp-row"><span>Pedágios</span><span>${fmtR(r.pedagio)}</span></div>
        <div class="comp-row"><span>Motorista</span><span>${fmtR(r.motorista)}</span></div>
        <div class="comp-row"><span>Por tonelada</span><span>${fmtR(r.porTon)}</span></div>
        <div class="comp-row"><span>Por km</span><span>R$ ${fmtD(r.porKm)}</span></div>
        <div class="comp-total">${fmtR(r.total)}</div>
      </div>
    `;
  }).join('');
}