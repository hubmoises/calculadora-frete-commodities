// commodities.js — cotações e impacto do frete

const commodities = {
  soja:    { nome: 'Soja',    unidade: 'sc', pesoKg: 60,  sufixo: '/sc' },
  milho:   { nome: 'Milho',   unidade: 'sc', pesoKg: 60,  sufixo: '/sc' },
  algodao: { nome: 'Algodão', unidade: '@',  pesoKg: 15,  sufixo: '/@'  },
};

function atualizarCommodity(key, valor) {
  const c = commodities[key];
  const preco = parseFloat(valor) || 0;
  document.getElementById('price-' + key).textContent =
    'R$ ' + fmtD(preco) + c.sufixo;
  atualizarImpacto();
}

function atualizarImpacto() {
  const dados = lerFormulario();
  if (!dados.distancia || !dados.carga) return;

  const r = calcularViagem(dados);
  const impactoDiv = document.getElementById('impacto-frete');

  const itens = Object.entries(commodities).map(([key, c]) => {
    const preco = parseFloat(document.getElementById('input-' + key)?.value || 0);
    const valorTon = (preco / c.pesoKg) * 1000;
    const pct = valorTon > 0 ? (r.porTon / valorTon * 100) : 0;
    return `
      <div class="impacto-item">
        <div class="impacto-label">${c.nome} — impacto por tonelada</div>
        <div class="impacto-value">${fmtD(pct)}%</div>
        <div class="impacto-sub">do valor de mercado vai para o frete</div>
      </div>
    `;
  }).join('');

  impactoDiv.innerHTML = `
    <p class="impacto-title">Impacto do frete sobre a safra</p>
    <p style="font-size:12px;color:#6b6b6b;margin-bottom:16px">
      Baseado em: Sinop → ${dados.destino || 'destino'} · ${fmtR(r.porTon)}/ton
    </p>
    <div class="impacto-grid">${itens}</div>
  `;
}