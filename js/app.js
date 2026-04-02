// app.js — inicialização geral

document.addEventListener('DOMContentLoaded', () => {
  // Cálculo inicial
  atualizarResultado();

  // Renderiza painel e comparativo
  renderizarPainel();
  renderizarComparacao();

  // Data no resultado
  document.getElementById('result-date').textContent =
    new Date().toLocaleDateString('pt-BR');

  // Adiciona rota atual à comparação automaticamente com preset inicial
  rotasComparacao.push({
    destino: 'Porto de Miritituba (PA)',
    distancia: 1400,
    diesel: 6.20,
    consumo: 3.0,
    carga: 45,
    pedagio: 850,
    motorista: 1200,
    outros: 400,
    litros: 1400 / 3.0,
    custoComb: (1400 / 3.0) * 6.20,
    total: (1400 / 3.0) * 6.20 + 850 + 1200 + 400,
    porTon: ((1400 / 3.0) * 6.20 + 850 + 1200 + 400) / 45,
    porKm: ((1400 / 3.0) * 6.20 + 850 + 1200 + 400) / 1400,
  });
  renderizarComparacao();

  // Impacto inicial nas commodities
  atualizarImpacto();
});