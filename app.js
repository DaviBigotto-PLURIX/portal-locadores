/**
 * ============================================================================
 * PORTAL DO LOCADOR PLURIX - APP.JS
 * Lógica do formulário, validações de CNPJ, parser de XML e emissão de protocolo.
 * ============================================================================
 */

// 1. Dicionário de Lojas por Investida (Redes Oficiais Plurix)
const LOJAS_INVESTIDAS = {
  'Boa Supermercados': [
    { id: 'BOA-01', nome: 'Loja 01 - Jundiaí (Centro)' },
    { id: 'BOA-02', nome: 'Loja 02 - Jundiaí (Ponte São João)' },
    { id: 'BOA-03', nome: 'Loja 03 - Jundiaí (Vila Arens)' },
    { id: 'BOA-04', nome: 'Loja 04 - Jundiaí (Hortolândia)' },
    { id: 'BOA-05', nome: 'Loja 05 - Jundiaí (Retiro)' },
    { id: 'BOA-06', nome: 'Loja 06 - Várzea Paulista' },
    { id: 'BOA-08', nome: 'Loja 08 - Campo Limpo Paulista' },
    { id: 'BOA-10', nome: 'Loja 10 - Jundiaí (Caxambu)' },
    { id: 'BOA-12', nome: 'Loja 12 - Cabreúva (Jacaré)' },
    { id: 'BOA-14', nome: 'Loja 14 - Francisco Morato' },
    { id: 'BOA-16', nome: 'Loja 16 - Jundiaí (Eloy Chaves)' },
    { id: 'BOA-17', nome: 'Loja 17 - Franco da Rocha' },
    { id: 'BOA-21', nome: 'Loja 21 - Sorocaba (Maria Eugênia)' },
    { id: 'BOA-23', nome: 'Loja 23 - Sorocaba (Olga)' },
    { id: 'BOA-27', nome: 'Loja 27 - Jundiaí (Pedreira)' },
    { id: 'BOA-CD', nome: 'CD Logístico Jundiaí / Sede' },
    { id: 'BOA-OUTRO', nome: 'Outro Imóvel / Terreno' }
  ],
  'Amigão': [
    { id: 'AMG-01', nome: 'Loja 01 - Lins (Centro)' },
    { id: 'AMG-02', nome: 'Loja 02 - Lins (Junqueira)' },
    { id: 'AMG-05', nome: 'Loja 05 - Marília' },
    { id: 'AMG-08', nome: 'Loja 08 - Araçatuba' },
    { id: 'AMG-12', nome: 'Loja 12 - Birigui' },
    { id: 'AMG-15', nome: 'Loja 15 - São José do Rio Preto' },
    { id: 'AMG-18', nome: 'Loja 18 - Promissão' },
    { id: 'AMG-22', nome: 'Loja 22 - Penápolis' },
    { id: 'AMG-59', nome: 'Loja 59 - Tupã' },
    { id: 'AMG-100', nome: 'Loja 100 - Fernandópolis' },
    { id: 'AMG-CD', nome: 'Centro de Distribuição Amigão' },
    { id: 'AMG-OUTRO', nome: 'Outro Imóvel / Terreno' }
  ],
  'Avenida': [
    { id: 'AVE-01', nome: 'Loja 01 - Assis (Rua Floriano)' },
    { id: 'AVE-02', nome: 'Loja 02 - Assis (Vila Operária)' },
    { id: 'AVE-04', nome: 'Loja 04 - Cândido Mota' },
    { id: 'AVE-07', nome: 'Loja 07 - Palmital' },
    { id: 'AVE-10', nome: 'Loja 10 - Paraguaçu Paulista' },
    { id: 'AVE-15', nome: 'Loja 15 - Ourinhos' },
    { id: 'AVE-20', nome: 'Loja 20 - Marília' },
    { id: 'AVE-25', nome: 'Loja 25 - Santa Cruz do Rio Pardo' },
    { id: 'AVE-52', nome: 'Loja 52 - Assis (Centro)' },
    { id: 'AVE-CD', nome: 'CD Casa Avenida' },
    { id: 'AVE-OUTRO', nome: 'Outro Imóvel / Terreno' }
  ],
  'Paraná': [
    { id: 'PRN-01', nome: 'Loja 01 - Campo Mourão (Centro)' },
    { id: 'PRN-02', nome: 'Loja 02 - Campo Mourão (Lar Paraná)' },
    { id: 'PRN-03', nome: 'Loja 03 - Cianorte' },
    { id: 'PRN-04', nome: 'Loja 04 - Goioerê' },
    { id: 'PRN-06', nome: 'Loja 06 - Ivaiporã' },
    { id: 'PRN-08', nome: 'Loja 08 - Maringá' },
    { id: 'PRN-10', nome: 'Loja 10 - Pitanga' },
    { id: 'PRN-ATACADO', nome: 'Paraná Atacado' },
    { id: 'PRN-CD', nome: 'CD Paraná' },
    { id: 'PRN-OUTRO', nome: 'Outro Imóvel / Terreno' }
  ]
};

// Estado da Aplicação (1 cartão por nota)
const INVESTIDAS_LISTA = [
  { nome: 'Boa Supermercados', label: 'Boa Supermercados', img: 'assets/boa.png' },
  { nome: 'Amigão', label: 'Amigão', img: 'assets/amigao.png' },
  { nome: 'Avenida', label: 'Avenida', img: 'assets/avenida.png' },
  { nome: 'Paraná', label: 'Paraná', img: 'assets/parana.png' }
];
const ESPACOS_LISTA = [
  { val: 'Loja Integral', label: 'Loja Integral (Prédio Inteiro)', icon: 'home' },
  { val: 'Estacionamento', label: 'Estacionamento', icon: 'car' },
  { val: 'Doca / Logística', label: 'Doca / Pátio de Carga', icon: 'truck' },
  { val: 'Galeria Comercial / Box', label: 'Galeria / Box', icon: 'layers' },
  { val: 'Outro', label: 'Outro Espaço', icon: 'more-horizontal' }
];
let nextNotaUid = 1;
const appState = {
  notas: []
};

// ============================================================================
// VALIDAÇÕES E MÁSCARAS
// ============================================================================

/**
 * Validação Matemática Oficial de CNPJ
 */
function validarCNPJ(cnpj) {
  cnpj = cnpj.replace(/[^\d]+/g, '');
  if (cnpj.length !== 14) return false;

  // Elimina sequências conhecidas inválidas
  if (/^(\d)\1{13}$/.test(cnpj)) return false;

  let tamanho = cnpj.length - 2;
  let numeros = cnpj.substring(0, tamanho);
  let digitos = cnpj.substring(tamanho);
  let soma = 0;
  let pos = tamanho - 7;

  for (let i = tamanho; i >= 1; i--) {
    soma += parseInt(numeros.charAt(tamanho - i), 10) * pos--;
    if (pos < 2) pos = 9;
  }

  let resultado = soma % 11 < 2 ? 0 : 11 - (soma % 11);
  if (resultado !== parseInt(digitos.charAt(0), 10)) return false;

  tamanho = tamanho + 1;
  numeros = cnpj.substring(0, tamanho);
  soma = 0;
  pos = tamanho - 7;

  for (let i = tamanho; i >= 1; i--) {
    soma += parseInt(numeros.charAt(tamanho - i), 10) * pos--;
    if (pos < 2) pos = 9;
  }

  resultado = soma % 11 < 2 ? 0 : 11 - (soma % 11);
  if (resultado !== parseInt(digitos.charAt(1), 10)) return false;

  return true;
}

/**
 * Validação Matemática Oficial de CPF
 */
function validarCPF(cpf) {
  cpf = cpf.replace(/[^\d]+/g, '');
  if (cpf.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(cpf)) return false;

  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += parseInt(cpf.charAt(i), 10) * (10 - i);
  }
  let resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(cpf.charAt(9), 10)) return false;

  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma += parseInt(cpf.charAt(i), 10) * (11 - i);
  }
  resto = (soma * 10) % 11;
  if (resto === 10 || resto === 11) resto = 0;
  return resto === parseInt(cpf.charAt(10), 10);
}

function validarCpfOuCnpj(doc) {
  const clean = String(doc || '').replace(/\D/g, '');
  if (clean.length === 11) return validarCPF(clean);
  if (clean.length === 14) return validarCNPJ(clean);
  return false;
}

/**
 * Aplica máscara dinâmica de CPF (até 11 dígitos) ou CNPJ (12 a 14 dígitos)
 */
function mascaraCpfOuCnpj(val) {
  const digits = val.replace(/\D/g, '').slice(0, 14);
  if (digits.length <= 11) {
    return digits
      .replace(/^(\d{3})(\d)/, '$1.$2')
      .replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/\.(\d{3})(\d)/, '.$1-$2');
  }
  return digits
    .replace(/^(\d{2})(\d)/, '$1.$2')
    .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/\.(\d{3})(\d)/, '.$1/$2')
    .replace(/(\d{4})(\d)/, '$1-$2');
}

function mascaraCNPJ(val) {
  return mascaraCpfOuCnpj(val);
}

/**
 * Aplica máscara de Telefone
 */
function mascaraTelefone(val) {
  val = val.replace(/\D/g, '').slice(0, 11);
  if (val.length > 10) {
    return val.replace(/^(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  }
  return val.replace(/^(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
}

// ============================================================================
// PARSER DE XML DE NOTA FISCAL (NFS-e e NF-e)
// ============================================================================

/**
 * Faz a leitura do XML no navegador e extrai informações chave da nota de locação
 */
function parseNotaFiscalXML(xmlContent) {
  try {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlContent, 'text/xml');

    // Verifica erro de parse
    const parserError = xmlDoc.querySelector('parsererror');
    if (parserError) {
      console.warn('Erro ao interpretar estrutura XML:', parserError.textContent);
      return null;
    }

    // Helper para buscar texto em múltiplas tags possíveis
    const findText = (selectors) => {
      for (const sel of selectors) {
        const el = xmlDoc.querySelector(sel);
        if (el && el.textContent.trim()) {
          return el.textContent.trim();
        }
      }
      return null;
    };

    // 1. Número da Nota (NFS-e, NF-e, CT-e)
    const numero = findText([
      'nNFSe', 'Numero', 'nNF', 'nCT', 'numeroNfse', 'numNf', 'infNfse > Numero', 'nDPS', 'identificacaoNfse > numero'
    ]) || 'Não identificado';

    // 2. Data de Emissão / Competência
    const dataEmissaoRaw = findText([
      'DataEmissao', 'dhEmi', 'dEmi', 'dataEmissaoNfse', 'Competencia'
    ]);
    let dataEmissao = 'Não identificada';
    let mesCompetencia = '';

    if (dataEmissaoRaw) {
      const d = new Date(dataEmissaoRaw);
      if (!isNaN(d.getTime())) {
        dataEmissao = d.toLocaleDateString('pt-BR');
        mesCompetencia = `${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
      } else {
        dataEmissao = dataEmissaoRaw.split('T')[0];
      }
    }

    // 3. Valor dos Serviços / Valor Total da Locação
    const valorBrutoStr = findText([
      'ValorServicos', 'vServ', 'vNF', 'vTPrest', 'vProd', 'valorServico', 'ValorTotal', 'valTotal'
    ]);
    let valorBruto = 0;
    if (valorBrutoStr) {
      valorBruto = parseFloat(valorBrutoStr.replace(',', '.'));
      if (isNaN(valorBruto)) valorBruto = 0;
    }

    // 4. Valor Líquido
    const valorLiquidoStr = findText([
      'ValorLiquidoNfse', 'vLiq', 'vRec', 'valorLiquido'
    ]);
    let valorLiquido = valorBruto;
    if (valorLiquidoStr) {
      const v = parseFloat(valorLiquidoStr.replace(',', '.'));
      if (!isNaN(v) && v > 0) valorLiquido = v;
    }
    if (!valorBruto && valorLiquido > 0) valorBruto = valorLiquido;

    // 5. Deduções / Retenções
    const retencoes = Math.max(0, valorBruto - valorLiquido);

    // 6. CNPJ do Prestador (Locador)
    const cnpjPrestador = findText([
      'PrestadorServico > IdentificacaoPrestador > CpfCnpj > Cnpj',
      'emit > CNPJ',
      'prestador > cnpj',
      'CpfCnpj > Cnpj'
    ]);

    // 7. Chave ou Código de Verificação
    const chaveOuCodigo = findText([
      'CodigoVerificacao', 'chNFe', 'chCTe', 'codigoAutenticidade', 'ChaveAcesso'
    ]) || xmlDoc.querySelector('infNFSe')?.getAttribute('Id') || '';

    // 8. Razão Social do Prestador
    const razaoPrestador = findText([
      'PrestadorServico > RazaoSocial',
      'emit > xNome',
      'prestador > razaoSocial'
    ]) || '';

    return {
      numero,
      dataEmissao,
      mesCompetencia,
      valorBruto,
      valorLiquido,
      retencoes,
      cnpjPrestador,
      razaoPrestador,
      chaveOuCodigo
    };
  } catch (err) {
    console.error('Falha ao processar arquivo XML:', err);
    return null;
  }
}

// ============================================================================
// INICIALIZAÇÃO DA INTERFACE & EVENT LISTENERS
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  const cnpjInput = document.getElementById('inputCnpj');
  const razaoInput = document.getElementById('inputRazaoSocial');
  const telInput = document.getElementById('inputTelefone');
  const emailInput = document.getElementById('inputEmail');
  const nomeContatoInput = document.getElementById('inputNomeContato');
  const inputCompetencia = document.getElementById('inputCompetencia');
  const notasContainer = document.getElementById('notasCardsContainer');
  const btnAddNota = document.getElementById('btnAddNota');
  const formLocador = document.getElementById('formLocador');
  const successScreen = document.getElementById('successScreen');
  const portalFormCard = document.getElementById('portalFormCard');

  if (inputCompetencia) {
    const hoje = new Date();
    inputCompetencia.value = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}`;
  }

  cnpjInput.addEventListener('input', (e) => {
    e.target.value = mascaraCpfOuCnpj(e.target.value);
    const clean = e.target.value.replace(/\D/g, '');
    if (clean.length === 11 || clean.length === 14) {
      const ok = validarCpfOuCnpj(clean);
      cnpjInput.classList.toggle('is-valid', ok);
      cnpjInput.classList.toggle('is-invalid', !ok);
    } else {
      cnpjInput.classList.remove('is-valid', 'is-invalid');
    }
  });

  telInput.addEventListener('input', (e) => {
    e.target.value = mascaraTelefone(e.target.value);
  });

  function criarNotaEstado(templateNota) {
    return {
      uid: nextNotaUid++,
      investida: templateNota ? templateNota.investida : INVESTIDAS_LISTA[0].nome,
      unidadeLoja: templateNota ? templateNota.unidadeLoja : '',
      espacos: ['Loja Integral'],
      codigoContrato: '',
      observacoes: '',
      arquivos: [],
      xmlParsedInfo: null
    };
  }

  function atualizarResumoXmlNota(nota) {
    const xmlFiles = nota.arquivos.filter((a) => a.type === 'xml' && a.parsedData);
    if (xmlFiles.length === 0) {
      nota.xmlParsedInfo = null;
      return;
    }
    const numeros = [];
    let somaBruto = 0;
    let somaLiquido = 0;
    let somaRetencoes = 0;
    let primeiraEmissao = '';
    let primeiraChave = '';

    xmlFiles.forEach((f) => {
      const d = f.parsedData;
      if (d.numero && d.numero !== 'Não identificado' && !numeros.includes(d.numero)) {
        numeros.push(d.numero);
      }
      somaBruto += Number(d.valorBruto || 0);
      somaLiquido += Number(d.valorLiquido || 0);
      somaRetencoes += Number(d.retencoes || 0);
      if (!primeiraEmissao && d.dataEmissao) primeiraEmissao = d.dataEmissao;
      if (!primeiraChave && d.chaveOuCodigo) primeiraChave = d.chaveOuCodigo;
    });

    nota.xmlParsedInfo = {
      numero: numeros.length ? numeros.join(', ') : 'Não identificado',
      dataEmissao: primeiraEmissao,
      valorBruto: somaBruto,
      valorLiquido: somaLiquido,
      retencoes: somaRetencoes,
      chaveOuCodigo: primeiraChave
    };
  }

  function processarArquivosNota(nota, files) {
    const validFiles = Array.from(files).filter((f) => {
      const ext = f.name.split('.').pop().toLowerCase();
      return ext === 'xml' || ext === 'pdf';
    });

    if (validFiles.length === 0) {
      alert('Por favor, envie apenas arquivos no formato .XML ou .PDF.');
      return;
    }

    let temXml = nota.arquivos.some((a) => a.type === 'xml');
    let temPdf = nota.arquivos.some((a) => a.type === 'pdf');
    const aceitos = [];
    let bloqueadoPorLimite = false;

    validFiles.forEach((file) => {
      const ext = file.name.split('.').pop().toLowerCase();
      if (nota.arquivos.some((a) => a.file.name === file.name && a.file.size === file.size)) return;
      if (ext === 'xml') {
        if (temXml) { bloqueadoPorLimite = true; return; }
        temXml = true;
        aceitos.push(file);
      } else {
        if (temPdf) { bloqueadoPorLimite = true; return; }
        temPdf = true;
        aceitos.push(file);
      }
    });

    if (bloqueadoPorLimite) {
      alert('Cada cartão aceita apenas 1 XML e 1 PDF da mesma nota.\n\nPara enviar outras notas fiscais, clique em "Adicionar outra nota fiscal" abaixo.');
    }

    if (aceitos.length === 0) return;

    let pendentes = aceitos.length;
    const concluir = () => {
      pendentes--;
      if (pendentes <= 0) {
        atualizarResumoXmlNota(nota);
        renderizarNotas();
      }
    };

    aceitos.forEach((file) => {
      const ext = file.name.split('.').pop().toLowerCase();
      const outroComMesmoArquivo = appState.notas.find(
        (n) => n.uid !== nota.uid && n.arquivos.some((a) => a.file.name === file.name && a.file.size === file.size)
      );
      if (outroComMesmoArquivo) {
        const idxOutro = appState.notas.indexOf(outroComMesmoArquivo) + 1;
        alert(`O arquivo "${file.name}" já foi anexado na Nota Fiscal #${idxOutro}. Não é permitido enviar a mesma nota em duplicidade.`);
        concluir();
        return;
      }

      if (ext === 'xml') {
        const reader = new FileReader();
        reader.onload = (e) => {
          const parsed = parseNotaFiscalXML(e.target.result);
          const outroMesmaNf = appState.notas.find((n) => {
            if (n.uid === nota.uid || !n.xmlParsedInfo) return false;
            if (parsed.chaveOuCodigo && n.xmlParsedInfo.chaveOuCodigo && parsed.chaveOuCodigo === n.xmlParsedInfo.chaveOuCodigo) {
              return true;
            }
            return parsed.numero && parsed.numero !== 'Não identificado'
              && n.xmlParsedInfo.numero === parsed.numero
              && Number(parsed.valorLiquido || 0) === Number(n.xmlParsedInfo.valorLiquido || 0);
          });
          if (outroMesmaNf) {
            const idxOutro = appState.notas.indexOf(outroMesmaNf) + 1;
            alert(`Esta nota fiscal (NF ${parsed.numero}) já foi anexada na Nota Fiscal #${idxOutro}. Não é permitido enviar a mesma nota duas vezes.`);
            concluir();
            return;
          }
          nota.arquivos.push({ file, type: 'xml', parsedData: parsed });
          concluir();
        };
        reader.onerror = () => concluir();
        reader.readAsText(file);
      } else {
        nota.arquivos.push({ file, type: 'pdf', parsedData: null });
        concluir();
      }
    });
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatarMoeda(v) {
    return Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  function renderizarNotas() {
    notasContainer.innerHTML = '';

    appState.notas.forEach((nota, idx) => {
      const card = document.createElement('div');
      card.className = 'nota-card';
      card.dataset.uid = String(nota.uid);

      const resumoParts = [];
      if (nota.xmlParsedInfo && nota.xmlParsedInfo.numero !== 'Não identificado') {
        resumoParts.push(`NF ${nota.xmlParsedInfo.numero}`);
      }
      if (nota.xmlParsedInfo && nota.xmlParsedInfo.valorLiquido > 0) {
        resumoParts.push(formatarMoeda(nota.xmlParsedInfo.valorLiquido));
      } else if (nota.arquivos.length > 0) {
        resumoParts.push(`${nota.arquivos.length} arquivo(s)`);
      }

      const lojas = LOJAS_INVESTIDAS[nota.investida] || [];

      card.innerHTML = `
        <div class="nota-card-head">
          <div class="nota-card-title">
            <span>Nota Fiscal #${idx + 1}</span>
            ${resumoParts.length ? `<span class="nota-card-resumo">${escapeHtml(resumoParts.join(' · '))}</span>` : ''}
          </div>
          ${appState.notas.length > 1 ? `<button type="button" class="btn-remove-nota" data-action="remove-nota">Remover</button>` : ''}
        </div>

        <div class="form-group" style="margin-bottom:16px;">
          <label class="form-label">
            <span>Rede / Investida Destinatária <span class="required">*</span></span>
          </label>
          <div class="investidas-grid">
            ${INVESTIDAS_LISTA.map((inv) => `
              <label class="investida-card ${nota.investida === inv.nome ? 'selected' : ''}" data-investida="${escapeHtml(inv.nome)}">
                <input type="radio" name="investida_${nota.uid}" value="${escapeHtml(inv.nome)}" ${nota.investida === inv.nome ? 'checked' : ''}>
                <div class="investida-logo-box">
                  <img src="${inv.img}" alt="${escapeHtml(inv.label)}" class="investida-logo-img">
                </div>
                <span class="investida-name">${escapeHtml(inv.label)}</span>
              </label>
            `).join('')}
          </div>
        </div>

        <div class="form-grid" style="margin-bottom:16px;">
          <div class="form-group col-span-2">
            <label class="form-label">
              <span>Unidade / Loja / CD <span class="required">*</span></span>
            </label>
            <div class="loja-picker" data-uid="${nota.uid}">
              <button type="button" class="loja-picker-btn ${nota.unidadeLoja ? '' : 'placeholder'}" aria-expanded="false">
                <span class="loja-picker-label">${escapeHtml(nota.unidadeLoja || 'Selecione a Unidade / Loja')}</span>
                <i data-lucide="chevron-down" style="width:16px; height:16px; flex-shrink:0; color:var(--text-muted);"></i>
              </button>
              <div class="loja-picker-menu">
                <input type="text" class="loja-picker-search" placeholder="Buscar loja, cidade ou CD...">
                <div class="loja-picker-list">
                  ${lojas.map((l) => `
                    <button type="button" class="loja-picker-opt ${nota.unidadeLoja === l.nome ? 'selected' : ''}" data-loja="${escapeHtml(l.nome)}">
                      <span>${escapeHtml(l.nome)}</span>
                      ${nota.unidadeLoja === l.nome ? '<i data-lucide="check" style="width:14px; height:14px;"></i>' : ''}
                    </button>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="form-group" style="margin-bottom:16px;">
          <label class="form-label">
            <span>Espaço Alocado <span class="required">*</span></span>
            <span class="helper">Selecione o espaço referente a esta nota</span>
          </label>
          <div class="espacos-pills-container">
            ${ESPACOS_LISTA.map((esp) => {
              const ativo = nota.espacos[0] === esp.val;
              return `
                <label class="espaco-pill ${ativo ? 'selected' : ''}">
                  <input type="radio" name="espaco_${nota.uid}" value="${escapeHtml(esp.val)}" ${ativo ? 'checked' : ''}>
                  <i data-lucide="${esp.icon}" style="width:14px; height:14px;"></i>
                  <span>${escapeHtml(esp.label)}</span>
                </label>
              `;
            }).join('')}
          </div>
        </div>

        <div class="form-group" style="margin-bottom:14px;">
          <label class="form-label">
            <span>Anexar Nota Fiscal (1 XML e/ou 1 PDF desta nota) <span class="required">*</span></span>
          </label>
          ${nota.arquivos.length === 0 ? `
            <div class="dropzone-container nota-dropzone">
              <div class="dropzone-icon">
                <i data-lucide="upload-cloud" style="width:22px; height:22px;"></i>
              </div>
              <div class="dropzone-title">Clique aqui ou arraste o XML e/ou PDF desta nota</div>
              <div class="dropzone-subtitle">Envie apenas os arquivos desta nota fiscal (1 XML e/ou 1 PDF)</div>
              <div class="dropzone-formats">
                <span class="format-tag">.XML</span>
                <span class="format-tag">.PDF</span>
              </div>
              <div>
                <span class="nota-dropzone-cta">
                  <i data-lucide="folder-open" style="width:14px; height:14px;"></i>
                  <span>Selecionar arquivos</span>
                </span>
              </div>
              <input type="file" class="nota-file-input" accept=".xml,.pdf" multiple style="display:none;">
            </div>
          ` : ''}

          <div class="attached-files-list">
            ${nota.arquivos.map((item, fIdx) => `
              <div class="file-row">
                <div class="file-info">
                  <i data-lucide="${item.type === 'xml' ? 'file-code-2' : 'file-text'}" class="${item.type === 'xml' ? 'file-icon-xml' : 'file-icon-pdf'}" style="width:18px; height:18px;"></i>
                  <strong>${escapeHtml(item.file.name)}</strong>
                  <span style="color:var(--text-light); font-size:12px;">(${(item.file.size / 1024).toFixed(1)} KB)</span>
                </div>
                <button type="button" class="btn-remove-file" data-file-idx="${fIdx}" title="Remover arquivo">
                  <i data-lucide="trash-2" style="width:15px; height:15px;"></i>
                </button>
              </div>
            `).join('')}
          </div>

          ${nota.arquivos.length > 0 && nota.arquivos.length < 2 ? `
            <div>
              <button type="button" class="btn-add-complement">
                <i data-lucide="plus" style="width:14px; height:14px;"></i>
                <span>Anexar ${nota.arquivos.some((a) => a.type === 'xml') ? 'PDF' : 'XML'} complementar (opcional)</span>
              </button>
              <input type="file" class="nota-complement-input" accept="${nota.arquivos.some((a) => a.type === 'xml') ? '.pdf' : '.xml'}" style="display:none;">
            </div>
          ` : ''}

          ${nota.xmlParsedInfo ? `
            <div class="parsed-xml-card active">
              <div class="parsed-xml-badge">
                <i data-lucide="check-circle-2" style="width:14px; height:14px;"></i>
                <span>XML lido automaticamente</span>
              </div>
              <div class="parsed-meta-grid">
                <div class="meta-item">
                  <span class="meta-label">Nº da Nota</span>
                  <span class="meta-value">${escapeHtml(nota.xmlParsedInfo.numero)}</span>
                </div>
                <div class="meta-item">
                  <span class="meta-label">Data de Emissão</span>
                  <span class="meta-value">${escapeHtml(nota.xmlParsedInfo.dataEmissao || 'Não informada')}</span>
                </div>
                <div class="meta-item">
                  <span class="meta-label">Valor Líquido</span>
                  <span class="meta-value highlight">${formatarMoeda(nota.xmlParsedInfo.valorLiquido)}</span>
                </div>
                <div class="meta-item">
                  <span class="meta-label">Retenções</span>
                  <span class="meta-value">${formatarMoeda(nota.xmlParsedInfo.retencoes)}</span>
                </div>
              </div>
            </div>
          ` : ''}
        </div>

        <div class="form-grid">
          <div class="form-group">
            <label class="form-label">
              <span>Código do Contrato</span>
              <span class="helper">Opcional</span>
            </label>
            <input type="text" class="form-input nota-input-contrato" placeholder="Ex: LOC-042" value="${escapeHtml(nota.codigoContrato)}">
          </div>
          <div class="form-group">
            <label class="form-label">
              <span>Observações</span>
              <span class="helper">Opcional</span>
            </label>
            <input type="text" class="form-input nota-input-obs" placeholder="Detalhes adicionais desta nota" value="${escapeHtml(nota.observacoes)}">
          </div>
        </div>
      `;

      const removeNotaBtn = card.querySelector('[data-action="remove-nota"]');
      if (removeNotaBtn) {
        removeNotaBtn.addEventListener('click', () => {
          appState.notas = appState.notas.filter((n) => n.uid !== nota.uid);
          renderizarNotas();
        });
      }

      card.querySelectorAll('.investida-card').forEach((invCard) => {
        invCard.addEventListener('click', () => {
          const novaInv = invCard.dataset.investida;
          if (nota.investida !== novaInv) {
            nota.investida = novaInv;
            nota.unidadeLoja = '';
            renderizarNotas();
          }
        });
      });

      const lojaPicker = card.querySelector('.loja-picker');
      const lojaBtn = lojaPicker.querySelector('.loja-picker-btn');
      const lojaSearch = lojaPicker.querySelector('.loja-picker-search');
      const lojaList = lojaPicker.querySelector('.loja-picker-list');

      lojaBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const vaiAbrir = !lojaPicker.classList.contains('open');
        document.querySelectorAll('.loja-picker.open').forEach((p) => {
          p.classList.remove('open');
          const b = p.querySelector('.loja-picker-btn');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        if (vaiAbrir) {
          lojaPicker.classList.add('open');
          lojaBtn.setAttribute('aria-expanded', 'true');
          lojaSearch.value = '';
          lojaList.querySelectorAll('.loja-picker-opt').forEach((o) => { o.style.display = ''; });
          const emptyEl = lojaList.querySelector('.loja-picker-empty');
          if (emptyEl) emptyEl.remove();
          setTimeout(() => lojaSearch.focus(), 10);
        }
      });

      lojaPicker.querySelector('.loja-picker-menu').addEventListener('click', (e) => {
        e.stopPropagation();
      });

      lojaSearch.addEventListener('input', () => {
        const termo = lojaSearch.value.trim().toLowerCase();
        let visiveis = 0;
        lojaList.querySelectorAll('.loja-picker-opt').forEach((opt) => {
          const match = !termo || opt.dataset.loja.toLowerCase().includes(termo);
          opt.style.display = match ? '' : 'none';
          if (match) visiveis++;
        });
        let emptyEl = lojaList.querySelector('.loja-picker-empty');
        if (visiveis === 0) {
          if (!emptyEl) {
            emptyEl = document.createElement('div');
            emptyEl.className = 'loja-picker-empty';
            emptyEl.textContent = 'Nenhuma unidade encontrada.';
            lojaList.appendChild(emptyEl);
          }
        } else if (emptyEl) {
          emptyEl.remove();
        }
      });

      lojaList.querySelectorAll('.loja-picker-opt').forEach((opt) => {
        opt.addEventListener('click', () => {
          nota.unidadeLoja = opt.dataset.loja;
          lojaPicker.classList.remove('open');
          renderizarNotas();
        });
      });

      card.querySelectorAll('.espaco-pill input[type="radio"]').forEach((rb) => {
        rb.addEventListener('change', () => {
          card.querySelectorAll('.espaco-pill').forEach((p) => p.classList.remove('selected'));
          const pill = rb.closest('.espaco-pill');
          if (pill && rb.checked) pill.classList.add('selected');
          nota.espacos = rb.checked && rb.value ? [rb.value] : [];
        });
      });

      const dropzone = card.querySelector('.nota-dropzone');
      const fileInput = card.querySelector('.nota-file-input');
      if (dropzone && fileInput) {
        dropzone.addEventListener('click', () => fileInput.click());
        fileInput.addEventListener('change', (e) => {
          if (e.target.files && e.target.files.length) {
            processarArquivosNota(nota, e.target.files);
          }
          fileInput.value = '';
        });
        ['dragenter', 'dragover'].forEach((ev) => {
          dropzone.addEventListener(ev, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropzone.classList.add('dragover');
          });
        });
        ['dragleave', 'drop'].forEach((ev) => {
          dropzone.addEventListener(ev, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropzone.classList.remove('dragover');
          });
        });
        dropzone.addEventListener('drop', (e) => {
          if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
            processarArquivosNota(nota, e.dataTransfer.files);
          }
        });
      }

      const btnComp = card.querySelector('.btn-add-complement');
      const inpComp = card.querySelector('.nota-complement-input');
      if (btnComp && inpComp) {
        btnComp.addEventListener('click', () => inpComp.click());
        inpComp.addEventListener('change', (e) => {
          if (e.target.files && e.target.files.length) {
            processarArquivosNota(nota, e.target.files);
          }
          inpComp.value = '';
        });
      }

      card.querySelectorAll('.btn-remove-file').forEach((btn) => {
        btn.addEventListener('click', () => {
          const fIdx = parseInt(btn.dataset.fileIdx, 10);
          const removed = nota.arquivos.splice(fIdx, 1)[0];
          if (removed && removed.type === 'xml') {
            atualizarResumoXmlNota(nota);
          }
          renderizarNotas();
        });
      });

      card.querySelector('.nota-input-contrato').addEventListener('input', (e) => {
        nota.codigoContrato = e.target.value;
      });
      card.querySelector('.nota-input-obs').addEventListener('input', (e) => {
        nota.observacoes = e.target.value;
      });

      notasContainer.appendChild(card);
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  document.addEventListener('click', () => {
    document.querySelectorAll('.loja-picker.open').forEach((p) => {
      p.classList.remove('open');
      const b = p.querySelector('.loja-picker-btn');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.loja-picker.open').forEach((p) => {
        p.classList.remove('open');
        const b = p.querySelector('.loja-picker-btn');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
    }
  });

  appState.notas.push(criarNotaEstado(null));
  renderizarNotas();

  if (btnAddNota) {
    btnAddNota.addEventListener('click', () => {
      const ultima = appState.notas[appState.notas.length - 1] || null;
      appState.notas.push(criarNotaEstado(ultima));
      renderizarNotas();
      const cards = notasContainer.querySelectorAll('.nota-card');
      const novoCard = cards[cards.length - 1];
      if (novoCard) novoCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  const lerArquivoBase64 = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Falha ao ler arquivo ' + file.name));
    reader.readAsDataURL(file);
  });

  formLocador.addEventListener('submit', async (e) => {
    e.preventDefault();

    const cnpjClean = cnpjInput.value.replace(/\D/g, '');
    if (!validarCpfOuCnpj(cnpjClean)) {
      alert('Por favor, informe um CPF ou CNPJ válido para o locador.');
      cnpjInput.focus();
      return;
    }

    for (let i = 0; i < appState.notas.length; i++) {
      const n = appState.notas[i];
      const num = i + 1;
      if (!n.investida) {
        alert(`Selecione a Rede / Investida da Nota Fiscal #${num}.`);
        return;
      }
      if (!n.unidadeLoja) {
        alert(`Selecione a Unidade / Loja da Nota Fiscal #${num}.`);
        const btn = notasContainer.querySelector(`.nota-card[data-uid="${n.uid}"] .loja-picker-btn`);
        if (btn) btn.focus();
        return;
      }
      if (!n.espacos || n.espacos.length === 0) {
        alert(`Selecione ao menos um Espaço Alocado na Nota Fiscal #${num}.`);
        return;
      }
      if (!n.arquivos || n.arquivos.length === 0) {
        alert(`Anexe o arquivo XML ou PDF da Nota Fiscal #${num}.`);
        return;
      }
    }

    const btnSubmit = document.getElementById('btnSubmit');
    const originalBtnHtml = btnSubmit.innerHTML;
    btnSubmit.disabled = true;

    const locador = {
      cnpj: cnpjClean,
      cnpjFormatado: mascaraCpfOuCnpj(cnpjClean),
      razaoSocial: razaoInput.value.trim(),
      contatoNome: nomeContatoInput ? nomeContatoInput.value.trim() : '',
      email: emailInput.value.trim(),
      telefone: telInput.value.trim()
    };

    const apiEndpoint = window.PORTAL_API_URL || 'https://ferramentas.plurix.com/api/public/notas-locacao';
    const enviados = [];

    try {
      for (let i = 0; i < appState.notas.length; i++) {
        const nota = appState.notas[i];
        btnSubmit.innerHTML = `
          <span class="spinner" style="width:16px; height:16px; border:2px solid #fff; border-top-color:transparent; border-radius:50%; display:inline-block; animation:spin 0.6s linear infinite;"></span>
          <span>Transmitindo Nota ${i + 1} de ${appState.notas.length}...</span>
        `;

        const agora = new Date();
        const anoMes = `${agora.getFullYear()}${String(agora.getMonth() + 1).padStart(2, '0')}`;
        const randNum = Math.floor(10000 + Math.random() * 90000);
        const protocolo = `PLX-LOC-${anoMes}-${randNum}`;

        const arquivosSerializados = await Promise.all(
          nota.arquivos.map(async (a) => ({
            name: a.file.name,
            type: a.type,
            size: a.file.size,
            parsedData: a.parsedData || null,
            contentBase64: await lerArquivoBase64(a.file)
          }))
        );

        const xmlInfo = nota.xmlParsedInfo || {};
        const espacoStr = nota.espacos.join(', ');
        const apiBody = {
          protocolo,
          cnpjLocador: locador.cnpjFormatado,
          razaoSocial: locador.razaoSocial,
          nomeContato: locador.contatoNome,
          emailRecibo: locador.email,
          telefone: locador.telefone,
          investida: nota.investida,
          lojaId: nota.unidadeLoja,
          lojaNome: nota.unidadeLoja,
          espaco: espacoStr,
          competencia: inputCompetencia.value,
          numeroNf: xmlInfo.numero || nota.codigoContrato.trim() || 'S/N',
          dataEmissao: xmlInfo.dataEmissao || '',
          valorBruto: Number(xmlInfo.valorBruto || xmlInfo.valorLiquido || 0),
          valorLiquido: Number(xmlInfo.valorLiquido || xmlInfo.valorBruto || 0),
          retencoes: Number(xmlInfo.retencoes || 0),
          chaveCodigo: xmlInfo.chaveOuCodigo || '',
          observacoes: nota.observacoes.trim(),
          arquivos: arquivosSerializados
        };

        const resp = await fetch(apiEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(apiBody)
        });

        const resData = await resp.json();
        if (!resp.ok || !resData.success) {
          throw new Error(`Nota #${i + 1}: ${resData.error || 'Erro ao registrar nota no servidor.'}`);
        }

        enviados.push({
          uid: nota.uid,
          protocolo: resData.protocolo || protocolo,
          investida: nota.investida,
          unidadeLoja: nota.unidadeLoja,
          espaco: espacoStr,
          numeroNf: apiBody.numeroNf,
          arquivos: nota.arquivos.map((a) => a.file.name)
        });
      }
    } catch (err) {
      console.error('[Portal do Locador] Falha ao transmitir nota:', err);
      if (enviados.length > 0) {
        const idsEnviados = new Set(enviados.map((item) => item.uid));
        appState.notas = appState.notas.filter((n) => !idsEnviados.has(n.uid));
        renderizarNotas();
      }
      btnSubmit.disabled = false;
      btnSubmit.innerHTML = originalBtnHtml;
      const avisoParcial = enviados.length > 0
        ? `\n\nAs ${enviados.length} primeiras notas já foram enviadas (${enviados.map((x) => x.protocolo).join(', ')}) e removidas da fila. Corrija a nota restante e envie novamente.`
        : '';
      alert(`Não foi possível concluir o envio.${avisoParcial}\n\nDetalhe: ${err.message}`);
      return;
    }

    try {
      const historico = JSON.parse(localStorage.getItem('plx_locador_envios') || '[]');
      enviados.forEach((ev) => {
        historico.unshift({
          protocolo: ev.protocolo,
          dataHoraEnvio: new Date().toISOString(),
          locador,
          imovel: { investida: ev.investida, unidadeLoja: ev.unidadeLoja, espaco: ev.espaco },
          competencia: inputCompetencia.value,
          arquivosAnexados: ev.arquivos
        });
      });
      localStorage.setItem('plx_locador_envios', JSON.stringify(historico));
    } catch (_) {}

    exibirTelaSucesso(enviados, locador);
  });

  function exibirTelaSucesso(enviados, locador) {
    portalFormCard.style.display = 'none';
    successScreen.classList.add('active');

    const protoEl = document.getElementById('protoNumber');
    const listaMulti = document.getElementById('protocoloListaMulti');

    if (enviados.length === 1) {
      protoEl.textContent = enviados[0].protocolo;
      if (listaMulti) {
        listaMulti.style.display = 'none';
        listaMulti.innerHTML = '';
      }
    } else {
      protoEl.textContent = `${enviados.length} protocolos gerados`;
      if (listaMulti) {
        listaMulti.style.display = 'flex';
        listaMulti.innerHTML = enviados.map((ev, idx) => `
          <div class="protocolo-item">
            <div>
              <strong>Nota #${idx + 1} (NF ${escapeHtml(ev.numeroNf)})</strong>
              <div style="color:var(--text-muted); font-size:12px;">${escapeHtml(ev.investida)} · ${escapeHtml(ev.unidadeLoja)} · ${escapeHtml(ev.espaco)}</div>
            </div>
            <span style="font-family:monospace; font-weight:700; color:var(--plx-navy);">${escapeHtml(ev.protocolo)}</span>
          </div>
        `).join('');
      }
    }

    document.getElementById('resumoLocador').textContent = `${locador.razaoSocial} (${locador.cnpjFormatado})`;
    document.getElementById('resumoInvestida').textContent = enviados.map((ev) => `${ev.investida} · ${ev.unidadeLoja}`).join(' | ');
    document.getElementById('resumoEspaco').textContent = enviados.map((ev) => ev.espaco).join(' | ');
    document.getElementById('resumoArquivos').textContent = enviados.flatMap((ev) => ev.arquivos).join(', ');
    document.getElementById('resumoData').textContent = new Date().toLocaleString('pt-BR');

    document.querySelectorAll('.step-item').forEach((step) => {
      step.classList.remove('active');
      step.classList.add('completed');
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const btnPrint = document.getElementById('btnPrintProtocol');
  if (btnPrint) {
    btnPrint.addEventListener('click', () => window.print());
  }

  const btnNovoEnvio = document.getElementById('btnNovoEnvio');
  if (btnNovoEnvio) {
    btnNovoEnvio.addEventListener('click', () => window.location.reload());
  }
});
