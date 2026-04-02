// calc.js — lógica principal de cálculo

function fmt(n) {
  return n.toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}
function fmtD(n) {
  return n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function fmtR(n) {
  return 'R$ ' + fmt(n);
}

function calcularViagem(dados) {
  const litros = dados.distancia / dados.consumo;
  const custoComb = litros * dados.diesel;
  const total = custoComb + dados.pedagio + dados.motorista + dados.outros;
  const porTon = total / dados.carga;
  const porKm = total / dados.distancia;

  // % sobre soja (padrão R$130/sc 60kg)
  const precoSoja = parseFloat(document.getElementById('input-soja')?.value || 130);
  const valorTonSoja = (precoSoja / 60) * 1000;
  const pctSoja = (porTon / valorTonSoja) * 100;

  return { litros, custoComb, total, porTon, porKm, pctSoja };
}

function lerFormulario() {
  return {
    destino:   document.getElementById('destino').value,
    distancia: parseFloat(document.getElementById('distancia').value) || 0,
    diesel:    parseFloat(document.getElementById('diesel').value) || 0,
    consumo:   parseFloat(document.getElementById('consumo').value) || 1,
    carga:     parseFloat(document.getElementById('carga').value) || 1,
    pedagio:   parseFloat(document.getElementById('pedagio').value) || 0,
    motorista: parseFloat(document.getElementById('motorista').value) || 0,
    outros:    parseFloat(document.getElementById('outros').value) || 0,
  };
}

function atualizarResultado() {
  const dados = lerFormulario();
  const r = calcularViagem(dados);

  document.getElementById('result-route').textContent = 'Sinop → ' + (dados.destino || 'destino');
  document.getElementById('result-date').textContent = new Date().toLocaleDateString('pt-BR');

  document.getElementById('r-litros').textContent = fmt(r.litros);
  document.getElementById('r-comb').textContent = fmtR(r.custoComb);
  document.getElementById('r-total').textContent = fmtR(r.total);
  document.getElementById('r-ton').textContent = fmtR(r.porTon);
  document.getElementById('r-km').textContent = 'R$ ' + fmtD(r.porKm);
  document.getElementById('r-pct').textContent = fmtD(r.pctSoja) + '%';

  document.getElementById('b-comb').textContent = fmtR(r.custoComb);
  document.getElementById('b-ped').textContent = fmtR(dados.pedagio);
  document.getElementById('b-mot').textContent = fmtR(dados.motorista);
  document.getElementById('b-out').textContent = fmtR(dados.outros);
  document.getElementById('b-total').textContent = fmtR(r.total);

  // atualiza impacto nas commodities também
  if (typeof atualizarImpacto === 'function') atualizarImpacto();
}

// Presets de rota
document.querySelectorAll('.preset').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.preset').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('distancia').value = btn.dataset.km;
    document.getElementById('destino').value = btn.dataset.dest;
    atualizarResultado();
  });
});

// Tipo de caminhão
document.getElementById('tipo').addEventListener('change', () => {
  const v = document.getElementById('tipo').value;
  if (v !== 'custom') document.getElementById('consumo').value = v;
  atualizarResultado();
});

// Inputs disparam cálculo
['distancia','diesel','consumo','carga','pedagio','motorista','outros','destino'].forEach(id => {
  document.getElementById(id)?.addEventListener('input', atualizarResultado);
});