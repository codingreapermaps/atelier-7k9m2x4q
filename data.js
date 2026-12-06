// Dados iniciais — Guia e Painel de Arranque para Alfaiataria em Portugal
const DEFAULT_DATA = {
  roadmap: [
    {
      num: 1,
      title: "Conceito, Plano & Legalização",
      desc: "Definir o foco (masculino, feminino ou ambos; por medida ou pequenas séries), validar orçamento inicial e preparar abertura de atividade/empresa (CAE 14131 / 14132)."
    },
    {
      num: 2,
      title: "Montar o Atelier Base",
      desc: "Adquirir primeiro apenas o equipamento Essencial (máquina reta industrial, ferro a vapor com caldeira, mesa de corte 2x1m e ferramentas de medição/corte)."
    },
    {
      num: 3,
      title: "Dominar os Moldes Base (Toile)",
      desc: "Começar por Calça Clássica, Camisa por Medida e Saia Reta em algodão cru até afinar o caimento e criar os vossos moldes-base."
    },
    {
      num: 4,
      title: "Fornecedores, Marca & Preçário",
      desc: "Selecionar fornecedores de lã, linho, entretelas e botões, criar etiquetas e definir tabela de preços sustentável com a calculadora."
    },
    {
      num: 5,
      title: "Clientes Piloto & Lançamento",
      desc: "Produzir 5 a 10 peças piloto (amigos/família) para fotografar portfólio, afinar tempos de produção e abrir agenda oficial."
    }
  ],

  notes: [
    {
      id: "n1",
      text: "Definir se começamos com alfaiataria masculina, feminina ou unissexo.",
      author: "Ambos",
      date: "Hoje"
    },
    {
      id: "n2",
      text: "Pesquisar lojas de tecidos e fornecedores de lã fria / linho em Portugal (ex: zona Norte / Porto / Lisboa).",
      author: "Bella",
      date: "Hoje"
    },
    {
      id: "n3",
      text: "Comparar máquina reta industrial nova vs. usada revista (Juki DDL-8700 ou Jack A4).",
      author: "Daniel",
      date: "Hoje"
    }
  ],

  checklist: [
    // Legal & Fiscal
    {
      id: "c1",
      cat: "Legal & Fiscal",
      title: "Escolher forma jurídica (ENI vs. Sociedade por Quotas / Lda.)",
      detail: "Podem começar como Empresário em Nome Individual para testar mercado com custos baixos, ou abrir Lda. na Empresa na Hora.",
      owner: "Ambos",
      priority: "Alta",
      done: false
    },
    {
      id: "c2",
      cat: "Legal & Fiscal",
      title: "Confirmar CAE adequado com contabilista",
      detail: "CAE 14131 (Confecção de outro vestuário exterior em série) ou 14132 (Confecção por medida / Alfaiataria).",
      owner: "Daniel",
      priority: "Alta",
      done: false
    },
    {
      id: "c3",
      cat: "Legal & Fiscal",
      title: "Escolher software de faturação certificado pela AT",
      detail: "Ex: Moloni, InvoiceXpress, Vendus ou Primavera (muitos têm planos iniciais acessíveis).",
      owner: "Daniel",
      priority: "Média",
      done: false
    },
    {
      id: "c4",
      cat: "Legal & Fiscal",
      title: "Verificar disponibilidade do nome e registo de marca (INPI)",
      detail: "Confirmar domínio web, Instagram e disponibilidade no Instituto Nacional da Propriedade Industrial.",
      owner: "Ambos",
      priority: "Média",
      done: false
    },
    {
      id: "c5",
      cat: "Legal & Fiscal",
      title: "Abrir conta bancária dedicada ao negócio",
      detail: "Separar desde o dia 1 o dinheiro pessoal das compras e vendas da alfaiataria.",
      owner: "Ambos",
      priority: "Média",
      done: false
    },

    // Espaço & Atelier
    {
      id: "c6",
      cat: "Espaço & Atelier",
      title: "Preparar espaço de trabalho (em casa ou atelier alugado)",
      detail: "Começar num quarto/estúdio em casa reduz drasticamente os custos fixos nos primeiros 6–12 meses.",
      owner: "Ambos",
      priority: "Alta",
      done: false
    },
    {
      id: "c7",
      cat: "Espaço & Atelier",
      title: "Garantir mesa de corte ergonómica (mín. 200cm × 100cm)",
      detail: "Altura recomendada entre 88cm e 92cm para cortar tecidos sem dores nas costas.",
      owner: "Daniel",
      priority: "Alta",
      done: false
    },
    {
      id: "c8",
      cat: "Espaço & Atelier",
      title: "Instalar iluminação neutra (4000K–5000K) com bom CRI",
      detail: "Essencial para distinguir tons escuros (preto vs. azul-marinho) e coser à noite sem cansar a vista.",
      owner: "Daniel",
      priority: "Média",
      done: false
    },
    {
      id: "c9",
      cat: "Espaço & Atelier",
      title: "Montar zona de provas com espelho de corpo inteiro",
      detail: "Idealmente espelho triplo ou dois espelhos angulados + cortina/biombo e estrado baixo.",
      owner: "Bella",
      priority: "Baixa",
      done: false
    },

    // Técnica & Moldes
    {
      id: "c10",
      cat: "Técnica & Moldes",
      title: "Escolher sistema de modelagem base",
      detail: "Referências sólidas: Müller & Sohn (alemão, muito preciso para alfaiataria), Winifred Aldrich ou método italiano.",
      owner: "Bella",
      priority: "Alta",
      done: false
    },
    {
      id: "c11",
      cat: "Técnica & Moldes",
      title: "Criar ficha padrão de tiragem de medidas",
      detail: "Uniformizar a ordem e tensão da fita métrica para que qualquer um dos dois tire medidas iguais.",
      owner: "Ambos",
      priority: "Alta",
      done: false
    },
    {
      id: "c12",
      cat: "Técnica & Moldes",
      title: "Confeccionar 3 protótipos em algodão cru (toile)",
      detail: "Calça clássica, camisa e colete — documentar ajustes e tempos de confeção reais.",
      owner: "Bella",
      priority: "Alta",
      done: false
    },
    {
      id: "c13",
      cat: "Técnica & Moldes",
      title: "Pedir amostras (swatches) a fornecedores de tecidos e entretelas",
      detail: "Montar um pequeno mostruário físico de lã fria, linho, algodão de camisaria e entretelas.",
      owner: "Bella",
      priority: "Média",
      done: false
    },

    // Marca & Lançamento
    {
      id: "c14",
      cat: "Marca & Lançamento",
      title: "Definir tabela de preços base e prazos de entrega",
      detail: "Usar a Calculadora da aba Gestão para garantir margem real em cada peça.",
      owner: "Ambos",
      priority: "Alta",
      done: false
    },
    {
      id: "c15",
      cat: "Marca & Lançamento",
      title: "Encomendar etiquetas tecidas, sacos porta-fatos e cabides de madeira",
      detail: "A apresentação final eleva imediatamente o valor percebido da alfaiataria.",
      owner: "Bella",
      priority: "Baixa",
      done: false
    },
    {
      id: "c16",
      cat: "Marca & Lançamento",
      title: "Fazer 5 peças piloto e sessão fotográfica de portfólio",
      detail: "Fotografar detalhes de costura, forro, lapelas e caimento no corpo para Instagram e site.",
      owner: "Ambos",
      priority: "Média",
      done: false
    }
  ],

  shopping: [
    // Máquinas
    {
      id: "s1",
      name: "Máquina de Costura Industrial Reta (Ponto Corrido)",
      cat: "Máquinas",
      tier: "Essencial",
      qty: 1,
      price: 650,
      note: "Ex: Jack A4F / Juki DDL-8700 (motor servo silencioso p/ apartamento)",
      bought: false
    },
    {
      id: "s2",
      name: "Máquina Corte-e-Coser (Overlock 4 fios)",
      cat: "Máquinas",
      tier: "Essencial",
      qty: 1,
      price: 480,
      note: "Indispensável para acabamentos interiores limpos em calças e camisas",
      bought: false
    },
    {
      id: "s3",
      name: "Ferro a Vapor Industrial com Caldeira (2L–3.5L)",
      cat: "Máquinas",
      tier: "Essencial",
      qty: 1,
      price: 380,
      note: "Na alfaiataria, passar a ferro é 50% do resultado final! (Ex: Bieffe / Comel / Battistella)",
      bought: false
    },
    {
      id: "s4",
      name: "Tábua de Engomar Aspirante e Aquecida",
      cat: "Máquinas",
      tier: "Recomendado",
      qty: 1,
      price: 450,
      note: "Fixa o vinco das calças e seca o vapor instantaneamente (pode começar com tábua robusta)",
      bought: false
    },
    {
      id: "s5",
      name: "Máquina de Ponto Invisível (Bainhas)",
      cat: "Máquinas",
      tier: "Fase 2",
      qty: 1,
      price: 550,
      note: "Acelera muito bainhas de calças e saias quando houver volume",
      bought: false
    },

    // Corte & Medição
    {
      id: "s6",
      name: "Tesoura de Alfaiate Profissional (10\" ou 12\")",
      cat: "Corte & Medição",
      tier: "Essencial",
      qty: 2,
      price: 55,
      note: "Ex: Kai 7250 / Premax / Mundial — usar EXCLUSIVAMENTE em tecido!",
      bought: false
    },
    {
      id: "s7",
      name: "Tesoura de Papel + Tesoura de Remate (Linhas)",
      cat: "Corte & Medição",
      tier: "Essencial",
      qty: 2,
      price: 15,
      note: "Nunca cortar papel de moldes com a tesoura de tecido",
      bought: false
    },
    {
      id: "s8",
      name: "Kit de Réguas de Modelagem (Esquadro, Curva Francesa, Curva de Anca, Régua 1m)",
      cat: "Corte & Medição",
      tier: "Essencial",
      qty: 1,
      price: 65,
      note: "Réguas transparentes graduadas em cm",
      bought: false
    },
    {
      id: "s9",
      name: "Fitas Métricas de Alfaiate (150cm fibra de vidro)",
      cat: "Corte & Medição",
      tier: "Essencial",
      qty: 4,
      price: 4,
      note: "Ter várias à mão (não esticam com o uso)",
      bought: false
    },
    {
      id: "s10",
      name: "Rolo de Papel Kraft / Manilha para Moldes (100m)",
      cat: "Corte & Medição",
      tier: "Essencial",
      qty: 1,
      price: 35,
      note: "Para traçar e guardar moldes-base",
      bought: false
    },
    {
      id: "s11",
      name: "Giz de Alfaiate (cera e argila) + Carretilha + Pesos de Molde",
      cat: "Corte & Medição",
      tier: "Essencial",
      qty: 1,
      price: 30,
      note: "Pesos evitam furar tecidos finos durante o corte",
      bought: false
    },

    // Prova & Acabamento
    {
      id: "s12",
      name: "Almofada de Alfaiate (Tailor's Ham) + Rolo de Manga + Clapper de Madeira",
      cat: "Prova & Acabamento",
      tier: "Essencial",
      qty: 1,
      price: 75,
      note: "O clapper de madeira achata costuras de lã como nada mais",
      bought: false
    },
    {
      id: "s13",
      name: "Manequim de Alfaiataria (Masculino ou Feminino)",
      cat: "Prova & Acabamento",
      tier: "Recomendado",
      qty: 1,
      price: 220,
      note: "Preferir busto de espuma alfinetável (não plástico rígido)",
      bought: false
    },
    {
      id: "s14",
      name: "Alfinetes finos de cabeça de vidro, agulhas de mão/máquina, dedal e desmancha-costuras",
      cat: "Prova & Acabamento",
      tier: "Essencial",
      qty: 1,
      price: 40,
      note: "Agulhas Schmetz ou Organ tamanhos 70, 80, 90",
      bought: false
    },

    // Tecidos & Aviamentos
    {
      id: "s15",
      name: "Algodão Cru (Toile) para Protótipos e Provas (20 metros)",
      cat: "Tecidos & Aviamentos",
      tier: "Essencial",
      qty: 1,
      price: 90,
      note: "Testar todos os moldes antes de usar tecidos caros",
      bought: false
    },
    {
      id: "s16",
      name: "Kit Inicial de Linhas, Entretelas, Botões e Fechos",
      cat: "Tecidos & Aviamentos",
      tier: "Essencial",
      qty: 1,
      price: 120,
      note: "Linhas Gütermann/Coats cores base (preto, marinho, cinza, cru), entretela tecida e fechos YKK",
      bought: false
    },

    // Mobiliário
    {
      id: "s17",
      name: "Mesa de Corte Robusta (200cm × 100cm)",
      cat: "Mobiliário",
      tier: "Essencial",
      qty: 1,
      price: 240,
      note: "Pode ser montada com tampo MDF + cavaletes/módulos IKEA com arrumação por baixo",
      bought: false
    },
    {
      id: "s18",
      name: "Charriot (Cabideiro) Metálico + Espelho Corpo Inteiro",
      cat: "Mobiliário",
      tier: "Recomendado",
      qty: 1,
      price: 140,
      note: "Para pendurar peças em curso e zona de provas",
      bought: false
    }
  ],

  patterns: [
    {
      id: "p1",
      name: "Calça Clássica de Alfaiataria",
      level: "Nível 1 — Começar Aqui",
      fabric: "Algodão cru (treino) → Lã fria 250–280g / Sarja",
      hours: "6–9h",
      measures: "Cintura, Anca, Altura de gancho, Coxa, Joelho, Bainha, Comprimento",
      tip: "O melhor primeiro molde de alfaiataria: ensina equilíbrio de perna, pinças, bolsos faca, braguilha e cós entretelado. Excelente procura comercial.",
      status: "Por estudar"
    },
    {
      id: "p2",
      name: "Camisa Clássica por Medida",
      level: "Nível 1 — Começar Aqui",
      fabric: "Popeline de algodão / Linho / Oxford",
      hours: "4–6h",
      measures: "Pescoço, Peito, Cintura, Largura ombros, Comprimento manga, Punho",
      tip: "Peça rápida de produzir e fácil de vender cedo. Foco técnico: pé de gola limpo, carcela de manga e costuras francesas.",
      status: "Por estudar"
    },
    {
      id: "p3",
      name: "Saia Lápis / Reta Estruturada",
      level: "Nível 1 — Começar Aqui",
      fabric: "Crepe de lã / Gabardine / Linho encorpado",
      hours: "3–5h",
      measures: "Cintura, Anca, Altura de anca, Comprimento",
      tip: "Ideal se incluírem alfaiataria feminina. Rápida para treinar fecho invisível, forro completo e racha traseira.",
      status: "Por estudar"
    },
    {
      id: "p4",
      name: "Colete de Alfaiataria (Waistcoat)",
      level: "Nível 2 — Intermédio",
      fabric: "Lã fria / Tweed + Forro Cupro/Viscose nas costas",
      hours: "6–8h",
      measures: "Peito, Cintura, Comprimento frente/costas, Decote",
      tip: "A ponte perfeita antes do blazer! Treina entretelagem frontal, bolsos de vivo (welt pockets), casas de botão e forro sem a dificuldade das mangas.",
      status: "Por estudar"
    },
    {
      id: "p5",
      name: "Calça de Pregas & Cintura Alta (Ajustadores Laterais)",
      level: "Nível 2 — Intermédio",
      fabric: "Lã tropical / Flanela / Linho pesado",
      hours: "8–10h",
      measures: "Cintura alta, Anca, Gancho, Pregas, Comprimento",
      tip: "Peça diferenciadora de alfaiataria artesanal com ótima margem. Os ajustadores laterais dispensam cinto e dão aspeto bespoke.",
      status: "Por estudar"
    },
    {
      id: "p6",
      name: "Blazer / Casaco de Alfaiataria (Half-Canvas)",
      level: "Nível 3 — Peça Assinatura",
      fabric: "Lã Super 110s–130s + Crina/Entretela + Forro Bemberg",
      hours: "18–28h",
      measures: "Peito, Cintura, Anca, Ombro, Costas, Cava, Manga 2 folhas, Comprimento",
      tip: "A peça rainha da alfaiataria. Dominar: montagem de lapela picada, manga de duas folhas embebida, ombreiras e bolso de peito (barchetta).",
      status: "Por estudar"
    },
    {
      id: "p7",
      name: "Sobretudo / Casaco Comprido",
      level: "Nível 3 — Peça Assinatura",
      fabric: "Lã pesada (450–600g) / Caxemira",
      hours: "20–30h",
      measures: "Medidas do Blazer + folga extra de vestibilidade (2–3cm)",
      tip: "Usa a base do blazer com maior folga para vestir por cima de fatos ou malhas grossas. Excelente peça de outono/inverno.",
      status: "Por estudar"
    }
  ],

  fixedCosts: [
    { id: "f1", name: "Contabilista (estimativa inicial)", amount: 80 },
    { id: "f2", name: "Software de faturação & domínio", amount: 20 },
    { id: "f3", name: "Luz, água e internet (quota atelier)", amount: 60 },
    { id: "f4", name: "Marketing / Instagram / Amostras", amount: 50 }
  ],

  clients: [
    {
      id: "cl1",
      name: "Exemplo — Cliente Piloto #1",
      piece: "Calça Clássica Lã Cinza",
      measures: "Cintura 84 | Anca 100 | Gancho 27 | Comp. 104",
      status: "Medidas Tiradas",
      price: 185
    }
  ]
};
