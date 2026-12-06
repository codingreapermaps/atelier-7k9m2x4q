// Dados iniciais — Painel Duplo: Presente (Renda Imediata) + Futuro (Alfaiataria)
const DEFAULT_DATA = {
  roadmap: [
    {
      num: 1,
      phase: "Presente",
      title: "Presente: Kit Inicial & Primeiras Vendas (~58€)",
      desc: "Comprar os materiais base, criar pequenas peças de decoração, acessórios e artigos sazonais e vender a amigos, família, Instagram e mercados locais sem precisar de máquina."
    },
    {
      num: 2,
      phase: "Presente",
      title: "Presente: Artigos Diários & Primeiros Passos na Costura",
      desc: "Expandir para peças diárias simples (scrunchies, porta-chaves, tote bags, almofadas) para manter receita o ano todo enquanto a Bella aprende a usar a máquina de costura."
    },
    {
      num: 3,
      phase: "Futuro",
      title: "Futuro: Fundo Alfaiataria & Atelier Base",
      desc: "Usar parte dos lucros do Presente para comprar a máquina reta industrial, overlock, ferro a vapor com caldeira e montar a mesa de corte."
    },
    {
      num: 4,
      phase: "Futuro",
      title: "Futuro: Moldes Base em Algodão Cru (Toile)",
      desc: "Começar por Calça Clássica, Camisa por Medida e Saia Reta até dominar o caimento e criar os vossos moldes-base."
    },
    {
      num: 5,
      phase: "Futuro",
      title: "Futuro: Marca de Alfaiataria & Clientes por Medida",
      desc: "Legalizar (CAE 14131/14132), montar portfólio com peças piloto e abrir agenda oficial de alfaiataria Bella & Daniel."
    }
  ],

  notes: [
    {
      id: "n1",
      text: "Plano Presente: começar já com peças simples de decoração e acessórios, guardando 50% do lucro para a máquina de costura!",
      author: "Ambos",
      date: "Hoje"
    },
    {
      id: "n2",
      text: "Comprar os materiais base da lista inicial (pistola de cola, feltro, fitas, pérolas, madeira e enchimento).",
      author: "Bella",
      date: "Hoje"
    },
    {
      id: "n3",
      text: "Criar página de Instagram / WhatsApp para mostrar as primeiras peças a amigos e família.",
      author: "Daniel",
      date: "Hoje"
    }
  ],

  // Produtos do PRESENTE (Renda Imediata — o ano todo) com Inventário (stock)
  presentProducts: [
    {
      id: "pr1",
      name: "Pendentes & Enfeites em Feltro (Estrelas, Corações & Formas)",
      cat: "Decoração",
      skill: "Sem máquina (cola quente / ponto à mão)",
      cost: 1.5,
      price: 6,
      stock: 0,
      materials: "Feltro, enchimento, fitas de cetim, pérolas e missangas",
      tip: "Adapta-se a qualquer época (quartos, presentes, épocas festivas). Vender à unidade (6€) ou em pack de 4 (20€).",
      status: "Por testar"
    },
    {
      id: "pr2",
      name: "Coroa / Guirlanda Decorativa p/ Porta",
      cat: "Sazonal / Festivo",
      skill: "Sem máquina (cola quente)",
      cost: 6,
      price: 25,
      stock: 0,
      materials: "Raminhos decorativos, fitas de cetim, apliques de madeira, feltro",
      tip: "Basta mudar as cores e apliques para funcionar no Natal, primavera, outono ou boas-vindas.",
      status: "Por testar"
    },
    {
      id: "pr3",
      name: "Porta-Guardanapos & Marcadores de Mesa",
      cat: "Casa & Têxtil",
      skill: "Sem máquina (cola quente)",
      cost: 1.2,
      price: 4.5,
      stock: 0,
      materials: "Fita de cetim, madeira, pérolas falsas, pequenos apliques",
      tip: "Ótimo para jantares especiais, festas e eventos — vender em conjuntos de 4 ou 6 unidades (18€–25€).",
      status: "Por testar"
    },
    {
      id: "pr4",
      name: "Porta-Chaves & Acessórios em Feltro Personalizados",
      cat: "Acessórios",
      skill: "Sem máquina (cola quente / ponto à mão)",
      cost: 1,
      price: 6,
      stock: 0,
      materials: "Feltro, enchimento, missangas, pérolas, argola de porta-chaves",
      tip: "Fácil de fazer em série e ótimo para lembranças de aniversário, batizados ou presentes personalizados.",
      status: "Por testar"
    },
    {
      id: "pr5",
      name: "Scrunchies de Cetim & Fitas de Cabelo",
      cat: "Acessórios",
      skill: "Iniciante (primeira costura reta)",
      cost: 1.5,
      price: 7,
      stock: 0,
      materials: "Tecido cetim/algodão, elástico, linha",
      tip: "A melhor peça para a Bella ganhar confiança na máquina de costura: só precisa de costuras retas!",
      status: "Por testar"
    },
    {
      id: "pr6",
      name: "Tote Bags / Bolsas de Pano & Capas de Almofada",
      cat: "Casa & Têxtil",
      skill: "Iniciante (costuras retas)",
      cost: 4,
      price: 18,
      stock: 0,
      materials: "Algodão cru / lona / linho, linha e detalhes decorativos",
      tip: "Vende o ano todo e serve de ponte perfeita antes de passar para calças e camisas de alfaiataria.",
      status: "Por testar"
    }
  ],

  // Registo de Vendas (quem comprou, o quê, quanto e se já pagou)
  sales: [],

  // Registo de Despesas reais (materiais, envios, software, seguro, etc.)
  expenses: [],

  // Passo a passo simplificado para Abrir Atividade (Portugal)
  legalSteps: [
    {
      id: "ls1",
      title: "1. Decidir quem abre atividade & rever contrato de trabalho",
      desc: "Confirmar se existe cláusula de exclusividade. Se for a Bella (florista), evitar vender arranjos florais/coroas iguais aos da loja; se for o Daniel, a Bella pode ajudar na produção e o Daniel fatura com o seu NIF pessoal.",
      done: false
    },
    {
      id: "ls2",
      title: "2. Escolher os CAEs certos (pode juntar mais tarde sem custo)",
      desc: "Começar com CAE 47910 (vendas online/redes sociais) e 47784/32994 (decoração e artesanato). Quando avançarem para alfaiataria, acrescentar CAE 14132 gratuitamente.",
      done: false
    },
    {
      id: "ls3",
      title: "3. Abrir atividade online no Portal das Finanças (Gratuito)",
      desc: "Portal das Finanças → Serviços → Início de Atividade → Entregar Declaração. Selecionar Regime Simplificado e Isenção de IVA (Artigo 53.º) se a faturação prevista estiver abaixo dos 15.000 €/ano.",
      done: false
    },
    {
      id: "ls4",
      title: "4. Fazer Seguro de Acidentes de Trabalho de ENI (Obrigatório)",
      desc: "Fazer logo após o Passo 3 (a seguradora pede o comprovativo de início de atividade das Finanças). Custa ~60–100 €/ano e cobre o titular do NIF.",
      done: false
    },
    {
      id: "ls5",
      title: "5. Criar uma conta bancária pessoal gratuita só para o projeto (Opcional)",
      desc: "Não é obrigatório por lei para ENI em Regime Simplificado, mas ter uma conta gratuita separada (ex: ActivoBank ou Moey!) facilita muito controlar os MB WAY recebidos e o Fundo Alfaiataria.",
      done: false
    },
    {
      id: "ls6",
      title: "6. Configurar software de faturação certificado & faturar cada venda",
      desc: "Configurar o Vendus ou Moloni (ligando o utilizador Webservice AT p/ ATCUD e comunicação até dia 5) — ou usar a app gratuita ATGo — emitindo Fatura-Recibo em cada venda com 'IVA — Regime de isenção [art.º 53.º]'.",
      done: false
    },
    {
      id: "ls7",
      title: "7. Entregar o IRS entre Abril e Junho do ano seguinte",
      desc: "Na Declaração Modelo 3, o salário normal já vem pré-preenchido no Anexo A. Só tens de declarar o total das vendas no Anexo B (na venda de produtos físicos, o Estado só tributa 15% da faturação).",
      done: false
    }
  ],

  checklist: [
    // PRESENTE — Renda Imediata
    {
      id: "cp1",
      phase: "Presente",
      cat: "Renda Imediata & Vendas",
      title: "Comprar kit inicial de materiais base (~58€)",
      detail: "Todos os itens já estão na aba Compras → filtro 'Presente (Artesanato & Decoração)'.",
      owner: "Ambos",
      priority: "Alta",
      done: false
    },
    {
      id: "cp2",
      phase: "Presente",
      cat: "Renda Imediata & Vendas",
      title: "Produzir 4 a 6 peças piloto e cronometrar o tempo",
      detail: "Testar acabamento, registar o stock no painel e saber quanto tempo demora cada peça.",
      owner: "Bella",
      priority: "Alta",
      done: false
    },
    {
      id: "cp3",
      phase: "Presente",
      cat: "Renda Imediata & Vendas",
      title: "Tirar fotos luminosas com o telemóvel perto de uma janela",
      detail: "Usar fundo neutro (madeira, linho ou papel bege) — boas fotos vendem 80% do produto.",
      owner: "Ambos",
      priority: "Alta",
      done: false
    },
    {
      id: "cp4",
      phase: "Presente",
      cat: "Renda Imediata & Vendas",
      title: "Divulgar primeiras peças no WhatsApp, Instagram, Vinted e família",
      detail: "Começar por encomendas por pedido (sem acumular stock parado).",
      owner: "Daniel",
      priority: "Alta",
      done: false
    },
    {
      id: "cp5",
      phase: "Presente",
      cat: "Renda Imediata & Vendas",
      title: "Criar 'Fundo Alfaiataria' (guardar 50% do lucro das vendas)",
      detail: "Cada venda financia a primeira máquina de costura e materiais futuros.",
      owner: "Ambos",
      priority: "Média",
      done: false
    },
    {
      id: "cp6",
      phase: "Presente",
      cat: "Renda Imediata & Vendas",
      title: "Aprender o básico da máquina de costura (enfiar linha, costura reta e remate)",
      detail: "Começar por fazer scrunchies e bolsas de pano antes de passar para roupa.",
      owner: "Bella",
      priority: "Média",
      done: false
    },

    // FUTURO — Alfaiataria (Legal & Fiscal)
    {
      id: "c1",
      phase: "Futuro",
      cat: "Legal & Fiscal",
      title: "Escolher forma jurídica (ENI vs. Sociedade por Quotas / Lda.)",
      detail: "Podem começar como Empresário em Nome Individual para testar mercado com custos baixos, ou abrir Lda. na Empresa na Hora.",
      owner: "Ambos",
      priority: "Alta",
      done: false
    },
    {
      id: "c2",
      phase: "Futuro",
      cat: "Legal & Fiscal",
      title: "Confirmar CAE adequado com contabilista",
      detail: "CAE 14131 (Confecção em série), 14132 (Confecção por medida / Alfaiataria) e CAE de artesanato se mantiverem ambas as linhas.",
      owner: "Daniel",
      priority: "Alta",
      done: false
    },
    {
      id: "c3",
      phase: "Futuro",
      cat: "Legal & Fiscal",
      title: "Escolher software de faturação certificado pela AT",
      detail: "Ex: Moloni, InvoiceXpress, Vendus ou Primavera.",
      owner: "Daniel",
      priority: "Média",
      done: false
    },
    {
      id: "c4",
      phase: "Futuro",
      cat: "Legal & Fiscal",
      title: "Verificar disponibilidade do nome e registo de marca (INPI)",
      detail: "Confirmar domínio web, Instagram e disponibilidade no Instituto Nacional da Propriedade Industrial.",
      owner: "Ambos",
      priority: "Média",
      done: false
    },
    {
      id: "c5",
      phase: "Futuro",
      cat: "Legal & Fiscal",
      title: "Abrir conta bancária dedicada ao negócio",
      detail: "Separar o dinheiro pessoal das compras e vendas do atelier.",
      owner: "Ambos",
      priority: "Média",
      done: false
    },

    // FUTURO — Espaço & Atelier
    {
      id: "c6",
      phase: "Futuro",
      cat: "Espaço & Atelier",
      title: "Preparar espaço de trabalho (em casa ou atelier alugado)",
      detail: "Começar num quarto/estúdio em casa reduz drasticamente os custos fixos nos primeiros 6–12 meses.",
      owner: "Ambos",
      priority: "Alta",
      done: false
    },
    {
      id: "c7",
      phase: "Futuro",
      cat: "Espaço & Atelier",
      title: "Garantir mesa de corte ergonómica (mín. 200cm × 100cm)",
      detail: "Altura recomendada entre 88cm e 92cm para cortar tecidos sem dores nas costas.",
      owner: "Daniel",
      priority: "Alta",
      done: false
    },
    {
      id: "c8",
      phase: "Futuro",
      cat: "Espaço & Atelier",
      title: "Instalar iluminação neutra (4000K–5000K) com bom CRI",
      detail: "Essencial para distinguir tons escuros (preto vs. azul-marinho) e coser à noite sem cansar a vista.",
      owner: "Daniel",
      priority: "Média",
      done: false
    },
    {
      id: "c9",
      phase: "Futuro",
      cat: "Espaço & Atelier",
      title: "Montar zona de provas com espelho de corpo inteiro",
      detail: "Idealmente espelho triplo ou dois espelhos angulados + cortina/biombo.",
      owner: "Bella",
      priority: "Baixa",
      done: false
    },

    // FUTURO — Técnica & Moldes
    {
      id: "c10",
      phase: "Futuro",
      cat: "Técnica & Moldes",
      title: "Escolher sistema de modelagem base",
      detail: "Referências sólidas: Müller & Sohn (alemão, muito preciso para alfaiataria), Winifred Aldrich ou método italiano.",
      owner: "Bella",
      priority: "Alta",
      done: false
    },
    {
      id: "c11",
      phase: "Futuro",
      cat: "Técnica & Moldes",
      title: "Criar ficha padrão de tiragem de medidas",
      detail: "Uniformizar a ordem e tensão da fita métrica para que qualquer um dos dois tire medidas iguais.",
      owner: "Ambos",
      priority: "Alta",
      done: false
    },
    {
      id: "c12",
      phase: "Futuro",
      cat: "Técnica & Moldes",
      title: "Confeccionar 3 protótipos em algodão cru (toile)",
      detail: "Calça clássica, camisa e colete — documentar ajustes e tempos reais.",
      owner: "Bella",
      priority: "Alta",
      done: false
    },
    {
      id: "c13",
      phase: "Futuro",
      cat: "Técnica & Moldes",
      title: "Pedir amostras (swatches) a fornecedores de tecidos e entretelas",
      detail: "Montar um pequeno mostruário físico de lã fria, linho, algodão de camisaria e entretelas.",
      owner: "Bella",
      priority: "Média",
      done: false
    },

    // FUTURO — Marca & Lançamento
    {
      id: "c14",
      phase: "Futuro",
      cat: "Marca & Lançamento",
      title: "Definir tabela de preços base e prazos de entrega",
      detail: "Usar a Calculadora da aba Gestão para garantir margem real em cada peça.",
      owner: "Ambos",
      priority: "Alta",
      done: false
    },
    {
      id: "c15",
      phase: "Futuro",
      cat: "Marca & Lançamento",
      title: "Encomendar etiquetas tecidas, sacos porta-fatos e cabides de madeira",
      detail: "A apresentação final eleva imediatamente o valor percebido da alfaiataria.",
      owner: "Bella",
      priority: "Baixa",
      done: false
    },
    {
      id: "c16",
      phase: "Futuro",
      cat: "Marca & Lançamento",
      title: "Fazer 5 peças piloto e sessão fotográfica de portfólio",
      detail: "Fotografar detalhes de costura, forro, lapelas e caimento no corpo para Instagram e site.",
      owner: "Ambos",
      priority: "Média",
      done: false
    }
  ],

  shopping: [
    // ===== PRESENTE: MATERIAIS BASE (Artesanato & Decoração) =====
    {
      id: "sp1",
      phase: "Presente",
      name: "Pistola de cola quente",
      cat: "Artesanato & Decoração",
      tier: "Essencial",
      qty: 1,
      price: 12,
      note: "Escolher modelo com ponta fina para acabamentos limpos",
      bought: false
    },
    {
      id: "sp2",
      phase: "Presente",
      name: "Bastões de cola quente",
      cat: "Artesanato & Decoração",
      tier: "Essencial",
      qty: 1,
      price: 5,
      note: "Compatíveis com o diâmetro da pistola (7mm ou 11mm)",
      bought: false
    },
    {
      id: "sp3",
      phase: "Presente",
      name: "Feltro (Branco, Vermelho, Verde e Bege)",
      cat: "Artesanato & Decoração",
      tier: "Essencial",
      qty: 4,
      price: 2,
      note: "4 cores base para peças decorativas, acessórios e presentes",
      bought: false
    },
    {
      id: "sp4",
      phase: "Presente",
      name: "Fitas de cetim (Vermelho, Branco e Dourado)",
      cat: "Artesanato & Decoração",
      tier: "Essencial",
      qty: 3,
      price: 2,
      note: "Para laços, acabamentos e embalagens de presente",
      bought: false
    },
    {
      id: "sp5",
      phase: "Presente",
      name: "Pérolas falsas (1 embalagem)",
      cat: "Artesanato & Decoração",
      tier: "Essencial",
      qty: 1,
      price: 3,
      note: "Acabamento elegante em acessórios e decoração",
      bought: false
    },
    {
      id: "sp6",
      phase: "Presente",
      name: "Missangas (1 embalagem)",
      cat: "Artesanato & Decoração",
      tier: "Essencial",
      qty: 1,
      price: 3,
      note: "Detalhes decorativos em feltro e porta-chaves",
      bought: false
    },
    {
      id: "sp7",
      phase: "Presente",
      name: "Estrelas e corações de madeira (algumas unidades)",
      cat: "Artesanato & Decoração",
      tier: "Essencial",
      qty: 1,
      price: 4,
      note: "Apliques naturais para coroas, pendentes e marcadores de mesa",
      bought: false
    },
    {
      id: "sp8",
      phase: "Presente",
      name: "Raminhos decorativos artificiais (1 conjunto)",
      cat: "Artesanato & Decoração",
      tier: "Essencial",
      qty: 1,
      price: 5,
      note: "Ideal para coroas de porta e arranjos de mesa",
      bought: false
    },
    {
      id: "sp9",
      phase: "Presente",
      name: "Enchimento acrílico (1 embalagem pequena)",
      cat: "Artesanato & Decoração",
      tier: "Essencial",
      qty: 1,
      price: 4,
      note: "Para dar volume a peças de feltro e acessórios",
      bought: false
    },
    {
      id: "sp10",
      phase: "Presente",
      name: "Tesoura de artesanato (para feltro e papel)",
      cat: "Artesanato & Decoração",
      tier: "Essencial",
      qty: 1,
      price: 8,
      note: "Manter separada da futura tesoura profissional de alfaiataria",
      bought: false
    },

    // ===== FUTURO: ALFAIATARIA =====
    {
      id: "s1",
      phase: "Futuro",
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
      phase: "Futuro",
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
      phase: "Futuro",
      name: "Ferro a Vapor Industrial com Caldeira (2L–3.5L)",
      cat: "Máquinas",
      tier: "Essencial",
      qty: 1,
      price: 380,
      note: "Na alfaiataria, passar a ferro é 50% do resultado final!",
      bought: false
    },
    {
      id: "s4",
      phase: "Futuro",
      name: "Tábua de Engomar Aspirante e Aquecida",
      cat: "Máquinas",
      tier: "Recomendado",
      qty: 1,
      price: 450,
      note: "Fixa o vinco das calças e seca o vapor instantaneamente",
      bought: false
    },
    {
      id: "s5",
      phase: "Futuro",
      name: "Máquina de Ponto Invisível (Bainhas)",
      cat: "Máquinas",
      tier: "Fase 2",
      qty: 1,
      price: 550,
      note: "Acelera bainhas de calças e saias quando houver volume",
      bought: false
    },
    {
      id: "s6",
      phase: "Futuro",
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
      phase: "Futuro",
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
      phase: "Futuro",
      name: "Kit de Réguas de Modelagem (Esquadro, Curva Francesa, Anca, 1m)",
      cat: "Corte & Medição",
      tier: "Essencial",
      qty: 1,
      price: 65,
      note: "Réguas transparentes graduadas em cm",
      bought: false
    },
    {
      id: "s9",
      phase: "Futuro",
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
      phase: "Futuro",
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
      phase: "Futuro",
      name: "Giz de Alfaiate + Carretilha + Pesos de Molde",
      cat: "Corte & Medição",
      tier: "Essencial",
      qty: 1,
      price: 30,
      note: "Pesos evitam furar tecidos finos durante o corte",
      bought: false
    },
    {
      id: "s12",
      phase: "Futuro",
      name: "Almofada de Alfaiate (Tailor's Ham) + Rolo de Manga + Clapper",
      cat: "Prova & Acabamento",
      tier: "Essencial",
      qty: 1,
      price: 75,
      note: "O clapper de madeira achata costuras de lã como nada mais",
      bought: false
    },
    {
      id: "s13",
      phase: "Futuro",
      name: "Manequim de Alfaiataria (Masculino ou Feminino)",
      cat: "Prova & Acabamento",
      tier: "Recomendado",
      qty: 1,
      price: 220,
      note: "Preferir busto de espuma alfinetável",
      bought: false
    },
    {
      id: "s14",
      phase: "Futuro",
      name: "Alfinetes cabeça de vidro, agulhas, dedal e desmancha-costuras",
      cat: "Prova & Acabamento",
      tier: "Essencial",
      qty: 1,
      price: 40,
      note: "Agulhas Schmetz ou Organ tamanhos 70, 80, 90",
      bought: false
    },
    {
      id: "s15",
      phase: "Futuro",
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
      phase: "Futuro",
      name: "Kit Inicial de Linhas, Entretelas, Botões e Fechos",
      cat: "Tecidos & Aviamentos",
      tier: "Essencial",
      qty: 1,
      price: 120,
      note: "Linhas Gütermann/Coats cores base, entretela tecida e fechos YKK",
      bought: false
    },
    {
      id: "s17",
      phase: "Futuro",
      name: "Mesa de Corte Robusta (200cm × 100cm)",
      cat: "Mobiliário",
      tier: "Essencial",
      qty: 1,
      price: 240,
      note: "Tampo MDF + cavaletes/módulos com arrumação por baixo",
      bought: false
    },
    {
      id: "s18",
      phase: "Futuro",
      name: "Charriot Metálico + Espelho Corpo Inteiro",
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
      tip: "O melhor primeiro molde de alfaiataria: ensina equilíbrio de perna, pinças, bolsos faca, braguilha e cós entretelado.",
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
      tip: "A ponte perfeita antes do blazer! Treina entretelagem frontal, bolsos de vivo, casas de botão e forro sem mangas.",
      status: "Por estudar"
    },
    {
      id: "p5",
      name: "Calça de Pregas & Cintura Alta (Ajustadores Laterais)",
      level: "Nível 2 — Intermédio",
      fabric: "Lã tropical / Flanela / Linho pesado",
      hours: "8–10h",
      measures: "Cintura alta, Anca, Gancho, Pregas, Comprimento",
      tip: "Peça diferenciadora de alfaiataria artesanal com ótima margem.",
      status: "Por estudar"
    },
    {
      id: "p6",
      name: "Blazer / Casaco de Alfaiataria (Half-Canvas)",
      level: "Nível 3 — Peça Assinatura",
      fabric: "Lã Super 110s–130s + Crina/Entretela + Forro Bemberg",
      hours: "18–28h",
      measures: "Peito, Cintura, Anca, Ombro, Costas, Cava, Manga 2 folhas, Comprimento",
      tip: "A peça rainha da alfaiataria: lapela picada, manga de duas folhas embebida, ombreiras e bolso de peito.",
      status: "Por estudar"
    },
    {
      id: "p7",
      name: "Sobretudo / Casaco Comprido",
      level: "Nível 3 — Peça Assinatura",
      fabric: "Lã pesada (450–600g) / Caxemira",
      hours: "20–30h",
      measures: "Medidas do Blazer + folga extra de vestibilidade (2–3cm)",
      tip: "Usa a base do blazer com maior folga para vestir por cima de fatos ou malhas grossas.",
      status: "Por estudar"
    }
  ],

  fixedCosts: [
    { id: "f1", name: "Contabilista (quando abrir atividade)", amount: 80 },
    { id: "f2", name: "Software de faturação & domínio", amount: 20 },
    { id: "f3", name: "Luz, água e internet (quota atelier)", amount: 60 },
    { id: "f4", name: "Marketing / Instagram / Amostras", amount: 50 }
  ],

  clients: [
    {
      id: "cl1",
      name: "Exemplo — Cliente #1",
      piece: "Conjunto Decorativo Personalizado",
      measures: "Cores: Bege e Dourado",
      status: "Orçamento",
      price: 35
    }
  ]
};
