# Portal do Locador · Plurix Supermercados

Frontend standalone público para recebimento de **Notas Fiscais de Locação** (NFS-e e NF-e) emitidas pelos proprietários e administradores de imóveis alugados pelas investidas da Plurix (**Boa Supermercados**, **Amigão**, **Avenida** e **Paraná**).

Projeto desenvolvido em atendimento às novas diretrizes fiscais da **Reforma Tributária** sobre locação de imóveis.

---

## 🎨 Identidade Visual & Design System

O projeto adota 100% dos padrões oficiais do **Plurix Design System (PLX-UI)**:
- **Cores Principais:** Navy (`#01147E`), Azul Plurix (`#4FB9EA`), Verde Sucesso (`#16a34a` / `#8CC63F`).
- **Tipografia:** Fonte `Inter` com hierarquia visual corporativa.
- **Microinterações:** Cards interativos para seleção das redes, pills para espaços alocados, dropzone animada e feedback em tempo real.

---

## 🚀 Funcionalidades Principais

1. **Identificação do Locador:**
   - Campo CNPJ com máscara automática (`00.000.000/0000-00`) e **validação matemática oficial dos dígitos verificadores**.
   - Ícone de feedback visual imediato ao digitar um CNPJ válido.
   - Telefone com máscara dinâmica `(00) 00000-0000`.

2. **Destinação Inteligente (Select em Cascata):**
   - Seleção visual entre as 4 investidas:
     - **Boa Supermercados**
     - **Amigão**
     - **Avenida**
     - **Paraná**
   - Carregamento dinâmico em cascata das unidades e lojas da rede escolhida.
   - Seleção rápida de espaço alocado (*Loja Integral*, *Estacionamento*, *Doca / Logística*, *Galeria*, *Outro*).

3. **Leitura e Parser de XML em Tempo Real:**
   - Ao arrastar ou selecionar um arquivo `.xml`, o navegador faz a leitura imediata (`DOMParser`) sem precisar enviar ao backend primeiro.
   - Extrai automaticamente:
     - Número da Nota Fiscal
     - Data de Emissão e Competência
     - Valor Bruto da Locação
     - Valor Líquido e Deduções / Retenções
     - CNPJ e Razão Social do Prestador (autocompleta o formulário se estiver vazio).
   - Suporte a múltiplos layouts municipais de NFS-e (ABRASF, Padrão Nacional DPS) e NF-e.

4. **Emissão de Protocolo e Recibo:**
   - Geração de número de protocolo único: `PLX-LOC-AAAAMM-XXXXX`.
   - Tela final com resumo das informações enviadas.
   - Botão para **imprimir ou salvar recibo em PDF** com folha de estilo otimizada para impressão.

---

## 💻 Como Rodar e Testar Localmente

Por ser um projeto standalone (HTML5 + CSS + JavaScript Vanilla puro), **não necessita de build ou instalação de pacotes pesados**:

### Opção 1: Abrir diretamente no navegador
Dê dois cliques no arquivo `index.html` na pasta `portal-locadores` ou arraste para o Google Chrome / Edge.

### Opção 2: Via servidor local (VS Code Live Server ou Node)
```bash
# Na pasta portal-locadores:
npx serve .
# Ou com Python:
python -m http.server 3000
```
Acesse: `http://localhost:3000`

---

## 🔌 Conexão com o Backend do Framework Plurix

No arquivo `app.js`, a função de submissão do formulário (`formLocador.addEventListener('submit', ...)` já monta o payload completo:

```javascript
const payload = {
  protocolo: "PLX-LOC-202611-94821",
  dataHoraEnvio: "2026-11-27T18:00:00.000Z",
  locador: {
    cnpj: "12345678000199",
    razaoSocial: "Imobiliária Central Ltda",
    contatoNome: "Maria Silva",
    email: "financeiro@locador.com.br",
    telefone: "(11) 98765-4321"
  },
  imovel: {
    investida: "Boa Supermercados",
    unidadeLoja: "Loja 01 - Jundiaí (Centro)",
    espaco: "Loja Integral",
    codigoContrato: "CTR-2026-01"
  },
  competencia: "2026-11",
  notaFiscalXml: { ... },
  arquivosAnexados: ["nota_fiscal_locacao.xml", "danfe.pdf"]
};
```

Para plugar na API pública da VM externa, basta substituir a simulação de timeout pelo `fetch`:
```javascript
const response = await fetch('https://api-externa.plurix.com.br/api/locadores/receber-nota', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(payload)
});
```

