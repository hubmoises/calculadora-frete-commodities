# FreteAgro 🚛

> Calculadora de viabilidade logística para o agronegócio do Centro-Oeste

Ferramenta web desenvolvida para produtores e transportadores da região de Sinop (MT), onde o custo do frete representa entre 30% e 45% do valor de escoamento da safra. O FreteAgro permite calcular o custo real de cada viagem, comparar rotas e entender o impacto do frete sobre o valor das commodities.

---

## ✨ Funcionalidades

- **Calculadora em tempo real** — insira distância, consumo, diesel, pedágios e veja o custo instantaneamente
- **Rotas pré-configuradas** — Miritituba, Itacoatiara, Cuiabá, Santos, Rondonópolis
- **Comparação de rotas** — compare até 3 rotas lado a lado para escolher o melhor escoamento
- **Painel de viagens** — salve e gerencie histórico de cálculos (localStorage)
- **Impacto nas commodities** — veja quanto o frete representa sobre soja, milho e algodão
- **Exportar PDF** — relatório completo pronto para enviar pelo WhatsApp ao gerente da fazenda

---

## 🗂️ Estrutura do projeto

```
frete-agro/
├── index.html          # Estrutura e layout principal
├── css/
│   └── style.css       # Estilos completos (variáveis, componentes, responsivo)
└── js/
    ├── calc.js         # Lógica principal de cálculo
    ├── painel.js       # Viagens salvas (localStorage)
    ├── comparar.js     # Comparação de rotas
    ├── commodities.js  # Cotações e cálculo de impacto
    ├── pdf.js          # Exportação do relatório HTML/PDF
    └── app.js          # Inicialização geral
```

---

## 🚀 Como rodar
🔗 Ou acesse direto sem instalar: [freteagro.vercel.app](https://freteagro.vercel.app)

Não precisa de servidor, framework ou instalação.

1. Clone o repositório:
   ```bash
   git clone https://github.com/hubmoises/freteagro
   ```
2. Abra o arquivo `index.html` no navegador — ou use a extensão **Live Server** no VS Code para hot reload.

---

## 🛠️ Tecnologias

- **HTML5** semântico
- **CSS3** com variáveis customizadas e Grid/Flexbox
- **JavaScript puro (Vanilla JS)** — sem frameworks, sem dependências
- **localStorage** para persistência de dados no navegador
- **Google Fonts** — Syne (display) + DM Sans (corpo)

---

## 📐 Decisões de design

| Decisão | Motivo |
|---|---|
| JS puro sem framework | Sem build, sem dependências, abre em qualquer máquina |
| localStorage para histórico | Não precisa de backend — funciona offline |
| Exportação em HTML | O arquivo abre no celular sem app — fácil de enviar no WhatsApp |
| Tipografia Syne + DM Sans | Visual profissional, diferenciado do genérico |
| Rotas pré-configuradas | Reduz atrito para o usuário da região |

---

## 📊 Fórmulas utilizadas

```
Litros necessários  = Distância (km) ÷ Consumo (km/L)
Custo combustível   = Litros × Preço do diesel
Custo total         = Combustível + Pedágios + Motorista + Outros
Custo por tonelada  = Total ÷ Carga (ton)
Custo por km        = Total ÷ Distância
% sobre commodity   = (Custo/ton ÷ Valor de mercado/ton) × 100
```

---

## 🌱 Possíveis melhorias futuras

- [ ] Integração com API da ANP para preço do diesel em tempo real
- [ ] Mapa da rota com Google Maps API
- [ ] Modo escuro completo
- [ ] PWA (funcionar offline como app)
- [ ] Multiusuário com backend (Node.js + banco de dados)
- [ ] Exportação em PDF nativo via biblioteca (jsPDF)

---

## 👤 Autor

Desenvolvido por **moises da silva melo** como projeto de portfólio.

> *"Em Sinop, o frete é o que mais come o lucro do produtor."*
> Esse projeto nasceu para dar clareza a esse custo.
>
> ## 🔗 Acesse o projeto

[freteagro.vercel.app](https://freteagro.vercel.app)

---

## 📄 Licença

MIT — use, modifique e distribua livremente.
