// pdf.js — exportação de relatório em HTML/PDF

function exportarPDF() {
  const dados = lerFormulario();
  const r = calcularViagem(dados);
  const viagem = { ...dados, ...r, data: new Date().toLocaleDateString('pt-BR') };
  gerarPDF(viagem);
}

function gerarPDF(v) {
  const precoSoja = parseFloat(document.getElementById('input-soja')?.value || 130);
  const precoMilho = parseFloat(document.getElementById('input-milho')?.value || 62);
  const valorTonSoja  = (precoSoja / 60) * 1000;
  const valorTonMilho = (precoMilho / 60) * 1000;
  const pctSoja  = valorTonSoja  > 0 ? fmtD(v.porTon / valorTonSoja  * 100) + '%' : '—';
  const pctMilho = valorTonMilho > 0 ? fmtD(v.porTon / valorTonMilho * 100) + '%' : '—';

  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>Relatório de Frete — FreteAgro</title>
<style>
  body { font-family: Arial, sans-serif; max-width: 720px; margin: 40px auto; color: #1a1a1a; font-size: 14px; padding: 0 20px; }
  h1 { font-size: 26px; font-weight: 800; color: #0F6E56; margin-bottom: 4px; }
  .sub { color: #888; font-size: 13px; margin-bottom: 32px; }
  .section { margin-bottom: 28px; }
  .section-title { font-size: 11px; text-transform: uppercase; letter-spacing: .08em; color: #999; margin-bottom: 12px; padding-bottom: 6px; border-bottom: 1px solid #eee; }
  .grid3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; margin-bottom: 16px; }
  .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px; }
  .metric { border: 1px solid #e5e5e5; border-radius: 10px; padding: 14px; text-align: center; }
  .metric-label { font-size: 10px; color: #999; text-transform: uppercase; letter-spacing: .05em; margin-bottom: 4px; }
  .metric-value { font-size: 20px; font-weight: 800; color: #1a1a1a; }
  .metric.green { background: #E1F5EE; border-color: #9FE1CB; }
  .metric.green .metric-value { color: #0F6E56; }
  .metric.amber { background: #FAEEDA; border-color: #FAC775; }
  .metric.amber .metric-value { color: #BA7517; }
  table { width: 100%; border-collapse: collapse; }
  td { padding: 10px 8px; border-bottom: 1px solid #f2f2f0; font-size: 13px; }
  td:last-child { text-align: right; font-weight: 600; }
  .total-row td { font-weight: 800; font-size: 15px; color: #0F6E56; border-top: 2px solid #0F6E56; border-bottom: none; }
  .info-box { background: #f5fdf9; border-left: 3px solid #5DCAA5; padding: 12px 16px; font-size: 12px; color: #555; border-radius: 0 8px 8px 0; margin-top: 16px; line-height: 1.7; }
  .footer { margin-top: 48px; font-size: 11px; color: #bbb; text-align: center; border-top: 1px solid #eee; padding-top: 16px; }
  @media print { body { margin: 20px; } }
</style>
</head>
<body>

<h1>Relatório de Viabilidade de Frete</h1>
<p class="sub">FreteAgro · Gerado em ${v.data}</p>

<div class="section">
  <p class="section-title">Dados da rota</p>
  <table>
    <tr><td>Origem</td><td>Sinop, MT</td></tr>
    <tr><td>Destino</td><td>${v.destino}</td></tr>
    <tr><td>Distância total</td><td>${fmt(v.distancia)} km</td></tr>
    <tr><td>Carga transportada</td><td>${v.carga} toneladas</td></tr>
    <tr><td>Tipo / Consumo do caminhão</td><td>${v.consumo} km/L</td></tr>
    <tr><td>Preço do diesel</td><td>R$ ${fmtD(v.diesel)}/L</td></tr>
  </table>
</div>

<div class="section">
  <p class="section-title">Resumo operacional</p>
  <div class="grid3">
    <div class="metric"><div class="metric-label">Litros necessários</div><div class="metric-value">${fmt(v.litros)} L</div></div>
    <div class="metric"><div class="metric-label">Custo combustível</div><div class="metric-value">${fmtR(v.custoComb)}</div></div>
    <div class="metric green"><div class="metric-label">Custo total</div><div class="metric-value">${fmtR(v.total)}</div></div>
  </div>
</div>

<div class="section">
  <p class="section-title">Detalhamento de custos</p>
  <table>
    <tr><td>Combustível</td><td>${fmtR(v.custoComb)}</td></tr>
    <tr><td>Pedágios</td><td>${fmtR(v.pedagio)}</td></tr>
    <tr><td>Motorista</td><td>${fmtR(v.motorista)}</td></tr>
    <tr><td>Outros custos</td><td>${fmtR(v.outros)}</td></tr>
    <tr class="total-row"><td>Total da viagem</td><td>${fmtR(v.total)}</td></tr>
  </table>
</div>

<div class="section">
  <p class="section-title">Indicadores de eficiência</p>
  <div class="grid2">
    <div class="metric"><div class="metric-label">Custo por tonelada</div><div class="metric-value">${fmtR(v.porTon)}</div></div>
    <div class="metric"><div class="metric-label">Custo por km</div><div class="metric-value">R$ ${fmtD(v.porKm)}</div></div>
  </div>
  <div class="grid2">
    <div class="metric amber"><div class="metric-label">% sobre soja (R$${precoSoja}/sc)</div><div class="metric-value">${pctSoja}</div></div>
    <div class="metric amber"><div class="metric-label">% sobre milho (R$${precoMilho}/sc)</div><div class="metric-value">${pctMilho}</div></div>
  </div>
  <div class="info-box">
    <strong>Interpretação:</strong> Para cada tonelada de soja transportada nessa rota, o frete representa <strong>${pctSoja}</strong> do valor de mercado da mercadoria. Em milho, esse impacto é de <strong>${pctMilho}</strong>.
  </div>
</div>

<p class="footer">
  Relatório gerado pelo FreteAgro — Calculadora de Viabilidade Logística para o Agronegócio · Sinop, MT<br/>
  Este documento é uma estimativa. Valores reais podem variar conforme condições de estrada, consumo real e negociações.
</p>

</body></html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'relatorio-frete-' + (v.destino || 'viagem').replace(/[^a-z0-9]/gi, '-').toLowerCase() + '-' + (v.data || '').replace(/\//g, '-') + '.html';
  a.click();
  URL.revokeObjectURL(url);
}