// Conteúdo padrão do site — usado como fallback quando o backend não responde

// ── Hero ──────────────────────────────────────────────────────────────────────
export interface HeroSlide {
  id: string;
  etiqueta: string;
  titulo: string;
  descricao: string;
  imagem: string;
  cta?: boolean;
}

export interface HeroContent {
  destaques: string[];
  slides: HeroSlide[];
}

export const DEFAULT_HERO: HeroContent = {
  destaques: [
    'Nota Fiscal Eletrônica integrada',
    'Multi-empresa com dados isolados',
    'Acesso via navegador, sem instalação',
  ],
  slides: [
    {
      id: 'intro',
      etiqueta: 'ERP KomTec Pro · Sistema 100% Online',
      titulo: 'Gerencie sua empresa com\nsimplicidade e eficiência',
      descricao: 'Vendas, compras, estoque, financeiro e emissão de NF-e em um único sistema — fácil de usar, seguro e acessível de qualquer lugar.',
      imagem: '/screenshots/komtec_bi.webp',
      cta: true,
    },
    {
      id: 'cotacao',
      etiqueta: 'Módulo · Vendas & Orçamentos',
      titulo: 'Do orçamento\nà venda em segundos',
      descricao: 'Crie propostas profissionais, converta em vendas e envie PDFs por e-mail automaticamente.',
      imagem: '/screenshots/komtec_cotacao.webp',
    },
    {
      id: 'nfe',
      etiqueta: 'Módulo · Nota Fiscal Eletrônica',
      titulo: 'NF-e integrada\ndiretamente à SEFAZ',
      descricao: 'Emita, cancele e consulte notas fiscais com cálculo automático de impostos e envio do DANFE.',
      imagem: '/screenshots/komtec_nfe.webp',
    },
    {
      id: 'relatorios',
      etiqueta: 'Módulo · Dashboard e Relatórios',
      titulo: 'Decisões baseadas\nem dados reais',
      descricao: 'Acompanhe indicadores de vendas, estoque e financeiro em tempo real. Relatórios exportáveis em PDF.',
      imagem: '/screenshots/komtec_relatorios.webp',
    },
    {
      id: 'suporte',
      etiqueta: 'Recurso · Central de Ajuda',
      titulo: 'Ajuda dentro\nde cada tela',
      descricao: 'Passo a passo da tela em que você está, a um clique, com dicas e avisos em linguagem simples.',
      imagem: '/screenshots/komtec_suporte_ia.webp',
    },
    {
      id: 'promo',
      etiqueta: 'Recurso · Promoções e Campanhas',
      titulo: 'Aumente suas vendas\ncom promoções automáticas',
      descricao: 'Crie campanhas, defina regras de desconto e acompanhe o desempenho das promoções.',
      imagem: '/screenshots/komtec_promo.webp',
    },
    {
      id: 'parceiros',
      etiqueta: 'Módulo · Clientes e Fornecedores',
      titulo: 'Gestão completa\nde clientes e parceiros',
      descricao: 'Cadastre PF e PJ, gerencie endereços, contatos, histórico de compras e documentos.',
      imagem: '/screenshots/komtec_parceiros.webp',
    },
  ],
};

// ── Módulos ───────────────────────────────────────────────────────────────────
export interface ModuloSlide {
  imagem: string;
  titulo: string;
  descricao: string;
}

export interface ModuloItem {
  nome: string;
  descricao: string;
  imagem: string;
  slides?: ModuloSlide[];
  icone: string;
}

export interface ModulosContent {
  titulo: string;
  subtitulo: string;
  items: ModuloItem[];
}

export const DEFAULT_MODULOS: ModulosContent = {
  titulo: 'Tudo o que sua empresa precisa',
  subtitulo: 'Módulos integrados que cobrem todas as áreas do seu negócio, do orçamento à nota fiscal.',
  items: [
    {
      icone: 'Wrench',
      nome: 'Gestão de Equipamentos',
      descricao: 'Controle toda a frota de máquinas e veículos com abastecimento, manutenção e alertas automáticos.',
      imagem: '/screenshots/komtec_gestao_maquinas_pesadas.jpg',
      slides: [
        {
          imagem: '/screenshots/komtec_gestao_maquinas_pesadas.jpg',
          titulo: 'Gestão de Equipamentos',
          descricao: 'Controle toda a frota de máquinas e veículos: abastecimento diário, horímetro, componentes em árvore e histórico completo por equipamento. Ideal para agropecuária e frotas de máquinas pesadas.',
        },
        {
          imagem: '/komtec_comboio_manutencao_v3.webp',
          titulo: 'Manutenção Preventiva',
          descricao: 'Programe revisões por horímetro ou quilometragem e receba alertas automáticos quando o equipamento se aproxima do prazo. O comboio de manutenção controla o estoque de combustível, lubrificantes e outros fluidos direto no campo.',
        },
        {
          imagem: '/komtec_comboio_dia.webp',
          titulo: 'Comboio de Manutenção em Campo',
          descricao: 'Cada veículo de comboio tem um responsável e tanques com saldo controlado por tipo de fluido. Todo abastecimento é registrado por equipamento atendido — sua equipe atende a frota onde ela estiver, sem perder o histórico.',
        },
        {
          imagem: '/screenshots/komtec_gestao_motoniveladora.jpg',
          titulo: 'Histórico de Intervenções',
          descricao: 'Cada manutenção registrada com peças trocadas, mão de obra, custo e responsável. Rastreabilidade total do ciclo de vida de cada máquina — do primeiro abastecimento à última revisão.',
        },
      ],
    },
    { icone: 'ClipboardList', nome: 'Ordens de Serviço',      descricao: 'Abra, acompanhe e encerre ordens de serviço com técnico responsável, peças utilizadas e assinatura do cliente. Emita a NFS-e direto da ordem finalizada.', imagem: '/ordens-de-servico-oficina.webp' },
    { icone: 'ShoppingCart', nome: 'Vendas e Orçamentos',    descricao: 'Crie orçamentos profissionais, converta em vendas e envie por e-mail em PDF com um clique. Controle status, histórico e desempenho da equipe de vendas.', imagem: '/komtec_cotacao.webp' },
    { icone: 'Truck',        nome: 'Compras',                descricao: 'Registre pedidos de compra e importe notas fiscais de fornecedores via XML — inclusive de fornecedores MEI. Gerencie aprovações, prazos e controle de entrada no estoque.', imagem: '/komtec_comercial.webp' },
    { icone: 'Package',      nome: 'Estoque',                descricao: 'Controle entradas, saídas, movimentações e inventário em tempo real. Alertas de estoque mínimo, rastreabilidade por lote e histórico completo de movimentações.', imagem: '/modulo-estoque.webp' },
    { icone: 'Warehouse',    nome: 'Almoxarifado',           descricao: 'Centralize requisições de material entre setores, gere solicitações de compra automáticas e acompanhe o custo por centro de custo.', imagem: '/almoxarifado-inventario-holografico.webp' },
    { icone: 'Archive',      nome: 'Patrimônio',             descricao: 'Cadastre e rastreie os bens da empresa com etiqueta própria, movimentações entre setores e inspeções de aporte/desaporte.', imagem: '/patrimonio.webp' },
    { icone: 'Factory',      nome: 'Ficha Técnica / Produção', descricao: 'Cadastre a ficha técnica de produtos manufaturados com insumos e mão de obra, e o sistema calcula sozinho o custo e a capacidade de produção.', imagem: '/ficha-tecnica-producao-holografica.webp' },
    { icone: 'DollarSign',   nome: 'Financeiro',             descricao: 'Gerencie contas a pagar e receber, parcelas, vencimentos e fluxo de caixa. Concilie lançamentos e acompanhe a saúde financeira da sua empresa em tempo real.', imagem: '/komtec_bi.webp' },
    { icone: 'FileText',     nome: 'Nota Fiscal Eletrônica', descricao: 'Emita, cancele e consulte NF-e com integração direta à SEFAZ. Cálculo automático de impostos, geração de XML e envio do DANFE por e-mail ao cliente.', imagem: '/komtec_nfe.webp' },
    { icone: 'Receipt',      nome: 'Nota Fiscal de Serviço', descricao: 'Emita a NFS-e no padrão nacional direto da ordem de serviço ou da venda, com retenção de ISS automática quando o cliente é responsável e o IBS/CBS da Reforma Tributária já no leiaute.', imagem: '/komtec_nfse_reforma_tributaria.webp' },
    { icone: 'Calculator',   nome: 'Simples Nacional',       descricao: 'Veja o DAS do mês calculado pelas notas emitidas, com faixa, alíquota efetiva e vencimento já ajustado aos feriados, e revise os últimos 5 anos para achar imposto pago a mais.', imagem: '/modulo-simples-nacional.webp' },
    { icone: 'Truck',        nome: 'Transporte de Cargas',   descricao: 'Emita CT-e e MDF-e sem sair do sistema: frete, carta de correção, complemento e substituição, CIOT e pagamento do frete, encerramento da viagem e emissão em contingência quando a SEFAZ cai. A conta a receber do frete nasce sozinha.', imagem: '/modulo-transporte-cargas.webp' },
    { icone: 'IdCard',       nome: 'Recursos Humanos',       descricao: 'Ficha do funcionário e do sócio com pró-labore, férias, 13º salário, vale-transporte, refeição e planos, afastamentos, exames ocupacionais (ASO), prévia do holerite e da rescisão, crachá e ponto. eSocial completo: admissão, folha, pagamentos, fechamento do mês, exames, afastamentos e desligamento, com correção e exclusão de eventos.', imagem: '/modulo-rh-esocial.webp' },
    { icone: 'Briefcase',    nome: 'Escritório Contábil',    descricao: 'Para o contador: painel com o DAS estimado de todas as empresas atendidas, o movimento do mês de cada cliente chegando pronto, com prazo e lembrete automático por e-mail, e o portal Vale hoje? com as mudanças da legislação conferidas na fonte oficial.', imagem: '/modulo-escritorio-contabil.webp' },
    { icone: 'BookOpen',     nome: 'Contabilidade',          descricao: 'Plano de contas, lançamentos com históricos padrão, saldo inicial, razão, balancete e fechamento do mês. Importe a ECD do sistema anterior e continue de onde parou.', imagem: '/modulo-contabilidade.webp' },
    { icone: 'CreditCard',   nome: 'Boletos',                descricao: 'Emita boletos pelo seu banco (Inter, Cora ou Asaas) com baixa automática quando o cliente paga, envio por e-mail e a conta a receber atualizada sozinha.', imagem: '/komtec_boleto_baixa_automatica.webp' },
    { icone: 'Gavel',        nome: 'Licitações',             descricao: 'Acompanhe editais do Portal Nacional de Contratações Públicas (PNCP) e guarde os documentos e certidões da empresa, com aviso por e-mail antes de vencer.', imagem: '/modulo-licitacoes.webp' },
    { icone: 'MapPin',       nome: 'Rotas e Venda Externa',  descricao: 'Monte a carga do caminhão, emita a nota de remessa, registre as vendas no caminho e feche a rota com o retorno do que sobrou. O vendedor externo tem um modo próprio no celular.', imagem: '/modulo-rotas-venda-externa.webp' },
    { icone: 'Store', nome: 'Marketplace', descricao: 'Integre com Mercado Livre e Shopee para vender em múltiplos canais sem sair do sistema — do anúncio ao pedido, tudo sincronizado com seu estoque. Atende qualquer segmento, de peças a moda.', imagem: '/marketplace-pecas-automotivas.webp' },
    { icone: 'Users',        nome: 'Clientes e Fornecedores',descricao: 'Cadastre pessoas físicas e jurídicas com endereços, contatos, histórico de compras e documentos. Consulta automática de CNPJ e validação de CPF integrada.', imagem: '/komtec_parceiros.webp' },
    { icone: 'BarChart3',    nome: 'Dashboard e Relatórios', descricao: 'Acompanhe os indicadores da sua empresa em tempo real com gráficos por período. Relatórios de vendas, estoque, financeiro e muito mais — exportáveis em PDF.', imagem: '/komtec_relatorios.webp' },
  ],
};

// ── Diferenciais ──────────────────────────────────────────────────────────────
export interface DiferencialItem {
  titulo: string;
  descricao: string;
  imagem: string;
  icone: string;
  gradiente: string;
  destaque: string;
  iconeCorFundo: string;
  iconeCorTexto: string;
}

export interface DiferenciaisContent {
  titulo: string;
  subtitulo: string;
  items: DiferencialItem[];
}

export const DEFAULT_DIFERENCIAIS: DiferenciaisContent = {
  titulo: 'Diferenciais do ERP KomTec Pro',
  subtitulo: 'Desenvolvido especialmente para empresas brasileiras que precisam de um sistema simples, seguro e completo.',
  items: [
    { icone: 'Building2',      titulo: 'Multi-empresa',          descricao: 'Cada empresa tem seus dados completamente isolados. Ideal para grupos com várias filiais ou negócios.',                                              imagem: '/komtec_multi_empresa.png',  gradiente: 'from-orange-500/60 via-amber-600/40 to-transparent',   destaque: 'bg-orange-500/20 border-orange-400/30 text-orange-300', iconeCorFundo: 'bg-orange-500/20',  iconeCorTexto: 'text-orange-300' },
    { icone: 'Shield',         titulo: 'Seus dados protegidos',  descricao: 'Conexão criptografada (HTTPS), acesso por perfil de usuário, registro de quem alterou cada informação e backup automático todos os dias.',                                                     imagem: '/komtec_seguranca.png',      gradiente: 'from-indigo-500/60 via-blue-600/40 to-transparent',    destaque: 'bg-indigo-500/20 border-indigo-400/30 text-indigo-300', iconeCorFundo: 'bg-indigo-500/20',  iconeCorTexto: 'text-indigo-300' },
    { icone: 'Globe',          titulo: 'Acesso de qualquer lugar',descricao: 'Sistema 100% web — acesse do computador, tablet ou celular, sem instalar nada.',                                                                      imagem: '/komtec_acesso_remoto.png',  gradiente: 'from-emerald-500/60 via-teal-600/40 to-transparent',   destaque: 'bg-emerald-500/20 border-emerald-400/30 text-emerald-300', iconeCorFundo: 'bg-emerald-500/20', iconeCorTexto: 'text-emerald-300' },
    { icone: 'Zap',            titulo: 'Feito para o dia a dia', descricao: 'Telas pensadas para quem usa o sistema o dia todo: busca rápida e funciona bem no computador, no tablet e no celular.',                                                         imagem: '/komtec_rapido_moderno.png', gradiente: 'from-yellow-500/60 via-orange-500/40 to-transparent',  destaque: 'bg-yellow-500/20 border-yellow-400/30 text-yellow-300', iconeCorFundo: 'bg-yellow-500/20',  iconeCorTexto: 'text-yellow-300' },
    { icone: 'RefreshCw',      titulo: 'Sempre atualizado',      descricao: 'Mais de 200 melhorias entregues em 2026, todas no ar sem você instalar nada. As novidades aparecem dentro do próprio sistema.',                                                               imagem: '/komtec_atualizado.png',     gradiente: 'from-violet-500/60 via-purple-600/40 to-transparent',  destaque: 'bg-violet-500/20 border-violet-400/30 text-violet-300', iconeCorFundo: 'bg-violet-500/20',  iconeCorTexto: 'text-violet-300' },
    { icone: 'HeadphonesIcon', titulo: 'Suporte com quem fez',   descricao: 'Peça ajuda pelo próprio sistema, em Suporte KomTec, e fale direto com quem desenvolve. Sugestão boa vira melhoria.',                                                                  imagem: '/komtec_suporte.png',        gradiente: 'from-cyan-500/60 via-sky-600/40 to-transparent',       destaque: 'bg-cyan-500/20 border-cyan-400/30 text-cyan-300',       iconeCorFundo: 'bg-cyan-500/20',    iconeCorTexto: 'text-cyan-300' },
  ],
};

// ── Depoimentos ───────────────────────────────────────────────────────────────
export interface DepoimentoItem {
  nome: string;
  empresa: string;
  cargo: string;
  texto: string;
}

export interface DepoimentosContent {
  titulo: string;
  subtitulo: string;
  items: DepoimentoItem[];
}

export const DEFAULT_DEPOIMENTOS: DepoimentosContent = {
  titulo: 'O que nossos clientes dizem',
  subtitulo: 'Empresas que transformaram sua gestão com o ERP KomTec Pro.',
  items: [],
};

// ── FAQ ───────────────────────────────────────────────────────────────────────
export interface FaqItem {
  pergunta: string;
  resposta: string;
}

export interface FaqContent {
  titulo: string;
  subtitulo: string;
  items: FaqItem[];
}

export const DEFAULT_FAQ: FaqContent = {
  titulo: 'Perguntas frequentes',
  subtitulo: 'Tire suas dúvidas antes de falar com a nossa equipe.',
  items: [
    { pergunta: 'Preciso instalar algum programa para usar o sistema?',     resposta: 'Não. O ERP KomTec Pro é 100% web — basta ter um navegador (Chrome, Edge, Firefox) e acesso à internet. Funciona no computador, tablet e celular, sem instalação.' },
    { pergunta: 'O sistema emite Nota Fiscal Eletrônica (NF-e)?',           resposta: 'Sim. O sistema possui módulo completo de NF-e integrado à SEFAZ, permitindo emitir, cancelar e consultar notas fiscais diretamente, sem precisar de outro programa.' },
    { pergunta: 'Os dados da minha empresa ficam misturados com os de outras?', resposta: 'Não. Cada empresa tem seus dados completamente isolados em um ambiente exclusivo. Nenhuma empresa acessa ou visualiza informações de outra.' },
    { pergunta: 'Onde ficam meus dados e como é feito o backup?',          resposta: 'Os dados ficam no nosso servidor, acessado sempre por conexão criptografada (HTTPS). Todo dia, de madrugada, o sistema faz uma cópia de segurança completa do banco de dados, e guardamos as cópias dos últimos 30 dias.' },
    { pergunta: 'Quantos usuários posso ter no sistema?',                   resposta: 'O número de usuários depende do plano contratado. Temos planos para pequenas empresas (até 2 usuários) até planos empresariais com usuários ilimitados. Consulte-nos para o plano ideal.' },
    { pergunta: 'Como funciona o suporte técnico?',                         resposta: 'O suporte é feito exclusivamente pelo próprio sistema: no menu Suporte KomTec você descreve o que precisa e acompanha o atendimento. Quem atende é a equipe técnica que desenvolveu o sistema, com respostas rápidas e precisas. Não prestamos suporte pelo WhatsApp.' },
    { pergunta: 'É possível importar meus dados de outro sistema?',         resposta: 'Sim. O sistema suporta importação de produtos via Excel, PDF e XML (NF-e). Para migrações mais complexas, nossa equipe oferece suporte dedicado no processo.' },
    { pergunta: 'O sistema funciona para qualquer segmento de empresa?',    resposta: 'Sim. O ERP KomTec Pro atende comércio, distribuidoras, prestadores de serviço e indústrias. Os módulos são flexíveis e podem ser configurados conforme a necessidade do seu negócio.' },
    { pergunta: 'O sistema ajuda a encontrar licitações?',                  resposta: 'Sim. O módulo Licitações procura todos os dias os editais abertos no Portal Nacional de Contratações Públicas (PNCP), em todo o Brasil, e mostra só os que têm itens ligados ao ramo da sua empresa. Cada edital recebe uma nota de aderência e você pode receber as novas oportunidades por e-mail.' },
    { pergunta: 'O sistema mostra quais documentos o edital exige?',        resposta: 'Sim. Com um clique o sistema lê o edital e lista as exigências de habilitação (certidões, atestados, balanço e outras), com o trecho de cada uma, e você marca o que já tem. A proposta continua sendo enviada na plataforma indicada pelo órgão — o sistema mostra o link.' },
  ],
};

// ── Planos ────────────────────────────────────────────────────────────────────
export interface PlanosDiferencial {
  titulo: string;
  descricao: string;
  icone: string;
}

export interface PlanosContent {
  titulo: string;
  subtitulo: string;
  texto: string;
  diferenciais: PlanosDiferencial[];
}

export const DEFAULT_PLANOS: PlanosContent = {
  titulo: 'Proposta personalizada para o seu negócio',
  subtitulo: 'Investimento',
  texto: 'Não acreditamos em tabela de preços genérica. Queremos entender a sua empresa para oferecer o plano certo — com os módulos que você realmente precisa e um investimento que caiba no seu orçamento.',
  diferenciais: [
    { icone: 'Users',    titulo: 'Cada empresa é única',    descricao: 'O número de usuários, módulos e necessidades varia. Por isso criamos uma proposta sob medida para o seu perfil.' },
    { icone: 'Settings', titulo: 'Implantação assistida',   descricao: 'Nossa equipe acompanha a configuração do sistema e o treinamento da sua equipe desde o primeiro dia.' },
    { icone: 'TrendingUp', titulo: 'Cresce com você',       descricao: 'Comece com o essencial e adicione módulos conforme sua empresa cresce — sem trocar de sistema.' },
  ],
};

// ── Central de Informações ──────────────────────────────────────────────────────
export interface FonteArtigo {
  label: string;
  url: string;
}

export interface InformacaoArtigo {
  slug: string;
  titulo: string;
  resumo: string;
  categoria: string;
  data: string;
  tempoLeitura: string;
  // Caminho relativo a /public (ex: '/informacoes-reforma-tributaria.webp'). Vazio = usa o
  // placeholder visual no lugar da capa.
  imagem?: string;
  // Corpo do artigo em markdown leve: linha começando com "## " vira título de
  // seção, linha começando com "- " vira item de lista, linha em branco separa
  // parágrafos. Sem suporte a negrito/links dentro do texto.
  conteudo: string;
  fontes: FonteArtigo[];
  aviso?: string;
  // 27/12/2026: perguntas frequentes no fim do guia (viram dados estruturados FAQPage para o Google)
  perguntas?: { pergunta: string; resposta: string }[];
  publicado: boolean;
}

export interface InformacoesContent {
  items: InformacaoArtigo[];
}

export const DEFAULT_INFORMACOES: InformacoesContent = {
  items: [
    {
      slug: "retificacao-esocial-gera-multa",
      titulo: "Retificação no eSocial gera multa? Quando há penalidade e como evitar",
      resumo: "Corrigir um evento no eSocial não gera multa por si só. Veja de onde vêm as multas de verdade (atraso, omissão e imposto pago a menor), quanto custam e como corrigir sem prejuízo.",
      categoria: "RH",
      data: "Dezembro de 2026",
      tempoLeitura: "6 min de leitura",
      imagem: "/guia-esocial-multa-retificacao.webp",
      conteudo: `## Resposta curta: retificar não dá multa

Retificar um evento no eSocial é o caminho previsto para corrigir uma informação enviada errada. O simples envio da retificação não gera multa. Pelo contrário: corrigir rápido, antes de uma fiscalização, é a melhor forma de evitar penalidade.

O que pode gerar multa é outra coisa: o atraso no envio, a falta de envio (omissão) ou a diferença de imposto que aparece depois da correção.

## De onde vêm as multas de verdade

- Admissão informada fora do prazo: o registro do empregado é exigido pela CLT. A falta de registro tem multa prevista no art. 47 da CLT (R$ 3.000,00 por empregado, ou R$ 800,00 para microempresa e empresa de pequeno porte).
- Dados do empregado não informados: o art. 47-A da CLT prevê multa de R$ 600,00 por empregado prejudicado.
- Eventos de saúde e segurança do trabalho fora do prazo: por exemplo, a comunicação de acidente de trabalho (CAT, evento S-2210) tem prazo curto e multa prevista na legislação previdenciária.
- Folha que aumenta o imposto depois do vencimento: quando a retificação aumenta as contribuições de um mês já vencido, a diferença precisa ser paga com juros e multa de mora.
- DCTFWeb entregue fora do prazo: a declaração que nasce do fechamento da folha tem multa por atraso na entrega.

Repare que em todos os casos a multa vem do atraso, da omissão ou do imposto pago a menor, e não do ato de retificar.

## Quando a retificação mexe no imposto

Se a correção muda o valor das contribuições (INSS, por exemplo), depois do fechamento do mês o sistema gera de novo as informações que alimentam a DCTFWeb. Aí existem dois cenários:

- Correção antes do vencimento da guia: transmita a DCTFWeb de novo e pague a guia correta, sem acréscimos.
- Correção depois do vencimento: a diferença a pagar vai com juros e multa de mora. Se a correção diminui o imposto, o valor pago a mais pode ser compensado ou restituído, conforme orientação do seu contador.

## Como corrigir sem prejuízo

- Corrija assim que perceber o erro. Quanto antes, menor a chance de atraso e de acréscimos.
- Retifique o evento certo (por exemplo, o S-1200 para a folha) em vez de excluir e mandar de novo.
- Se o mês já foi fechado, reabra (S-1298), corrija e feche de novo (S-1299).
- Confira se a DCTFWeb precisa ser transmitida de novo e se há guia complementar.
- Guarde o motivo da correção. Ele ajuda numa eventual fiscalização.

## Como fazer no ERP KomTec Pro

No ERP KomTec Pro, as correções do eSocial ficam no módulo RH › eSocial. O sistema monta a retificação ligada ao recibo do envio original, avisa quando é preciso reabrir o mês ou ajustar o pagamento (S-1210) e mostra o que mudou antes de enviar. Assim a correção sai no evento certo e na hora certa.`,
      perguntas: [
        { pergunta: "Retificar um evento no eSocial gera multa?", resposta: "Não. A retificação é o caminho previsto para corrigir uma informação. As multas vêm do atraso, da omissão ou do imposto pago a menor, e não do ato de corrigir." },
        { pergunta: "Qual a multa por não registrar o empregado no eSocial?", resposta: "O art. 47 da CLT prevê R$ 3.000,00 por empregado não registrado, ou R$ 800,00 para microempresa e empresa de pequeno porte." },
        { pergunta: "Corrigi a folha depois do vencimento da guia. O que acontece?", resposta: "Se a correção aumentou as contribuições, a diferença deve ser paga com juros e multa de mora, depois de transmitir a DCTFWeb de novo." },
        { pergunta: "É melhor excluir o evento e mandar de novo?", resposta: "Na maioria dos casos, não. Retificar mantém o vínculo com o recibo original. A exclusão (S-3000) é para o evento que não deveria ter sido enviado." },
      ],
      fontes: [
        { label: "Consolidação das Leis do Trabalho, arts. 47 e 47-A (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm" },
        { label: "Manual de Orientação do eSocial (gov.br)", url: "https://www.gov.br/esocial/pt-br/documentacao-tecnica/manuais" },
        { label: "DCTFWeb (Receita Federal)", url: "https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/declaracoes-e-demonstrativos/dctfweb" },
      ],
      aviso: "Este guia tem caráter informativo e não substitui a orientação do seu contador. Os valores de multa citados seguem a CLT vigente em dezembro de 2026.",
      publicado: true,
    },
    {
      slug: "como-reabrir-folha-pagamento-esocial-s1298",
      titulo: "Como reabrir a folha de pagamento no eSocial (S-1298): passo a passo",
      resumo: "O mês já foi fechado e você precisa corrigir a folha? Veja quando usar o evento S-1298 (reabertura), o que muda na DCTFWeb e como fechar de novo com o S-1299.",
      categoria: "RH",
      data: "Dezembro de 2026",
      tempoLeitura: "5 min de leitura",
      imagem: "/guia-esocial-reabrir-folha.webp",
      conteudo: `## Por que a folha precisa ser reaberta

Quando a folha do mês é fechada no eSocial, com o evento S-1299, os eventos periódicos daquele período ficam travados: remuneração (S-1200), pagamentos (S-1210) e outros. É esse fechamento que gera as informações da DCTFWeb e a guia de recolhimento.

Se depois disso você descobre um erro, não dá para mandar a correção direto. Primeiro é preciso reabrir o período com o evento S-1298.

## Quando usar o S-1298

- Para retificar a remuneração (S-1200) de um mês já fechado.
- Para incluir um trabalhador que ficou fora da folha.
- Para corrigir pagamentos (S-1210) já fechados.
- Para ajustar outras informações periódicas daquele mês.

## Passo a passo

- Envie o S-1298 informando o período que será reaberto. Para a folha mensal, informe o mês e o ano; para o 13º salário, o ano.
- Aguarde o retorno de sucesso do eSocial.
- Faça as correções: retificações do S-1200, do S-1210 ou inclusão de eventos que faltavam.
- Envie o S-1299 para fechar o período de novo.
- Confira a DCTFWeb gerada pelo novo fechamento e transmita, se for o caso.

## O que muda na DCTFWeb

O novo fechamento gera de novo as informações das contribuições do mês. A DCTFWeb daquele período precisa ser transmitida outra vez. Se o valor aumentou e a guia já venceu, a diferença vai com juros e multa de mora. Se diminuiu, converse com o seu contador sobre compensação ou restituição.

## Cuidados

- Reabrir não apaga nada. Os eventos enviados continuam lá, até você retificar.
- Não esqueça de fechar de novo. Período reaberto e não fechado deixa a DCTFWeb pendente.
- Reabra só o período que precisa de correção.
- Se o erro está no cadastro do trabalhador (salário, função, dados pessoais), corrija também o evento de cadastro. Senão, o erro volta no mês seguinte.

## Como fazer no ERP KomTec Pro

No ERP KomTec Pro, a reabertura fica no cartão Fechamento do mês, dentro de RH › eSocial. Clique em Reabrir o mês e o sistema envia o S-1298. Depois das correções, o mesmo cartão fecha o período de novo com o S-1299. O sistema avisa quando um pagamento já informado precisa de ajuste antes da retificação.`,
      perguntas: [
        { pergunta: "O que é o evento S-1298 do eSocial?", resposta: "É a reabertura dos eventos periódicos de um período já fechado. Ele permite corrigir a folha (S-1200), os pagamentos (S-1210) e outras informações daquele mês." },
        { pergunta: "Preciso reabrir a folha para retificar o S-1200?", resposta: "Sim, se o mês já foi fechado com o S-1299. Com o mês aberto, a retificação pode ser enviada direto." },
        { pergunta: "Depois de reabrir, o que preciso fazer?", resposta: "Fazer as correções e fechar o período de novo com o S-1299. O novo fechamento gera de novo as informações da DCTFWeb, que precisa ser transmitida outra vez." },
        { pergunta: "Reabrir a folha gera multa?", resposta: "Não. A reabertura é só o caminho para corrigir. Multa pode haver se a correção aumentar o imposto depois do vencimento (juros e multa de mora sobre a diferença)." },
      ],
      fontes: [
        { label: "Manual de Orientação do eSocial (gov.br)", url: "https://www.gov.br/esocial/pt-br/documentacao-tecnica/manuais" },
        { label: "Documentação técnica do eSocial (gov.br)", url: "https://www.gov.br/esocial/pt-br/documentacao-tecnica" },
      ],
      aviso: "Este guia tem caráter informativo e não substitui a orientação do seu contador. Os procedimentos seguem o leiaute S-1.3 do eSocial.",
      publicado: true,
    },
    {
      slug: "como-informar-remuneracao-esocial-manualmente",
      titulo: "Como informar a remuneração no eSocial manualmente (S-1200): passo a passo",
      resumo: "Sem sistema de folha? Veja como informar a remuneração do trabalhador direto no portal do eSocial: rubricas, folha do mês, pagamentos e fechamento — e quando vale a pena automatizar.",
      categoria: "RH",
      data: "Dezembro de 2026",
      tempoLeitura: "6 min de leitura",
      imagem: "/guia-esocial-remuneracao-manual.webp",
      conteudo: `## Dá para fazer sem sistema?

Dá. O próprio eSocial tem um portal na internet (o módulo web) em que o empregador informa os dados da folha sem precisar de um sistema próprio. É uma opção comum para empresas com poucos empregados. Mas tudo é digitado à mão, trabalhador por trabalhador, todo mês.

## Antes de começar

- Acesse o portal do eSocial com certificado digital ou com a conta gov.br, conforme o tipo de empregador.
- Tenha a tabela de rubricas cadastrada (evento S-1010). Rubrica é cada tipo de valor da folha: salário, hora extra, adicional, desconto de INSS, vale-transporte. Cada rubrica diz se incide INSS, FGTS e imposto de renda.
- Os trabalhadores precisam estar admitidos no eSocial (evento S-2200).

## Passo 1: informe a remuneração do mês (S-1200)

No portal, vá até a área de folha de pagamento, escolha o mês (período de apuração) e o trabalhador. Inclua a remuneração informando cada rubrica e o valor. Confira as bases de cálculo que o portal mostra e salve.

Repita para cada trabalhador. Um trabalhador que recebeu no mês e ficou sem remuneração informada fica de fora das contribuições.

## Passo 2: informe os pagamentos (S-1210)

Informe a data e o valor efetivamente pagos a cada trabalhador. O pagamento fica ligado à remuneração do mês e é usado, por exemplo, para o imposto de renda retido.

## Passo 3: feche a folha (S-1299)

Depois de informar todos os trabalhadores, feche a folha do mês. O fechamento consolida as contribuições e gera as informações da DCTFWeb, de onde sai a guia de recolhimento (DARF).

## Erros comuns no preenchimento manual

- Rubrica cadastrada com incidência errada: o INSS ou o FGTS saem errados em todos os meses.
- Esquecer um trabalhador ou um valor do mês, como hora extra ou adicional.
- Informar o pagamento numa data diferente da real.
- Fechar a folha antes de conferir as bases de cálculo.

Se precisar corrigir depois do fechamento, reabra o período (S-1298), retifique e feche de novo.

## Quando vale a pena automatizar

O preenchimento manual funciona, mas cada mês exige digitar tudo de novo, e o risco de erro cresce com o número de trabalhadores. Um sistema de folha calcula as rubricas, gera os eventos com os valores certos e mantém o histórico para retificações.

## Como fazer no ERP KomTec Pro

No ERP KomTec Pro, o módulo RH calcula a folha do mês a partir do cadastro dos funcionários e do movimento do mês (horas extras, faltas, benefícios). Em RH › eSocial, o cartão Folha do mês envia o S-1200 de cada funcionário; o cartão Pagamentos envia o S-1210; e o Fechamento do mês envia o S-1299. Nada é digitado duas vezes, e as correções saem como retificação ligada ao envio original.`,
      perguntas: [
        { pergunta: "Posso informar a folha no eSocial sem sistema?", resposta: "Sim. O eSocial tem um portal na internet em que o empregador informa remuneração, pagamentos e fecha a folha, digitando os dados de cada trabalhador." },
        { pergunta: "O que preciso ter antes de informar a remuneração?", resposta: "A tabela de rubricas cadastrada (S-1010) e os trabalhadores admitidos no eSocial (S-2200)." },
        { pergunta: "Qual a diferença entre S-1200 e S-1210?", resposta: "O S-1200 informa a remuneração do mês, rubrica por rubrica. O S-1210 informa a data e o valor efetivamente pagos ao trabalhador." },
        { pergunta: "Depois de informar a remuneração, o que falta?", resposta: "Informar os pagamentos (S-1210) e fechar a folha (S-1299), que gera as informações da DCTFWeb e a guia de recolhimento." },
      ],
      fontes: [
        { label: "Portal do eSocial (gov.br)", url: "https://www.gov.br/esocial/pt-br" },
        { label: "Manual de Orientação do eSocial (gov.br)", url: "https://www.gov.br/esocial/pt-br/documentacao-tecnica/manuais" },
      ],
      aviso: "Este guia tem caráter informativo e não substitui a orientação do seu contador. Os nomes dos menus do portal do eSocial podem mudar; os eventos seguem o leiaute S-1.3.",
      publicado: true,
    },
    {
      slug: "como-classificar-produtos-reforma-tributaria-ibs-cbs",
      titulo: "Como classificar produtos na Reforma Tributária (IBS e CBS): guia prático para 2027",
      resumo: "Passo a passo para definir o CST e a classificação tributária (cClassTrib) de cada produto na Reforma Tributária: por onde começar, como usar o NCM, quando o produto tem redução e os erros mais comuns.",
      categoria: "Fiscal",
      data: "Dezembro de 2026",
      tempoLeitura: "9 min de leitura",
      imagem: "/guia-classificacao-reforma.webp",
      conteudo: `## O que é "classificar" um produto na Reforma Tributária

Com a Reforma Tributária, o PIS, a COFINS, o ICMS e o ISS estão sendo substituídos, aos poucos, por dois tributos novos: a CBS (federal) e o IBS (estados e municípios). Para calcular esses tributos, cada item da nota fiscal passa a levar duas informações novas:

- CST do IBS/CBS: um código de 3 números que diz a situação do item. O mais comum é 000, tributação integral.
- Classificação tributária (cClassTrib): um código de 6 números que detalha essa situação. O mais comum é 000001, situações tributadas integralmente pelo IBS e pela CBS.

Classificar um produto é escolher esse par de códigos. Ele decide se o item paga a alíquota cheia, tem redução (por exemplo, 60% ou 100%), é isento, imune ou tem outro tratamento previsto na Lei Complementar nº 214/2025.

## Por que isso importa agora

Os códigos já existem nas notas desde 2026, o ano de teste. A partir de 2027 eles passam a valer de verdade: a CBS entra no lugar do PIS e da COFINS, e as empresas do Simples Nacional passam a informar o IBS e a CBS na nota. Um produto classificado errado sai com imposto a mais ou a menos, o cliente pode recusar a nota e o erro aparece no cruzamento de dados do Fisco.

## Passo 1: comece pela tributação integral

A regra geral é simples: se o produto não está em nenhum dos anexos de benefício da LC 214/2025, ele é tributado integralmente. O par é CST 000 com classificação 000001.

Para a maior parte das empresas de comércio e indústria (peças, máquinas, materiais de construção, ferramentas, eletrônicos, vestuário comum), isso cobre quase todos os itens. Por isso, o caminho mais rápido é classificar tudo como integral e depois revisar só os produtos que podem ter benefício.

## Passo 2: use o NCM para achar quem pode ter benefício

Os benefícios da reforma são ligados ao NCM do produto. A lei tem anexos com listas de NCM que podem ter redução, por exemplo:

- Anexo I: cesta básica nacional (redução de 100%).
- Anexo IV: dispositivos médicos (redução de 60%).
- Anexo V: dispositivos de acessibilidade para pessoas com deficiência (redução de 60%).
- Anexo IX: insumos agropecuários (redução de 60%).

Cuidado com a armadilha mais comum: o NCM aparecer no anexo NÃO significa que o seu produto tem direito. O anexo descreve um produto específico. Exemplo real: o NCM 8421.29.90 (aparelhos para filtrar líquidos) aparece no Anexo IV, mas só para filtros de linha arterial e venosa, de uso hospitalar. Um filtro hidráulico de máquina, com o mesmo NCM, é tributado integralmente.

A regra é: se o NCM aparece num anexo, leia o texto do item da lei e confira se o seu produto é exatamente aquilo. Se for, use a classificação do anexo. Se não for, fica a integral.

## Passo 3: veja o que o seu fornecedor está usando

Desde 2026, muitos fornecedores já emitem notas com o CST e a classificação do IBS/CBS preenchidos. A nota de compra é uma ótima pista: se o fabricante classificou o produto com redução, vale entender o motivo. Não é uma garantia (o fornecedor também pode errar, e o tratamento pode depender de quem compra), mas ajuda a revisar.

## Passo 4: trate as exceções produto a produto

Às vezes, dois produtos com o mesmo NCM têm tratamentos diferentes: um é dispositivo médico e outro não, um é insumo agropecuário e outro é de uso industrial. Nesses casos, a classificação precisa ser definida no cadastro do produto, e não só no NCM.

Uma forma organizada de trabalhar é:

- Definir a classificação por NCM, que vale para todos os produtos daquele NCM.
- Abrir exceção no cadastro do produto quando ele for diferente dos outros do mesmo NCM.
- Deixar a integral (000 / 000001) como padrão para o que ainda não foi revisado.

## Erros mais comuns

- Usar a classificação do anexo só porque o NCM aparece nele, sem ler a descrição do item.
- Copiar a classificação de outro produto parecido sem conferir o NCM.
- Esquecer que o tratamento pode mudar conforme quem compra (por exemplo, venda para órgão público ou para produtor rural).
- Classificar serviços pela NCM. Serviço usa a NBS (Nomenclatura Brasileira de Serviços), e a classificação vai na nota de serviço (NFS-e).
- Deixar para a última hora. A revisão é feita uma vez e depois só é mantida, mas leva tempo quando o cadastro é grande.

## De onde vêm os códigos oficiais

As tabelas de CST e de classificação tributária são publicadas pela Receita Federal e pelo Comitê Gestor do IBS no Portal da Nota Fiscal Eletrônica. A Receita também disponibiliza uma calculadora oficial da Reforma Tributária que usa essas mesmas tabelas e confere se a combinação de códigos é aceita em cada tipo de nota.

## Como fazer no ERP KomTec Pro

No ERP KomTec Pro essa revisão é feita numa tela só, em Fiscal › Classificação da reforma. O sistema lista os NCM dos seus produtos, com quanto cada um vendeu nos últimos 12 meses, e já traz sugestões: a integral quando o NCM não aparece em nenhum anexo, a classificação usada pelo fornecedor nas notas de compra e, quando o NCM aparece num anexo, o texto da lei para você conferir antes de aceitar. As sugestões simples podem ser aceitas de uma vez, e um produto diferente dos outros do mesmo NCM ganha classificação própria no cadastro.

Depois, em Fiscal › Conferência da reforma, você simula qualquer nota numa data futura e vê, item a item, como o IBS e a CBS vão sair, calculados pela calculadora oficial da Receita.`,
      perguntas: [
        { pergunta: "Todo produto precisa ter CST e cClassTrib?", resposta: "Sim. Na nota fiscal com IBS e CBS, cada item leva os dois códigos. Quando o produto não tem nenhum benefício, usa-se CST 000 com a classificação 000001 (tributação integral)." },
        { pergunta: "O NCM do meu produto aparece num anexo da LC 214/2025. Ele tem redução?", resposta: "Não necessariamente. O anexo descreve um produto específico. É preciso ler a descrição do item da lei e conferir se o seu produto é exatamente aquilo. Se não for, a tributação é integral." },
        { pergunta: "Posso usar a mesma classificação que o meu fornecedor usou?", resposta: "Ajuda como pista, mas não é garantia. O fornecedor também pode errar, e o tratamento pode depender de quem compra. Use como ponto de partida e confira o NCM e o texto da lei." },
        { pergunta: "Serviço também tem classificação?", resposta: "Tem, mas pela NBS (Nomenclatura Brasileira de Serviços) e não pelo NCM. A classificação do serviço vai na nota fiscal de serviço (NFS-e)." },
        { pergunta: "Errei a classificação. O que acontece?", resposta: "A nota pode sair com IBS e CBS errados. Corrija a classificação para as próximas notas e converse com o seu contador sobre as notas já emitidas, que podem precisar de ajuste." },
      ],
      fontes: [
        { label: "Lei Complementar nº 214/2025 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm" },
        { label: "Portal da Nota Fiscal Eletrônica — documentos da Reforma Tributária", url: "https://www.nfe.fazenda.gov.br/portal/listaConteudo.aspx?tipoConteudo=04BIflQt1aY=" },
        { label: "Calculadora da Reforma Tributária (Receita Federal)", url: "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2025/julho/receita-federal-libera-ferramenta-oficial-de-calculo-da-reforma-tributaria-sobre-o-consumo" },
      ],
      aviso: "Este guia tem caráter informativo e não substitui a orientação do seu contador. A classificação de cada produto deve ser conferida com um profissional de contabilidade, considerando a operação e o cliente.",
      publicado: true,
    },
    {
      slug: "cst-cclasstrib-ibs-cbs-o-que-e",
      titulo: "CST e cClassTrib do IBS e da CBS: o que são e como escolher o código certo",
      resumo: "Entenda o que significam o CST e o cClassTrib da Reforma Tributária, os códigos mais usados (000, 200, 410, 550…), como eles aparecem na nota fiscal e como escolher o certo para cada item.",
      categoria: "Fiscal",
      data: "Dezembro de 2026",
      tempoLeitura: "7 min de leitura",
      imagem: "/guia-cst-cclasstrib.webp",
      conteudo: `## Dois códigos novos em cada item da nota

Na nota fiscal da Reforma Tributária, cada item ganha um grupo chamado IBSCBS. Dentro dele vêm dois códigos que dizem como o item é tributado:

- CST (Código de Situação Tributária) do IBS/CBS: 3 números, a situação geral do item.
- cClassTrib (Código de Classificação Tributária): 6 números, o detalhe dentro daquela situação. Os 3 primeiros números do cClassTrib são o próprio CST.

Pense no CST como a família e no cClassTrib como o caso específico. Exemplo: o CST 200 é "alíquota reduzida"; o cClassTrib 200003 é "venda de produtos destinados à alimentação humana (Anexo I)", com redução de 100%.

## Os CST mais usados

- 000 — Tributação integral: a regra geral, alíquota cheia.
- 010 e 011 — Tributação com alíquotas uniformes (setores específicos).
- 200 — Alíquota reduzida: cesta básica, saúde, educação, insumos agropecuários e outros dos anexos da lei.
- 220 e 221 — Alíquota fixa (casos como combustíveis em regime específico).
- 400 — Isenção.
- 410 — Imunidade e não incidência (exportação, produtor rural não contribuinte, entre outros).
- 510 e 515 — Diferimento.
- 550 — Suspensão.
- 620 — Tributação monofásica (combustíveis).
- 800 e seguintes — Transferência de crédito e ajustes.

## Os cClassTrib mais comuns no comércio

- 000001 — Situações tributadas integralmente pelo IBS e pela CBS. É o código da maioria dos produtos.
- 200003 — Alimentos da cesta básica (Anexo I), redução de 100%.
- 200030 — Venda de dispositivos médicos (Anexo IV), redução de 60%.
- 200031 — Dispositivos de acessibilidade (Anexo V), redução de 60%.
- 410014 — Fornecimento de produtor rural não contribuinte.

A tabela completa tem mais de 150 classificações e é atualizada de tempos em tempos. Cada classificação diz em quais documentos pode ser usada (NF-e, NFC-e, NFS-e, CT-e) e qual a redução de cada tributo.

## Como o código aparece no XML da NF-e

No item da nota, o grupo fica assim, de forma simplificada: o CST (por exemplo, 000), o cClassTrib (por exemplo, 000001) e, quando o CST exige, os valores: base de cálculo, alíquota e valor do IBS estadual, do IBS municipal e da CBS. Quando há redução, aparece também o percentual de redução e a alíquota efetiva.

Para as empresas do Simples Nacional o grupo é diferente: em vez das alíquotas cheias, vai a alíquota efetiva do Simples para o IBS e para a CBS (veja o guia sobre IBS e CBS no Simples).

## Como escolher o código certo

- Comece pelo integral (000 / 000001) para todo produto sem benefício.
- Para produtos que podem ter benefício, procure o NCM nos anexos da LC 214/2025 e leia o texto do item.
- Confira se a classificação vale para o tipo de documento que você emite.
- Atenção às situações que dependem do comprador, como vendas para órgão público ou para produtor rural.
- Na dúvida, fique com o integral e confirme com o seu contador. É mais seguro pagar a alíquota cheia do que aplicar uma redução sem direito.

## Os códigos mudam?

Mudam. A Receita Federal e o Comitê Gestor do IBS publicam versões novas da tabela de classificações. Por isso, é importante usar um sistema que acompanhe as atualizações e avise quando um código deixar de existir.

## Como fazer no ERP KomTec Pro

O ERP KomTec Pro traz a tabela oficial de classificações da Receita. Em Fiscal › Classificação da reforma você busca por código ou por uma palavra (por exemplo, alimentos, saúde, agro), vê a redução de cada classificação e define o código por NCM, com exceção por produto quando precisar. O sistema só aceita classificações válidas para a nota de produto e usa a calculadora oficial da Receita para montar o grupo IBSCBS da nota.`,
      perguntas: [
        { pergunta: "Qual a diferença entre CST e cClassTrib?", resposta: "O CST (3 números) é a situação geral do item, como tributação integral ou alíquota reduzida. O cClassTrib (6 números) é o detalhe dentro dessa situação. Os 3 primeiros números do cClassTrib são o próprio CST." },
        { pergunta: "Qual o código para produto sem benefício nenhum?", resposta: "CST 000 com cClassTrib 000001: situações tributadas integralmente pelo IBS e pela CBS." },
        { pergunta: "Onde encontro a tabela oficial de cClassTrib?", resposta: "No Portal da Nota Fiscal Eletrônica, na área de documentos da Reforma Tributária. A calculadora oficial da Receita Federal usa a mesma tabela." },
        { pergunta: "O CST do IBS/CBS substitui o CST do ICMS e do PIS/COFINS?", resposta: "Não durante a transição. Até os tributos antigos acabarem, a nota leva os dois: os códigos do ICMS e do PIS/COFINS e, no grupo IBSCBS, o CST e o cClassTrib da reforma." },
      ],
      fontes: [
        { label: "Lei Complementar nº 214/2025 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm" },
        { label: "Portal da Nota Fiscal Eletrônica — documentos da Reforma Tributária", url: "https://www.nfe.fazenda.gov.br/portal/listaConteudo.aspx?tipoConteudo=04BIflQt1aY=" },
      ],
      aviso: "Este guia tem caráter informativo e não substitui a orientação do seu contador. Confira sempre a versão mais recente da tabela oficial de classificações.",
      publicado: true,
    },
    {
      slug: "ibs-cbs-simples-nacional-nota-fiscal-2027",
      titulo: "IBS e CBS na nota fiscal do Simples Nacional em 2027: o que muda e como calcular",
      resumo: "O que a NT 2026.005 muda na NF-e das empresas do Simples Nacional: o código de atividade (cAtivSN), o grupo gTribSN, como calcular a alíquota efetiva de IBS e CBS e as rejeições que você precisa evitar.",
      categoria: "Fiscal",
      data: "Dezembro de 2026",
      tempoLeitura: "8 min de leitura",
      imagem: "/guia-simples-ibs-cbs.webp",
      conteudo: `## O Simples também passa a mostrar IBS e CBS na nota

A Nota Técnica 2026.005 trouxe as regras da Reforma Tributária para as empresas do Simples Nacional na NF-e e na NFC-e. A ideia é que o Fisco consiga calcular, item a item, a receita bruta do Simples e a parte do IBS e da CBS de cada venda.

O mais importante para o empresário: o IBS e a CBS que aparecem na nota do Simples não são um imposto a mais. São a parte do próprio DAS que vai para esses tributos. A nota só passa a mostrar isso de forma separada.

## O que muda em cada item da nota

Para a empresa do Simples que não optou pelo regime regular do IBS e da CBS (CRT 1), cada item passa a levar:

- O código de atividade do Simples (cAtivSN), no grupo do produto. Por exemplo: 01 para revenda de mercadorias ou venda de mercadorias industrializadas pelo contribuinte (Anexo I); 02 para demais bens materiais sem ICMS; 90 para operações não tributáveis.
- No grupo IBSCBS: o CST e o cClassTrib do item e o grupo gTribSN, com a alíquota efetiva e o valor do IBS (pIBSSN e vIBSSN) e da CBS (pCBSSN e vCBSSN).
- Não vai o grupo de alíquotas cheias (gIBSCBS), que é para o regime regular.

No total da nota, o grupo IBSCBSTot passa a ter o gTribSN com a soma do IBS e da CBS do Simples.

## Como calcular a alíquota efetiva de IBS e CBS

O cálculo segue a mesma lógica do DAS:

- Some a receita bruta dos últimos 12 meses (RBT12) para descobrir a faixa do Simples.
- Calcule a alíquota efetiva: (RBT12 × alíquota nominal da faixa − parcela a deduzir) ÷ RBT12.
- Multiplique a alíquota efetiva pelo percentual de repartição da CBS e do IBS daquela faixa.

Para o comércio (Anexo I) em 2027 e 2028, a LC 214/2025 (Anexo XVIII) prevê 15,33% de repartição para a CBS e 0,17% para o IBS nas faixas 1 a 5.

Exemplo: uma empresa de comércio com RBT12 de R$ 1.200.000,00 está na 4ª faixa (alíquota nominal de 10,7% e parcela a deduzir de R$ 22.500,00). A alíquota efetiva é 8,825%. A CBS na nota fica em 8,825% × 15,33% = 1,3529%, e o IBS em 8,825% × 0,17% = 0,0150%. Num item de R$ 6.000,00, isso dá R$ 81,17 de CBS e R$ 0,90 de IBS.

## Rejeições que você precisa evitar

A NT criou regras de validação para os totais:

- 1275: algum item tem o grupo gTribSN, mas o total não foi informado.
- 1276: o total foi informado, mas nenhum item tem o grupo.
- 1277: o total do IBS do Simples é diferente da soma dos itens.
- 1284: o total da CBS do Simples é diferente da soma dos itens.

Por isso, o valor de cada item deve ser arredondado uma vez só e o total deve ser exatamente a soma dos itens.

## Casos especiais

- Devolução e retorno por recusa: o grupo IBSCBS do item repete o da nota original.
- Venda para a União (compra governamental) em 2027 e 2028: o IBS vai zerado e a CBS recebe a soma das duas alíquotas efetivas.
- Combustíveis com tributação monofásica (CST 620): usam o grupo de monofasia e não o gTribSN.
- MEI: não informa o grupo IBSCBS.
- Empresa que optou pelo regime regular do IBS e da CBS (o chamado Simples Híbrido): informa o grupo de alíquotas cheias, como as empresas do regime normal.

## Quando começa

Os campos novos já foram liberados em produção nas SEFAZ. Acompanhe o cronograma oficial de obrigatoriedade no Portal da Nota Fiscal Eletrônica e com o seu contador, porque as datas da reforma já foram ajustadas algumas vezes.

## Como fazer no ERP KomTec Pro

No ERP KomTec Pro, a nota do Simples já sai com o código de atividade em cada item e com o grupo do Simples calculado. A tela Fiscal › Conferência da reforma mostra, para cada mês, o RBT12, a faixa, a alíquota efetiva e os percentuais de CBS e IBS que vão na nota, com opção de ajuste manual se o contador indicar outro valor. Os valores de cada item são conferidos pela calculadora oficial da Receita Federal, e o total sai sempre igual à soma dos itens.`,
      perguntas: [
        { pergunta: "O IBS e a CBS na nota do Simples aumentam o imposto?", resposta: "Não. Os valores mostrados são a parte do próprio DAS que vai para o IBS e a CBS. A nota só passa a mostrar isso separado." },
        { pergunta: "O que é o cAtivSN?", resposta: "É o código de atividade do Simples Nacional informado em cada item da nota. Para venda de mercadorias (Anexo I) usa-se 01; para operações que não são receita, como remessas, usa-se 90." },
        { pergunta: "Como calculo a alíquota de CBS e IBS do Simples?", resposta: "Calcule a alíquota efetiva do Simples pelo RBT12 e multiplique pelo percentual de repartição da CBS e do IBS da faixa. No comércio, em 2027 e 2028, a repartição é de 15,33% para a CBS e 0,17% para o IBS nas faixas 1 a 5." },
        { pergunta: "O que significa a rejeição 1277 ou 1284?", resposta: "Que o total do IBS (1277) ou da CBS (1284) do Simples na nota é diferente da soma dos valores dos itens. O total precisa ser exatamente a soma dos itens." },
        { pergunta: "MEI precisa informar IBS e CBS na nota?", resposta: "Não. Pela NT 2026.005, o MEI não informa o grupo IBSCBS." },
      ],
      fontes: [
        { label: "Lei Complementar nº 214/2025 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm" },
        { label: "Portal da Nota Fiscal Eletrônica — Notas Técnicas", url: "https://www.nfe.fazenda.gov.br/portal/listaConteudo.aspx?tipoConteudo=04BIflQt1aY=" },
      ],
      aviso: "Este guia tem caráter informativo e não substitui a orientação do seu contador. Os percentuais e as datas citados seguem a legislação e as notas técnicas publicadas até dezembro de 2026.",
      publicado: true,
    },
    {
      slug: "como-retificar-folha-pagamento-esocial-s1200",
      titulo: "Como retificar a folha de pagamento no eSocial (S-1200): passo a passo",
      resumo: "Errou um valor na folha já enviada ao eSocial? Veja quando retificar ou excluir, como reabrir o mês fechado (S-1298), retificar o S-1200, cuidar do S-1210 e fechar de novo (S-1299).",
      categoria: "RH",
      data: "Dezembro de 2026",
      tempoLeitura: "7 min de leitura",
      imagem: "/guia-retificar-folha-esocial.webp",
      conteudo: `## Retificar ou excluir?

No eSocial, um evento já aceito não é apagado: ele é corrigido. Existem dois caminhos:

- Retificar: enviar o mesmo evento de novo, marcado como retificação e ligado ao número do recibo do envio original. Use quando o evento está certo na essência, mas tem algum valor ou dado errado (salário, horas extras, faltas, rubrica).
- Excluir (evento S-3000): use quando o evento não deveria ter sido enviado, por exemplo uma folha mandada para o trabalhador errado ou no mês errado.

Na maioria dos casos de folha, o caminho é retificar o S-1200 (remuneração do trabalhador).

## Os eventos envolvidos

- S-1200: remuneração do trabalhador no mês.
- S-1210: pagamentos de rendimentos do trabalho (a data e o valor efetivamente pagos).
- S-1298: reabertura dos eventos periódicos do mês.
- S-1299: fechamento dos eventos periódicos do mês.

## Passo 1: veja se o mês já foi fechado

Se o mês ainda está aberto (o S-1299 não foi enviado), você pode retificar o S-1200 direto.

Se o mês já foi fechado, envie primeiro o S-1298 (reabertura) para aquele período. Sem isso, o eSocial recusa a retificação dos eventos periódicos.

## Passo 2: confira o pagamento (S-1210)

Se o pagamento daquela folha já foi informado no S-1210, pode ser preciso ajustar o S-1210 antes, principalmente quando a correção muda o valor líquido. O S-1210 informa o que foi pago e está ligado ao demonstrativo do S-1200, então os dois precisam ficar coerentes.

## Passo 3: corrija a informação na origem

Antes de reenviar, corrija o dado que estava errado no cadastro ou na folha (salário, faltas, horas extras, benefícios). Retificar o evento sem corrigir a origem faz o erro voltar no mês seguinte.

## Passo 4: envie o S-1200 retificador

O S-1200 de retificação leva o indicador de retificação e o número do recibo do evento original. Ele substitui as informações daquele trabalhador naquele mês, então precisa vir completo, com todas as rubricas, e não só com a que mudou.

## Passo 5: feche o mês de novo (S-1299)

Depois das correções, envie o S-1299 para fechar novamente o período. O fechamento recalcula as contribuições e gera de novo as informações que alimentam a DCTFWeb. Se a guia daquele mês já tinha sido emitida, confira com o seu contador se é preciso retransmitir a DCTFWeb e emitir uma guia complementar.

## Erros comuns

- Mandar o S-1200 retificador só com a rubrica corrigida: ele substitui o anterior inteiro.
- Esquecer de reabrir o mês (S-1298) antes de retificar.
- Retificar o S-1200 e não ajustar o S-1210, deixando o pagamento incoerente com a folha.
- Excluir (S-3000) quando o certo era retificar, e perder o vínculo com o recibo original.
- Esquecer de fechar o mês de novo (S-1299).

## Como fazer no ERP KomTec Pro

No ERP KomTec Pro o caminho fica todo no módulo RH › eSocial. No cartão Fechamento do mês você reabre o período (o sistema envia o S-1298). Se o pagamento já foi informado, o sistema avisa e mostra como corrigir o S-1210 no cartão Pagamentos. Depois de corrigir o funcionário no RH, no cartão Folha do mês você confere os valores e clica em Corrigir S-1200: o sistema monta a retificação completa, ligada ao recibo do envio original. Por fim, fecha o mês de novo com o S-1299.`,
      perguntas: [
        { pergunta: "É ratificar ou retificar a folha no eSocial?", resposta: "O termo certo é retificar, que quer dizer corrigir. No eSocial, retificar é enviar o evento de novo, marcado como retificação e ligado ao recibo do envio original." },
        { pergunta: "Posso retificar o S-1200 com o mês fechado?", resposta: "Não diretamente. Primeiro é preciso reabrir o período com o S-1298. Depois das correções, o mês é fechado de novo com o S-1299." },
        { pergunta: "Qual a diferença entre retificar e excluir um evento?", resposta: "Retificar corrige um evento que estava certo na essência, mas com algum dado errado. Excluir (S-3000) é para o evento que não deveria ter sido enviado." },
        { pergunta: "O S-1200 retificador pode levar só a rubrica corrigida?", resposta: "Não. Ele substitui todas as informações daquele trabalhador naquele mês, então precisa ir completo." },
        { pergunta: "Depois de retificar a folha preciso mexer na DCTFWeb?", resposta: "Ao fechar o mês de novo (S-1299), as informações da DCTFWeb são geradas outra vez. Se a guia já tinha sido emitida, confira com o seu contador a retransmissão e a guia complementar." },
      ],
      fontes: [
        { label: "Manual de Orientação do eSocial (gov.br)", url: "https://www.gov.br/esocial/pt-br/documentacao-tecnica/manuais" },
        { label: "Documentação técnica do eSocial (gov.br)", url: "https://www.gov.br/esocial/pt-br/documentacao-tecnica" },
      ],
      aviso: "Este guia tem caráter informativo e não substitui a orientação do seu contador. Os procedimentos seguem o leiaute S-1.3 do eSocial.",
      publicado: true,
    },
    {
      slug: 'juros-multa-atraso-nota-de-debito',
      titulo: 'Cliente pagou o boleto com atraso: os juros e a multa vão precisar de nota?',
      resumo:
        'Com a reforma tributária, juros e multa cobrados por atraso passam a fazer parte da base dos novos impostos e, no Simples, da receita bruta a partir de 2027. Veja o que já está definido, o que ainda falta e como se preparar.',
      categoria: 'Fiscal',
      data: 'Novembro de 2026',
      tempoLeitura: '4 min de leitura',
      imagem: '/komtec_boleto_baixa_automatica.webp',
      conteudo: `## O que está mudando

A empresa vende ou presta o serviço, emite a nota e manda o boleto. O cliente paga com atraso e, junto, paga a multa e os juros. Até hoje, para muitas empresas, esse valor a mais ficava fora da nota e fora do imposto sobre a venda. Com a reforma tributária, isso muda.

## O que a lei diz

A Lei Complementar nº 214/2025, que criou o IBS e a CBS, diz no art. 12 que a base desses impostos é o valor integral cobrado do cliente, inclusive juros, multas, acréscimos e encargos. Esses valores não estão na lista do que pode ficar de fora.

Para as empresas do Simples Nacional, a Resolução CGSN nº 196/2026 incluiu os juros moratórios e as multas cobradas na receita bruta, a partir de 1º de janeiro de 2027. Ou seja, a partir de janeiro eles entram na conta do DAS.

## Como isso vai aparecer na nota

O Comitê Gestor do IBS orienta que o fornecedor emita uma nota de débito do tipo "Multa e juros" no dia em que recebe os acréscimos. Essa nota aponta para a nota original da venda e usa a mesma tributação dela.

Na nota de serviço do padrão nacional, a Nota Técnica 009 já criou a "NFS-e de débito" com o tipo "Multa e juros". A própria nota técnica avisa que as regras desse tipo de nota ainda estão em evolução, e até o fim de novembro de 2026 não havia data para ela entrar em produção.

## O que ainda falta definir

- A data em que a nota de débito de serviço passa a funcionar em produção.
- Se a empresa do Simples terá de emitir a nota de débito ou apenas somar o valor na declaração do mês.

## O que fazer agora

- Separar, em cada boleto recebido, o valor principal dos juros e da multa. Sem essa separação não dá para lançar o valor certo no imposto.
- Combinar com o contador como esses valores serão tratados a partir de janeiro de 2027.
- Deixar claro no boleto e no contrato quanto é cobrado de multa e de juros por atraso.

## Como o KomTec Pro atende

Na baixa de cada parcela, o sistema já guarda o valor principal, os juros e a multa em campos separados. Com os boletos ligados ao banco, a baixa usa a data e o valor que o banco recebeu, então os juros e a multa ficam registrados exatamente como o cliente pagou. Estamos acompanhando as regras da nota de débito para levá-la ao sistema quando ela tiver data oficial.`,
      fontes: [
        { label: 'Lei Complementar nº 214/2025, art. 12 (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm' },
        { label: 'Cartilha de Apuração do IBS, vol. 1, itens 2.4 e 3.1 (Comitê Gestor do IBS)', url: 'https://www.cgibs.gov.br/upload/arquivos/202511/13142212-item-2-3-cartilha-do-ibs-vol-1-formatada-20251110-1506.pdf' },
        { label: 'Nota Técnica SE/CGNFS-e nº 009, versão 1.01, item 2.2 (Portal da NFS-e)', url: 'https://www.gov.br/nfse/pt-br/biblioteca/documentacao-tecnica/rtc/nota-tecnica-009-se-cgnfs-e-v-1-01.pdf' },
        { label: 'Resolução CGSN nº 196/2026 (texto publicado no DOU, reproduzido pelo LegisWeb)', url: 'https://www.legisweb.com.br/legislacao/?id=504837' },
      ],
      aviso:
        'Conteúdo informativo, conferido nos textos oficiais em 27/11/2026. As regras da nota de débito ainda estão em evolução; confirme com seu contador como tratar os juros e a multa da sua empresa a partir de 2027.',
      publicado: true,
    },
    {
      slug: 'goias-pagamento-eletronico-vinculado-nfe',
      titulo: 'Goiás: cartão e Pix vinculados à nota fiscal — quem precisa e a partir de quando',
      resumo:
        'A SEFAZ-GO passou a exigir que pagamentos com cartão e Pix fiquem ligados à NF-e e à NFC-e. Veja o calendário por faturamento, o que entra, o que fica de fora (inclusive boleto) e o que fazer quando o cliente paga depois.',
      categoria: 'Fiscal',
      data: 'Novembro de 2026',
      tempoLeitura: '5 min de leitura',
      imagem: '/komtec_nfe.webp',
      conteudo: `## O que mudou

A Instrução Normativa nº 1.608/2025-GSE, da Secretaria da Economia de Goiás, determina que o pagamento eletrônico de uma venda fique vinculado à nota fiscal dessa venda. Na prática, a maquininha, o TEF ou o Pix precisam conversar diretamente com o sistema que emite a nota, sem ninguém digitar nada à mão no meio do caminho.

A regra vale para vendas de mercadorias com NF-e (modelo 55) ou NFC-e (modelo 65), para contribuintes de ICMS estabelecidos em Goiás.

## Quais formas de pagamento entram

- Cartão de crédito, débito, cartão de loja (private label) e cartão pré-pago.
- Pix.
- Demais instrumentos de pagamento eletrônico reconhecidos pelo Sistema de Pagamentos Brasileiro.

A palavra boleto não aparece no texto da Instrução Normativa. Venda paga por boleto, dinheiro ou cheque continua sendo emitida como sempre: basta informar a forma de pagamento correta na nota.

## A partir de quando

O prazo depende da receita bruta de 2024, somando todos os estabelecimentos da empresa em Goiás:

- Acima de R$ 4,8 milhões, supermercados, postos de combustível e farmácias: desde 01/11/2025.
- Acima de R$ 4,8 milhões, demais atividades: desde 01/06/2026.
- De R$ 360 mil a R$ 4,8 milhões: desde 01/11/2026.
- Até R$ 360 mil: a partir de 01/02/2027.

O calendário já foi alterado três vezes em 2026 (IN 1.619, IN 1.623 e IN 1.644). As datas acima são as da redação em vigor em novembro de 2026. Muitos textos na internet ainda trazem as datas antigas — na dúvida, vale o texto oficial da SEFAZ-GO.

## Quem fica de fora

- O MEI.
- Operações em que não se emite documento fiscal.
- Vendas com a Nota Fiscal Fácil (NFF).
- Vendas com entrega e pagamento em domicílio (delivery).
- Vendas não presenciais feitas por site ou plataforma de venda (loja virtual, marketplace).

Atenção: venda fechada por WhatsApp ou telefone não está nessa lista de exceções. E mesmo nos casos dispensados, a nota continua tendo que trazer a forma de pagamento preenchida corretamente.

## E quando o cliente paga depois da nota?

É o caso comum da venda a prazo: a nota sai hoje e o Pix ou o cartão entram dias depois. Para isso existe o Evento de Conciliação Financeira (ECONF), definido na Nota Técnica 2024.002 do Portal Nacional da NF-e. Ele é enviado depois, ligado à nota já autorizada, com os dados do pagamento recebido.

Até 31/12/2026 a SEFAZ-GO permite que esse evento seja enviado de forma não integrada, ou seja, informado no sistema mesmo sem a maquininha estar conectada a ele (art. 6º-A, incluído pela IN 1.640/2026).

## O que não pode mais

A Instrução Normativa proíbe manter no atendimento ao público equipamento que registre pagamento de venda de mercadoria sem vínculo com a nota fiscal. Em outras palavras: a maquininha avulsa, que não conversa com o sistema emissor, deixa de atender a regra quando chegar o prazo da sua empresa.

## Resumo rápido por forma de pagamento

- Boleto, dinheiro ou cheque: nada muda; informar a forma de pagamento correta na nota.
- Cartão ou Pix pago antes de emitir a nota: os dados do pagamento vão dentro da própria nota.
- Cartão ou Pix pago depois de emitir a nota: enviar o Evento de Conciliação Financeira ligado à nota.

## Como o KomTec atende

Na emissão da NF-e, o bloco Dados do pagamento recebe as informações do comprovante (instituição, bandeira, código de autorização, data do pagamento), e o sistema confere data e CNPJ antes de transmitir. Para pagamentos recebidos depois, a tela da nota autorizada tem a Conciliação financeira, que envia o ECONF à SEFAZ sem sair do sistema.`,
      fontes: [
        { label: 'Instrução Normativa nº 1.608/2025-GSE, texto consolidado (Secretaria da Economia de Goiás)', url: 'https://appasp.economia.go.gov.br/legislacao/arquivos/Secretario/IN/IN_1608_2025.htm' },
        { label: 'Índice de Instruções Normativas do Secretário da Economia (SEFAZ-GO)', url: 'https://appasp.economia.go.gov.br/legislacao/arquivos/Indices/Indice_Instrucao_Normativa_GSF.htm' },
        { label: 'Notas Técnicas da NF-e, incluindo a NT 2024.002 — Conciliação Financeira (Portal Nacional da NF-e)', url: 'https://www.nfe.fazenda.gov.br/portal/listaConteudo.aspx?tipoConteudo=04BIflQt1aY%3D' },
      ],
      aviso:
        'Conteúdo informativo, conferido no texto oficial da SEFAZ-GO em 11/11/2026. O calendário já mudou várias vezes; confirme com seu contador a faixa de faturamento da sua empresa e o enquadramento das suas vendas.',
      publicado: true,
    },
    {
      slug: 'reforma-tributaria-ibs-cbs',
      titulo: 'Reforma Tributária: o que é IBS/CBS e o que muda para a sua empresa',
      resumo:
        'Entenda de forma simples o que são o IBS e a CBS, o que já aparece nas notas fiscais hoje, e o que é o Simples Híbrido — a opção que chega em 2027 para micro e pequenas empresas.',
      categoria: 'Fiscal',
      data: 'Agosto de 2026',
      tempoLeitura: '6 min de leitura',
      imagem: '/reforma-tributaria-capa.webp',
      conteudo: `## O que é a Reforma Tributária, em resumo

A Reforma Tributária (Emenda Constitucional nº 132/2023, regulamentada pela Lei Complementar nº 214/2025) está substituindo, aos poucos, cinco tributos que incidem sobre o consumo — PIS, COFINS, IPI, ICMS e ISS — por apenas dois novos: o IBS (Imposto sobre Bens e Serviços, de estados e municípios) e a CBS (Contribuição sobre Bens e Serviços, federal). Existe também o Imposto Seletivo, que incide só sobre alguns produtos específicos (como cigarros e bebidas).

Essa troca não acontece de uma vez. Há um período de transição que vai de 2026 até 2033, com os tributos antigos e os novos convivendo em proporções que mudam ano a ano, até os antigos serem extintos por completo. 2026 é o "ano de teste": CBS começa em 0,9% e IBS em 0,1%, principalmente para calibrar os sistemas antes das alíquotas cheias.

## O que já aparece nas notas fiscais hoje

Desde 2026, fornecedores que já estão na fase de testes da reforma começaram a emitir notas fiscais (NF-e) com os campos de IBS, CBS e Imposto Seletivo preenchidos, além dos tributos tradicionais.

No KomTec, quando você importa uma nota de compra cujo fornecedor já emite nesse formato, o sistema captura automaticamente esses valores e mostra tanto no total da compra quanto em cada item — sem trabalho manual. Notas de fornecedores que ainda não estão na reforma continuam funcionando normalmente, só sem esses campos preenchidos (o que é esperado).

## O Simples Híbrido, a partir de 2027

A partir de 2027, micro e pequenas empresas do Simples Nacional passam a ter a opção de aderir ao chamado Simples Híbrido — um regime que pode mudar bastante o planejamento fiscal do negócio.

Na prática, quem optar pelo Simples Híbrido continua recolhendo os demais tributos pela guia única (o DAS), mas passa a apurar o IBS e a CBS separadamente, pelo regime regular — fora da guia única. A vantagem é poder aproveitar e transferir crédito integral desses tributos aos clientes, algo que o Simples tradicional não permite (nele, o crédito repassado é bem menor).

A janela para decidir foi definida pela Receita Federal (Resolução CGSN nº 186/2026): a opção é feita em setembro de cada ano (a primeira janela foi 1 a 30/09/2026), vale a partir de 1º de janeiro do ano seguinte, e pode ser cancelada até o último dia útil de novembro do mesmo ano — depois disso, fica valendo o ano todo.

## Vale a pena migrar? Depende do seu tipo de cliente

A escolha pelo Simples Híbrido não é só uma conta de matemática tributária — ela depende muito do perfil de quem compra de você:

- Vende para outras empresas (B2B): tende a ser mais beneficiada. Como gera crédito integral de IBS/CBS, seus produtos ficam mais atraentes para compradores que também querem aproveitar esse crédito para reduzir os próprios tributos.
- Vende direto para o consumidor final (B2C): a transferência de crédito perde relevância, porque o consumidor final não aproveita crédito nenhum. Nesses casos, o Simples tradicional costuma continuar sendo mais simples e vantajoso.

## O que isso exige da sua gestão

Optar pelo Simples Híbrido tende a aumentar o custo operacional e exigir mais organização: escrituração fiscal mais detalhada, controle mais rígido das notas de entrada e saída, e sistemas de gestão atualizados para lidar com essas informações. Também vale considerar uma assessoria contábil que já domine o assunto, para reduzir o risco de erros e aproveitar os créditos corretamente.

É exatamente para isso que o KomTec já está capturando os dados de IBS/CBS desde a importação da nota de compra: quanto mais organizado esse histórico estiver dentro do sistema, mais fácil fica para o seu contador fazer a apuração — seja você optando pelo Simples tradicional, pelo Híbrido, ou pelo regime regular.

## Em resumo

A Reforma Tributária é grande e vai se estender por vários anos. O KomTec já está acompanhando essa transição: hoje, capturando os valores de IBS/CBS que já vêm nas notas fiscais de compra. À medida que a reforma avança, o sistema continuará evoluindo para apoiar a apuração e o compliance fiscal do seu negócio.`,
      fontes: [
        { label: 'Emenda Constitucional nº 132/2023 (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm' },
        { label: 'Lei Complementar nº 214/2025 (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm' },
        { label: 'CGSN define prazos de opção pelo Simples Nacional e pelo regime híbrido de IBS/CBS (Receita Federal)', url: 'https://www8.receita.fazenda.gov.br/simplesnacional/noticias/NoticiaCompleta.aspx?id=c739e03c-8482-473f-8e82-f38ec3b13637' },
        { label: 'Reforma Tributária — Regulamentação (Ministério da Fazenda)', url: 'https://www.gov.br/fazenda/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria' },
      ],
      aviso:
        'Este conteúdo tem caráter informativo e não substitui a orientação do seu contador. A decisão sobre regime tributário (Simples tradicional, Simples Híbrido ou regime regular) deve ser tomada com apoio de um profissional de contabilidade, considerando a realidade específica do seu negócio.',
      publicado: true,
    },
    {
      slug: 'cronograma-reforma-tributaria-2026-2033',
      titulo: 'Reforma Tributária: o cronograma completo, ano a ano, até 2033',
      resumo:
        'A reforma não muda tudo de uma vez. Veja o que acontece em cada ano da transição — de 2026 (fase de teste) até 2033 (sistema definitivo) — sem precisar decorar tudo de uma vez.',
      categoria: 'Fiscal',
      data: 'Agosto de 2026',
      tempoLeitura: '5 min de leitura',
      imagem: '/cronograma-transicao-reforma-tributaria.webp',
      conteudo: `## Por que a transição é tão longa

Trocar cinco tributos (PIS, COFINS, IPI, ICMS, ISS) por um sistema novo de uma hora para outra quebraria a economia — preços, contratos e sistemas de todo mundo precisam de tempo para se ajustar. Por isso a Emenda Constitucional nº 132/2023 espalhou a mudança ao longo de 8 anos, com os tributos antigos e os novos convivendo em proporções que mudam ano a ano.

## 2026 — ano de teste

CBS começa em 0,9% e IBS em 0,1% (total de 1%) — uma alíquota simbólica, criada só para testar se os sistemas de emissão de nota e de arrecadação estão funcionando. Na prática, esse valor pode ser compensado com o PIS/COFINS que a empresa já deve, então não é para pesar no bolso ainda.

## 2027-2028 — CBS entra em vigor de verdade

A CBS passa a valer com a alíquota real (estimativa de referência em torno de 8,4%) e substitui PIS e COFINS por completo. O IPI é zerado para a maioria dos produtos (exceção: itens da Zona Franca de Manaus, que mantêm incentivo até 2033). É também em 2027 que o Imposto Seletivo entra em vigor.

## 2029-2032 — o IBS sobe, o ICMS e o ISS descem

Começa a transição gradual dos tributos estaduais/municipais: ICMS e ISS caem para 90% do valor atual em 2029, 80% em 2030, 70% em 2031 e 60% em 2032 — enquanto o IBS assume a fatia que vai sobrando a cada ano.

## 2033 — sistema pleno

PIS, COFINS, IPI, ICMS e ISS são extintos de vez. A partir daqui, só existem três tributos sobre consumo no Brasil: IBS, CBS e Imposto Seletivo.

## O que isso significa para o seu dia a dia

Não é preciso memorizar todos os percentuais — o importante é não confundir "ano de teste" (2026) com "já vale para valer", e ficar atento às duas datas que mais mexem com o bolso: 2027 (CBS/Imposto Seletivo em vigor cheio) e 2033 (fim definitivo do sistema antigo). O KomTec acompanha essa transição junto com você, capturando os dados fiscais conforme cada fase entra em vigor.`,
      fontes: [
        { label: 'Emenda Constitucional nº 132/2023 (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm' },
        { label: 'Lei Complementar nº 214/2025 (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm' },
        { label: 'Reforma Tributária — Regulamentação (Ministério da Fazenda)', url: 'https://www.gov.br/fazenda/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria' },
      ],
      aviso:
        'Os percentuais e datas apresentados são de referência, conforme a legislação vigente até a publicação deste artigo. Prazos e alíquotas podem ser ajustados por leis complementares futuras — confirme sempre a versão mais atual com seu contador.',
      publicado: true,
    },
    {
      slug: 'split-payment-ibs-cbs',
      titulo: 'Split Payment: o novo jeito de recolher IBS e CBS no pagamento',
      resumo:
        'A partir da reforma, o imposto pode ser separado automaticamente no momento em que o cliente paga — antes mesmo do dinheiro cair na sua conta. Entenda o que muda no fluxo de caixa.',
      categoria: 'Fiscal',
      data: 'Agosto de 2026',
      tempoLeitura: '5 min de leitura',
      imagem: '/split_payment_reforma_tributaria.webp',
      conteudo: `## O que é o Split Payment

Hoje, quando você vende algo, recebe o valor total na conta e recolhe o imposto depois — até a data de vencimento, o dinheiro do tributo fica "de passagem" no seu caixa. Com o Split Payment, o próprio meio de pagamento (Pix, cartão, boleto) separa automaticamente a parcela de IBS e CBS no momento em que o pagamento é liquidado, e manda esse valor direto para o governo. A empresa recebe só o valor líquido, já sem o imposto.

## Como funciona por trás dos panos

Em junho de 2026, a Receita Federal e o Comitê Gestor do IBS publicaram o Manual de Integração e a documentação técnica (Swagger) da Plataforma Pública do Split Payment. Ela funciona como um "hub" de comunicação entre bancos/instituições de pagamento e os órgãos arrecadadores — é essa infraestrutura que vai fazer a separação automática do imposto em cada transação eletrônica.

## O que muda no seu fluxo de caixa

- Você deixa de contar com o dinheiro do imposto entre a venda e o vencimento — o chamado "float" tributário desaparece aos poucos, na medida em que o mecanismo entra em vigor.
- Por outro lado, ganha previsibilidade: nunca mais falta caixa para pagar um imposto que já foi gasto em outra coisa, porque ele já sai separado na hora.
- A conciliação bancária pode confundir no começo — o extrato vai mostrar um valor líquido menor do que o total da nota fiscal emitida, e isso precisa estar refletido no financeiro da empresa.

## Quem sente primeiro

A implementação acompanha o cronograma geral da reforma (veja nosso artigo sobre o cronograma completo) — o mecanismo vai entrando em operação aos poucos, junto com a virada de 2027, quando a CBS passa a valer com a alíquota cheia.

## Em resumo

O Split Payment não é uma cobrança nova — é uma forma diferente de recolher o imposto que você já paga, só que automatizada no momento do pagamento. O ponto de atenção real é o planejamento de capital de giro: quem hoje usa esse "fôlego" do imposto precisa se preparar para não contar mais com ele.`,
      fontes: [
        { label: 'Receita Federal e Comitê Gestor do IBS publicam documentação técnica da Plataforma Pública do Split Payment (Ministério da Fazenda)', url: 'https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/junho/receita-federal-e-comite-gestor-do-ibs-publicam-documentacao-tecnica-da-plataforma-publica-do-split-payment' },
        { label: 'Receita Federal e CGIBS publicam documentação técnica da Plataforma Pública do Split Payment (Receita Federal)', url: 'https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/junho/receita-federal-e-cgibs-publicaram-hoje-a-documentacao-tecnica-da-plataforma-publica-do-split-payment' },
        { label: 'Lei Complementar nº 214/2025 (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm' },
      ],
      aviso:
        'O Split Payment ainda está em fase de implementação técnica. Detalhes de prazo e funcionamento podem mudar conforme novos atos normativos forem publicados — acompanhe as atualizações com seu contador ou instituição financeira.',
      publicado: true,
    },
    {
      slug: 'o-que-nao-muda-reforma-tributaria',
      titulo: 'Reforma Tributária: o que NÃO muda (evite confusão)',
      resumo:
        'Com tanta notícia sobre IBS, CBS e Simples Híbrido, é fácil achar que "tudo" mudou. Veja quais impostos e obrigações continuam exatamente como sempre foram.',
      categoria: 'Fiscal',
      data: 'Agosto de 2026',
      tempoLeitura: '4 min de leitura',
      imagem: '/o_que_nao_muda.webp',
      conteudo: `## A reforma tem um escopo bem definido

A Emenda Constitucional nº 132/2023 mexe especificamente nos tributos sobre o consumo de bens e serviços — é aí que entram PIS, COFINS, IPI, ICMS e ISS, substituídos por IBS, CBS e Imposto Seletivo. Tributos que não incidem sobre consumo continuam funcionando exatamente como antes.

## O que continua igual

- Imposto de Renda (Pessoa Física e Jurídica) — inclusive o Lucro Presumido e o Lucro Real continuam existindo como opções de regime, sem relação direta com a reforma do consumo.
- INSS e demais contribuições sobre a folha de pagamento.
- IPVA (imposto sobre veículos).
- IPTU (imposto sobre imóveis urbanos).
- ITBI (transmissão de imóveis) e ITCMD (herança e doação).
- Simples Nacional continua existindo como regime — a novidade é só a opção de tratar IBS/CBS separadamente a partir de 2027 (o "Simples Híbrido"), não a extinção do regime.

## Por que essa confusão acontece

A reforma é tão comentada que vira sinônimo de "mudança tributária geral" na conversa do dia a dia — mas o texto da EC 132/2023 e da LC 214/2025 é específico sobre tributos de consumo. Discussões sobre outras reformas (como a do Imposto de Renda) tramitam em projetos completamente separados, com cronogramas próprios.

## Por que isso importa para o seu planejamento

Separar o que muda do que não muda ajuda a não se planejar para o problema errado. Se sua preocupação é IPVA da frota, IPTU do imóvel da empresa ou o Imposto de Renda anual, essas obrigações seguem no calendário e nas regras de sempre — o que exige atenção nova é especificamente a nota fiscal, o cálculo de IBS/CBS e (se aplicável) a decisão sobre o Simples Híbrido.`,
      fontes: [
        { label: 'Emenda Constitucional nº 132/2023 (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm' },
        { label: 'Lei Complementar nº 214/2025 (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm' },
      ],
      publicado: true,
    },
    {
      slug: 'credito-icms-acumulado-transicao',
      titulo: 'Crédito de ICMS acumulado: o que fazer com o saldo na virada para o IBS',
      resumo:
        'Quem compra e vende mercadorias costuma acumular saldo credor de ICMS. Entenda como esse crédito é aproveitado na transição para o novo sistema — e por que vale a pena começar a se organizar cedo.',
      categoria: 'Fiscal',
      data: 'Agosto de 2026',
      tempoLeitura: '5 min de leitura',
      imagem: '/credito_icms_acumulado.webp',
      conteudo: `## Por que isso importa para quem revende produtos

Empresas que compram e vendem mercadorias (comércio, distribuidoras, revendas de peças) frequentemente acumulam saldo credor de ICMS — situações em que o crédito das compras é maior que o débito das vendas em determinado período. Com a extinção do ICMS prevista para 2033, esse saldo precisa de uma regra de transição clara.

## Como funciona o aproveitamento

A Lei Complementar nº 214/2025 prevê que, ao final da transição (31 de dezembro de 2032), todo o saldo de ICMS ainda existente passa por um processo de homologação pelos entes federativos (estados). A partir de 1º de janeiro de 2033, as empresas podem protocolar o pedido de homologação desse saldo.

## O prazo é longo — e sem correção até 2033

O crédito acumulado homologado pode ser aproveitado em até 240 parcelas mensais (o equivalente a 20 anos), compensado com o IBS devido, ou ainda ressarcido. A partir de fevereiro de 2033, os valores passam a ser corrigidos pelo IPCA — mas até lá (ou seja, até 2032), não há correção monetária sobre o saldo parado.

## O que isso significa na prática

- Quanto maior o saldo credor acumulado hoje, maior o "capital parado" que só será recuperado ao longo de duas décadas — vale considerar isso no planejamento financeiro de médio prazo.
- A lei também restringe a transferência de créditos de IBS/CBS para terceiros sem personalidade jurídica própria — ou seja, não é possível simplesmente "vender" o crédito informalmente.
- Manter a escrituração de ICMS organizada agora facilita (e muito) o processo de homologação lá na frente — histórico bagunçado é a principal causa de saldo credor contestado ou glosado pelo fisco.

## O que fazer agora

Se sua empresa tem saldo credor relevante de ICMS, o momento de conversar com o contador é agora, não em 2032. Entender a origem desse saldo (crédito simples de operações normais vs. crédito acumulado por anomalias do sistema, como substituição tributária) já ajuda a antecipar como ele vai ser tratado na homologação.`,
      fontes: [
        { label: 'Lei Complementar nº 214/2025 (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm' },
        { label: 'Emenda Constitucional nº 132/2023 (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm' },
      ],
      aviso:
        'As regras de homologação e aproveitamento de créditos acumulados de ICMS ainda podem receber regulamentação complementar até 2033. Este conteúdo é informativo — consulte seu contador para avaliar a situação específica do saldo credor da sua empresa.',
      publicado: true,
    },
    {
      slug: 'nfe-mudancas-tecnicas-ibs-cbs',
      titulo: 'Nota Fiscal Eletrônica: o que muda no XML com a Reforma Tributária',
      resumo:
        'A NF-e ganhou campos novos e obrigatórios para IBS, CBS e Imposto Seletivo. Entenda o que mudou tecnicamente e o que isso significa para quem emite (e recebe) notas fiscais.',
      categoria: 'Fiscal',
      data: 'Agosto de 2026',
      tempoLeitura: '4 min de leitura',
      imagem: '/nfe-mudancas-tecnicas-xml.webp',
      conteudo: `## A Nota Técnica que mudou o layout da NF-e

A Nota Técnica 2025.002, publicada no Portal Nacional da NF-e, define as adequações necessárias nos layouts da NF-e (modelo 55) e da NFC-e (modelo 65) para incluir os novos tributos da Reforma Tributária. Na prática, isso significa novos grupos de campos dentro do XML da nota, além dos campos tradicionais de ICMS, IPI e PIS/COFINS.

## Os dois campos mais importantes

- **CST-IBS/CBS** (Código de Situação Tributária): identifica a situação tributária da operação em relação ao novo sistema — equivalente ao que o CST/CSOSN já faz hoje para ICMS.
- **cClassTrib** (Código de Classificação Tributária): detalha o enquadramento da operação dentro das regras de IBS/CBS — imunidades, reduções de alíquota, regimes específicos, entre outros.

## Prazos de adaptação

A adaptação dos sistemas emissores passou a ser obrigatória a partir de 3 de agosto de 2026 para empresas do Lucro Presumido e Lucro Real, e até 4 de janeiro de 2027 para empresas do Simples Nacional e MEI — depois desses prazos, notas emitidas sem os campos corretos correm risco de rejeição pela SEFAZ.

## E o DANFE (o PDF da nota)?

Até a publicação deste artigo, a Receita Federal ainda não definiu um layout oficial para exibir os valores de IBS, CBS e Imposto Seletivo no DANFE (o documento impresso/PDF da nota) — os documentos auxiliares seguem em estudo. Por enquanto, essas informações ficam visíveis apenas no XML da nota, não no PDF.

## O que o KomTec já faz com isso

Quando você importa o XML de uma compra cujo fornecedor já emite com esses campos preenchidos, o sistema captura os valores de IBS, CBS e Imposto Seletivo automaticamente — sem precisar digitar nada manualmente. Assim que a Receita definir o layout oficial do DANFE com esses campos, o sistema será atualizado para exibi-los também no PDF.`,
      fontes: [
        { label: 'Nota Técnica 2025.002 (Portal Nacional da NF-e)', url: 'https://www.nfe.fazenda.gov.br/portal/listaConteudo.aspx?tipoConteudo=04BIflQt1aY%3D' },
        { label: 'Reforma Tributária do Consumo — Adequações NF-e/NFC-e (Portal Nacional da NF-e)', url: 'https://www.nfe.fazenda.gov.br/portal/exibirArquivo.aspx?conteudo=AklZnck3o6I%3D' },
        { label: 'Lei Complementar nº 214/2025 (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm' },
      ],
      publicado: true,
    },
    {
      slug: 'imposto-seletivo-o-que-e',
      titulo: 'Imposto Seletivo: o "imposto do pecado" da Reforma Tributária',
      resumo:
        'Além do IBS e da CBS, a reforma criou um terceiro tributo — que incide só sobre produtos considerados prejudiciais à saúde ou ao meio ambiente. Veja o que é e quem é afetado.',
      categoria: 'Fiscal',
      data: 'Agosto de 2026',
      tempoLeitura: '3 min de leitura',
      imagem: '/imposto_seletivo.webp',
      conteudo: `## O que é o Imposto Seletivo

O Imposto Seletivo (IS) é o terceiro tributo criado pela Reforma Tributária, ao lado do IBS e da CBS. Diferente dos outros dois — que incidem de forma ampla sobre o consumo — o IS incide só sobre bens e serviços considerados prejudiciais à saúde ou ao meio ambiente, o que rendeu o apelido popular de "imposto do pecado".

## Quando começa

O Imposto Seletivo entra em vigor em 1º de janeiro de 2027, junto com a virada em que a CBS passa a valer com a alíquota cheia.

## O que ele substitui

Na prática, o Imposto Seletivo assume boa parte do papel hoje ocupado pelo IPI, que vai sendo zerado para a maioria dos produtos a partir de 2027 (com exceção dos itens fabricados na Zona Franca de Manaus, que mantêm o incentivo até 2033).

## Quais produtos entram na lista

Os exemplos mais citados são cigarros e bebidas alcoólicas — mas a regulamentação também prevê a possibilidade de alcançar bens que causem dano ao meio ambiente. As alíquotas específicas ainda estão em regulamentação: as estimativas de referência apontam uma alíquota padrão entre 25% e 26,5% quando o sistema estiver totalmente implementado (2033), mas a legislação complementar segue em debate.

## Isso afeta a sua empresa?

Para a maioria dos negócios de comércio, distribuição de peças e prestação de serviços, o Imposto Seletivo não se aplica diretamente — ele é seletivo por natureza, atingindo uma lista específica de produtos. Vale ficar de olho apenas se sua empresa comercializa algum dos itens que entrarem na lista final regulamentada.`,
      fontes: [
        { label: 'Emenda Constitucional nº 132/2023 (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm' },
        { label: 'Lei Complementar nº 214/2025 (Planalto)', url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm' },
      ],
      aviso:
        'As alíquotas e a lista definitiva de produtos sujeitos ao Imposto Seletivo ainda dependem de regulamentação complementar e podem mudar. Consulte seu contador se sua empresa comercializa itens que possam ser enquadrados.',
      publicado: true,
    },
  ],
};

// ── CTA Banner ────────────────────────────────────────────────────────────────
export interface CtaBannerContent {
  etiqueta: string;
  titulo: string;
  descricao: string;
  btn1Label: string;
  btn2Label: string;
}

export const DEFAULT_CTABANNER: CtaBannerContent = {
  etiqueta: 'Sem fidelidade · Cancele quando quiser',
  titulo: 'Pronto para simplificar a gestão\nda sua empresa?',
  descricao: 'Montamos o plano ideal para o seu negócio — fale com nossa equipe ou peça uma demonstração gratuita e sem compromisso.',
  btn1Label: 'Falar com um especialista',
  btn2Label: 'Solicitar demo gratuita',
};
