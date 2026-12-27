// Gerado a partir de komtec-frontend/src/data/ajuda.json (última sincronização: 2026-12-27).
// Ao atualizar a Central de Ajuda do sistema, sincronizar aqui também (ver CLAUDE.md).

export interface AjudaArtigo {
  id: string;
  categoria: string;
  titulo: string;
  tags: string[];
  passos: string[];
}

export interface AjudaCategoria {
  id: string;
  label: string;
  icone: string;
  descricao: string;
}

export interface AjudaContent {
  categorias: AjudaCategoria[];
  artigos: AjudaArtigo[];
}

export const AJUDA_CONTENT: AjudaContent = {
  "categorias": [
    {
      "id": "configuracoes",
      "label": "Configurações",
      "icone": "⚙️",
      "descricao": "Usuários, permissões, dados da empresa e segurança da conta."
    },
    {
      "id": "produtos",
      "label": "Produtos e Estoque",
      "icone": "📦",
      "descricao": "Cadastro de produtos, categorias, preços e controle de estoque."
    },
    {
      "id": "clientes",
      "label": "Clientes",
      "icone": "👥",
      "descricao": "Cadastro, histórico e crédito dos seus clientes."
    },
    {
      "id": "fornecedores",
      "label": "Fornecedores",
      "icone": "🏭",
      "descricao": "Cadastro de fornecedores e transportadoras."
    },
    {
      "id": "vendas",
      "label": "Orçamentos e Vendas",
      "icone": "💼",
      "descricao": "Orçamentos, vendas e tudo que envolve fechar negócio com o cliente."
    },
    {
      "id": "compras",
      "label": "Compras",
      "icone": "🛒",
      "descricao": "Registro de compras e importação de notas de fornecedor."
    },
    {
      "id": "financeiro",
      "label": "Financeiro",
      "icone": "💰",
      "descricao": "Contas a pagar, a receber, boletos e cobrança."
    },
    {
      "id": "nfe",
      "label": "Nota Fiscal (NF-e)",
      "icone": "📄",
      "descricao": "Emissão, cancelamento e consulta de notas fiscais eletrônicas."
    },
    {
      "id": "nfse",
      "label": "NFS-e (Nota de Serviço)",
      "icone": "🧾",
      "descricao": "Emissão da nota fiscal de serviço (NFS-e) pela Ordem de Serviço ou avulsa: configuração, envio à prefeitura, recusas, e-mail e cancelamento."
    },
    {
      "id": "importacao",
      "label": "Importação de Dados",
      "icone": "📥",
      "descricao": "Importação de dados de outros sistemas, planilhas e cotações."
    },
    {
      "id": "relatorios",
      "label": "Relatórios",
      "icone": "📊",
      "descricao": "Indicadores, DRE, curva ABC e outros relatórios gerenciais."
    },
    {
      "id": "servicos",
      "label": "Serviços e Manutenção",
      "icone": "🔧",
      "descricao": "Configuração de técnicos, veículos e o módulo de serviços."
    },
    {
      "id": "ordens-servico",
      "label": "Ordens de Serviço",
      "icone": "📋",
      "descricao": "Abertura, faturamento e acompanhamento de Ordens de Serviço."
    },
    {
      "id": "equipamentos",
      "label": "Gestão de Equipamentos",
      "icone": "🚜",
      "descricao": "Controle de máquinas paradas e manutenção."
    },
    {
      "id": "pneus",
      "label": "Controle de Pneus",
      "icone": "🔵",
      "descricao": "Cadastro, instalação e histórico de pneus."
    },
    {
      "id": "marketplace",
      "label": "Marketplaces",
      "icone": "🛍️",
      "descricao": "Integração com Shopee, Mercado Livre e Amazon."
    },
    {
      "id": "almoxarifado",
      "label": "Almoxarifado",
      "icone": "🧰",
      "descricao": "Painel do almoxarifado e solicitação de compra."
    },
    {
      "id": "patrimonio",
      "label": "Patrimônio",
      "icone": "🏷️",
      "descricao": "Cadastro e controle de bens patrimoniais."
    },
    {
      "id": "licitacoes",
      "label": "Licitações",
      "icone": "⚖️",
      "descricao": "Editais do PNCP, documentos e certidões da empresa e avisos por e-mail."
    },
    {
      "id": "rh",
      "label": "Recursos Humanos",
      "icone": "🪪",
      "descricao": "Funcionários, férias, benefícios, movimento do mês, ponto, holerite e rescisão."
    },
    {
      "id": "contabilidade",
      "label": "Contabilidade",
      "icone": "📒",
      "descricao": "Contabilidade"
    }
  ],
  "artigos": [
    {
      "id": "configuracoes-permissoes",
      "categoria": "configuracoes",
      "titulo": "Como definir o que cada tipo de usuário pode fazer no sistema?",
      "tags": [
        "permissão",
        "permissões",
        "perfil",
        "acesso",
        "ver criar editar excluir",
        "restringir tela",
        "quem pode ver",
        "vendedor",
        "financeiro",
        "estoque",
        "desconto máximo",
        "limite de desconto"
      ],
      "passos": [
        "Acesse **Configurações → Permissões** (só visível para Administrador da Empresa e Administrador do Sistema).",
        "Escolha o **perfil** que você quer ajustar (ex: Vendedor, Financeiro, Estoque) na lista de botões no topo.",
        "Clique em **Editar** para liberar os campos, e marque ou desmarque **Ver**, **Criar**, **Editar** e **Excluir** para cada tela do sistema.",
        "No mesmo perfil, ajuste o **Desconto máximo no orçamento (%)**: até quanto abaixo do preço de tabela esse perfil pode vender. Ex: Vendedor 5%, Gerente 10%. Use 0 para não permitir desconto.",
        "Clique em **Salvar permissões** para aplicar, ou em **Cancelar** para desfazer as mudanças feitas nessa edição.",
        "⚠️ Administrador da Empresa e Administrador do Sistema sempre têm acesso total — essas permissões não afetam esses dois perfis.",
        "✅ A mudança vale imediatamente: se você tirar o \"Ver\" de Financeiro para o Vendedor, o menu Financeiro some do sistema dele na próxima vez que ele carregar a página."
      ]
    },
    {
      "id": "configuracoes-empresas-grupo",
      "categoria": "configuracoes",
      "titulo": "Como acessar mais de uma empresa com o mesmo login?",
      "tags": [
        "empresas do grupo",
        "grupo econômico",
        "trocar de empresa",
        "múltiplas empresas",
        "vincular empresa",
        "multi-empresa",
        "acesso compartilhado",
        "contador",
        "escritório contábil",
        "clientes do contador",
        "pesquisar empresa",
        "CNPJ"
      ],
      "passos": [
        "Clique no **seu nome**, no canto superior direito da tela.",
        "Clique no seu nome no canto superior direito e escolha **Empresas do Grupo** (visível para o Administrador da Empresa).",
        "Clique em **Vincular empresa** e informe o **e-mail do administrador** da outra empresa que você quer acessar.",
        "💡 O administrador da outra empresa recebe um e-mail e precisa confirmar o vínculo — sem essa confirmação, nenhum acesso é liberado.",
        "✅ Depois de confirmado, o nome da empresa no topo do sistema vira um seletor: clique nele para trocar entre as empresas vinculadas, sem precisar sair e fazer login de novo.",
        "💡 Tem muitas empresas (por exemplo, um contador com vários clientes)? No seletor, digite parte do **nome** ou do **CNPJ** no campo **Pesquisar** para achar a empresa na hora.",
        "⚠️ Enquanto você estiver na empresa de outra pessoa, uma faixa azul no topo mostra o **nome** e o **CNPJ** dessa empresa. Confira antes de emitir uma nota. Para sair, clique em **Voltar para a minha empresa**.",
        "⚠️ Para desfazer o acesso a qualquer momento, volte em **Empresas do Grupo** e clique em **Revogar** no vínculo desejado."
      ]
    },
    {
      "id": "config-empresa",
      "categoria": "configuracoes",
      "titulo": "Como configurar os dados da minha empresa?",
      "tags": [
        "empresa",
        "cnpj",
        "endereço",
        "configuração",
        "logo"
      ],
      "passos": [
        "Abra **Configurações** › **Minha Empresa**.",
        "Preencha os dados da empresa: razão social, nome fantasia, CNPJ, endereço completo e e-mail.",
        "Configure o **Regime Tributário** (Simples Nacional, MEI, Lucro Presumido ou Lucro Real).",
        "Se for emitir Nota Fiscal, preencha também a seção **Configurações Fiscais**: ambiente (use Homologação para testes), série e número inicial da NF-e.",
        "💡 Preencha a **Política de troca/devolução por defeito** (ex: \"Peças com defeito: até 90 dias para troca\") para que ela apareça automaticamente nas Informações Complementares de toda NF-e emitida.",
        "Clique em **Salvar** para confirmar as alterações.",
        "⚠️ Sem os dados da empresa corretamente preenchidos, não é possível emitir notas fiscais."
      ]
    },
    {
      "id": "config-certificado",
      "categoria": "configuracoes",
      "titulo": "Como instalo o certificado digital para emitir notas?",
      "tags": [
        "certificado",
        "certificado digital",
        "a1",
        "pfx",
        "p12",
        "senha do certificado",
        "instalar certificado",
        "carregar certificado",
        "emitir nota",
        "nf-e",
        "nfs-e",
        "ct-e",
        "mdf-e",
        "sefaz",
        "e-cnpj"
      ],
      "passos": [
        "Abra **Configurações** › **Minha Empresa**.",
        "No quadro **Certificado Digital A1** (ao lado do logotipo), clique em **Carregar**.",
        "Clique na área tracejada e escolha o arquivo do certificado, com final **.pfx** ou **.p12**. É o arquivo que a certificadora entregou ou que foi exportado do computador onde o certificado está instalado.",
        "Digite a **Senha do certificado**, a mesma criada quando o certificado foi emitido.",
        "Em **Descrição (opcional)**, escreva um nome para lembrar, por exemplo **Certificado 2026**.",
        "Clique em **Instalar certificado**.",
        "✅ O quadro passa a mostrar **Válido**, o **CNPJ** do certificado e a **data de validade**. Pronto: as notas já podem ser emitidas.",
        "⚠️ Confira se o CNPJ mostrado é o da empresa. Certificado de outro CNPJ, ou o e-CPF do sócio, a SEFAZ recusa.",
        "💡 O sistema usa só o certificado **A1** (arquivo no computador). O **A3**, que fica em cartão ou token USB, não funciona aqui.",
        "⚠️ Guarde a senha do certificado em local seguro. Ela é pedida de novo a cada renovação."
      ]
    },
    {
      "id": "config-usuario",
      "categoria": "configuracoes",
      "titulo": "Como criar um novo usuário no sistema?",
      "tags": [
        "usuário",
        "acesso",
        "senha",
        "perfil",
        "funcionário"
      ],
      "passos": [
        "Abra **Configurações** › **Usuários**.",
        "Clique em **Novo Usuário**.",
        "Preencha o nome completo, e-mail e escolha um perfil de acesso:",
        "  - **Admin da Empresa**: acesso total a todas as funções. Só o suporte KomTec cria administrador (a empresa pode ter um 2º administrador).",
        "  - **Gerente**: acesso a vendas, compras e relatórios, sem configurações.",
        "  - **Financeiro**: acesso ao módulo financeiro e notas fiscais.",
        "  - **Fiscal**: acesso apenas ao módulo de notas fiscais.",
        "  - **Vendedor**: acesso a orçamentos e vendas.",
        "Defina uma senha provisória para o usuário.",
        "Clique em **Salvar**. O usuário já pode acessar o sistema com as credenciais criadas.",
        "O usuário pode alterar a própria senha pelo menu **Alterar Senha** após o primeiro acesso."
      ]
    },
    {
      "id": "config-senha",
      "categoria": "configuracoes",
      "titulo": "Como alterar minha senha?",
      "tags": [
        "senha",
        "alterar",
        "trocar",
        "segurança"
      ],
      "passos": [
        "Clique no **seu nome**, no canto superior direito da tela, e escolha **Alterar Senha**.",
        "Clique no seu nome no canto superior direito da tela.",
        "Selecione **Alterar Senha**.",
        "Informe sua senha atual e depois a nova senha (duas vezes para confirmar).",
        "Clique em **Salvar**. Sua nova senha entra em vigor imediatamente."
      ]
    },
    {
      "id": "configuracoes-maquininha-cartao",
      "categoria": "configuracoes",
      "titulo": "Como cadastrar a maquininha de cartão?",
      "tags": [
        "maquininha",
        "cartão",
        "cartao",
        "stone",
        "pos",
        "pix",
        "débito",
        "credito",
        "pagamento",
        "cobrar"
      ],
      "passos": [
        "Acesse o menu **Configurações › Minha Empresa** e role até a seção **Maquininhas de Cartão**.",
        "⚠️ Antes de cadastrar: a maquininha Stone precisa estar registrada num **CNPJ**, não em CPF de pessoa física. Se ela foi comprada/registrada no CPF de alguém, é preciso transferir o cadastro pra um CNPJ junto à Stone antes de seguir — sem isso, a Stone não libera as credenciais.",
        "⚠️ As credenciais (Secret Key e Recipient ID) não vêm no suporte comum da maquininha ou do aplicativo — é preciso pedir acesso ao **Connect 2.0** direto pela Stone, pelo formulário **partner.stone.com.br/formulario** (é um cadastro de parceria de tecnologia, não um chamado de suporte). A Stone avalia e entra em contato com os próximos passos.",
        "Acesse **Configurações → Minha Empresa** e role até a seção **Maquininhas de Cartão**.",
        "Clique em **Nova Maquininha**.",
        "Escolha o **Provedor** (hoje só a Stone processa cobrança de verdade — Cielo, Rede, GetNet e PagBank/PagSeguro já aparecem na lista, com campos de credencial pra deixar preenchido, mas ainda não cobram).",
        "Preencha o **Apelido** (ex: \"Caixa 1\") e o **Número de Série** impresso na maquininha.",
        "💡 Não precisa ter a Secret Key (Stone) ou o token de integração (demais operadoras) em mãos ainda pra salvar — dá pra cadastrar só com apelido e número de série, e completar a credencial depois.",
        "Clique em **Salvar Maquininha**.",
        "💡 Dá pra cadastrar mais de uma maquininha — na hora de cobrar, o sistema pergunta qual delas vai receber a cobrança."
      ]
    },
    {
      "id": "contabil-plano-de-contas",
      "categoria": "contabilidade",
      "titulo": "Como montar o plano de contas da empresa?",
      "tags": [
        "plano de contas",
        "contas contábeis",
        "contabilidade",
        "modelo",
        "conta analítica",
        "conta sintética",
        "natureza",
        "ativo",
        "passivo"
      ],
      "passos": [
        "Acesse o menu **Contabilidade › Plano de contas**.",
        "Se a empresa ainda não tem plano, escolha um modelo pronto: **Comércio**, **Prestação de serviços** ou **Comércio e serviços**. As contas são criadas na hora.",
        "Para criar uma conta nova, clique no **+** da conta onde ela vai ficar. O sistema já sugere o próximo **Código**; preencha o **Nome** e salve.",
        "💡 **Sintética** é a conta que agrupa outras (ex.: DISPONÍVEL). **Analítica** é a que recebe lançamento (ex.: CAIXA GERAL).",
        "💡 A **Natureza** já vem certa pelo grupo. Mude só nas contas redutoras, como (-) DEPRECIAÇÃO ACUMULADA, que é credora dentro do ativo.",
        "⚠️ Conta que já tem lançamento não pode ser excluída. Use o botão de **Inativar**: ela some dos lançamentos novos e o histórico continua."
      ]
    },
    {
      "id": "contabil-novo-lancamento",
      "categoria": "contabilidade",
      "titulo": "Como fazer um lançamento contábil?",
      "tags": [
        "lançamento",
        "lancamento contabil",
        "débito",
        "crédito",
        "partidas dobradas",
        "escrituração",
        "histórico",
        "razão"
      ],
      "passos": [
        "Acesse o menu **Contabilidade › Novo lançamento**.",
        "Preencha a **Data** e o **Histórico**. Ao digitar o histórico, aparecem os textos prontos dos históricos padrão.",
        "Em cada linha, procure a **Conta** pelo código ou pelo nome, escolha **Débito** ou **Crédito** e digite o **Valor**.",
        "💡 Para lançar em várias contas, clique em **Linha**. A linha nova já vem com o valor que falta para fechar.",
        "💡 O botão **=** ao lado do valor põe naquela linha a diferença que falta.",
        "✅ Quando o total a débito for igual ao total a crédito, aparece **Fechado** e o botão **Salvar** é liberado.",
        "⚠️ Só contas analíticas e ativas recebem lançamento.",
        "⚠️ Se a empresa tem **saldo inicial**, o lançamento só aceita data a partir da data do saldo inicial."
      ]
    },
    {
      "id": "contabil-consultar-lancamentos",
      "categoria": "contabilidade",
      "titulo": "Como encontrar, corrigir ou excluir um lançamento?",
      "tags": [
        "lançamentos",
        "buscar lançamento",
        "corrigir lançamento",
        "excluir lançamento",
        "filtro",
        "conta",
        "período"
      ],
      "passos": [
        "Acesse o menu **Contabilidade › Lançamentos**. A lista abre com o mês atual.",
        "Use os filtros de **De**, **Até**, **Conta** ou o campo de **Número, histórico ou lote**.",
        "Clique no lançamento para abrir. Corrija o que precisar e clique em **Salvar**, ou use **Excluir** no fim da página.",
        "💡 Cada lançamento tem um número que não se repete na empresa, mesmo depois de um lançamento ser excluído."
      ]
    },
    {
      "id": "contabil-historicos-padrao",
      "categoria": "contabilidade",
      "titulo": "Como cadastrar textos prontos para o histórico?",
      "tags": [
        "histórico padrão",
        "historico",
        "texto pronto",
        "lançamento"
      ],
      "passos": [
        "Acesse o menu **Contabilidade › Históricos padrão**.",
        "Clique em **Novo histórico**, escreva o texto (ex.: PAGAMENTO DE ALUGUEL) e salve.",
        "✅ No lançamento, comece a digitar o histórico e escolha o texto pronto na lista."
      ]
    },
    {
      "id": "contabil-importar-ecd",
      "categoria": "contabilidade",
      "titulo": "Como trazer o plano de contas e os saldos do sistema antigo?",
      "tags": [
        "sped",
        "ecd",
        "importar ecd",
        "escrituração contábil digital",
        "sistema antigo",
        "migrar",
        "plano de contas",
        "saldo inicial",
        "tron",
        "domínio",
        "arquivo txt"
      ],
      "passos": [
        "Acesse o menu **Contabilidade › Importar SPED ECD**.",
        "Clique em **Escolher o arquivo da ECD (.txt)** e escolha a ECD do ano anterior, o mesmo arquivo que foi transmitido ao SPED.",
        "Confira o nome da empresa, o **CNPJ** e o período. Se o CNPJ for de outra empresa, aparece um aviso.",
        "💡 Deixe marcado **Ignorar contas com saldo zero ou inativas**: as contas sem saldo e sem movimento no ano ficam de fora e o plano novo nasce limpo.",
        "Escolha **Plano de contas e saldo inicial** (empresa nova no sistema) ou **Só o saldo inicial, no plano atual**.",
        "✅ Quando aparecer **Fechado** (devedor igual a credor), clique em **Importar** e confirme.",
        "⚠️ O plano atual só pode ser trocado enquanto a empresa não tiver nenhum lançamento.",
        "💡 Os lançamentos do ano antigo não são importados: só o plano e os saldos do último mês do arquivo."
      ]
    },
    {
      "id": "contabil-saldo-inicial",
      "categoria": "contabilidade",
      "titulo": "Como informar os saldos com que a contabilidade começa?",
      "tags": [
        "saldo inicial",
        "saldo de abertura",
        "implantação",
        "importar balancete",
        "balancete csv",
        "planilha",
        "saldos anteriores",
        "começar a contabilidade"
      ],
      "passos": [
        "Acesse o menu **Contabilidade › Saldo inicial**.",
        "Em **Data do saldo**, use normalmente o último dia do ano anterior (por exemplo, 31/12).",
        "Digite o **Saldo** de cada conta e marque se ele é **Devedor** ou **Credor**. A tela já sugere o lado normal de cada conta.",
        "💡 Para não digitar conta por conta, clique em **Importar balancete (CSV)** e escolha o balancete salvo em planilha (CSV). O sistema acha as contas pelo código e preenche os saldos.",
        "⚠️ Os códigos das contas no arquivo precisam ser os mesmos do plano de contas. Os códigos que não existem no plano aparecem numa lista para você criar ou corrigir.",
        "✅ Quando o total devedor for igual ao total credor, aparece **Fechado: devedor = credor**. Aí clique em **Salvar saldo inicial**.",
        "⚠️ A data do saldo inicial precisa ser anterior ou igual ao primeiro lançamento da empresa."
      ]
    },
    {
      "id": "contabil-razao",
      "categoria": "contabilidade",
      "titulo": "Como ver tudo o que entrou e saiu de uma conta?",
      "tags": [
        "razão",
        "razao",
        "extrato da conta",
        "movimento da conta",
        "saldo da conta",
        "contrapartida"
      ],
      "passos": [
        "Acesse o menu **Contabilidade › Razão**.",
        "Procure a **Conta** pelo código ou pelo nome e escolha o período em **De** e **Até**.",
        "A primeira linha mostra o **Saldo anterior**. Depois vem cada lançamento, com a conta do outro lado (**Contrapartida**) e o saldo depois dele.",
        "💡 **D** quer dizer saldo devedor e **C** quer dizer saldo credor.",
        "💡 Clique numa linha para abrir o lançamento."
      ]
    },
    {
      "id": "contabil-balancete",
      "categoria": "contabilidade",
      "titulo": "Como tirar o balancete do mês?",
      "tags": [
        "balancete",
        "balancete de verificação",
        "saldos",
        "conferir contabilidade",
        "pdf balancete",
        "imprimir balancete"
      ],
      "passos": [
        "Acesse o menu **Contabilidade › Balancete**.",
        "Escolha o período em **De** e **Até**. O balancete mostra o **Saldo anterior**, os **Débitos**, os **Créditos** e o **Saldo atual** de cada conta.",
        "💡 As contas sintéticas aparecem em destaque e somam as contas de dentro delas.",
        "💡 Clique numa conta analítica para abrir o razão dela no mesmo período.",
        "✅ Quando estiver tudo certo, aparece **Balancete fechado: débitos = créditos**.",
        "Para imprimir ou mandar por e-mail, clique em **PDF**."
      ]
    },
    {
      "id": "contabil-fechamento",
      "categoria": "contabilidade",
      "titulo": "Como fechar o mês para ninguém mexer nos lançamentos?",
      "tags": [
        "fechamento",
        "fechar mês",
        "bloquear mês",
        "travar lançamentos",
        "reabrir mês",
        "mês fechado"
      ],
      "passos": [
        "Acesse o menu **Contabilidade › Fechamento**.",
        "Em **Fechar até o fim de**, escolha o mês e clique em **Fechar**. Os meses anteriores que ainda estiverem abertos fecham junto.",
        "✅ Depois de fechado, ninguém consegue lançar, alterar ou excluir lançamento com data até o fim desse mês.",
        "⚠️ Feche só depois de conferir o balancete do mês.",
        "Para corrigir algo, use **Reabrir a partir de**: o mês escolhido e os seguintes voltam a aceitar mudanças. Depois feche de novo.",
        "💡 Fechar e reabrir dependem da permissão do seu perfil.",
        "⚠️ Conta que já tem lançamento em mês fechado não muda de **código**, de **conta mãe** nem de **grupo** no plano de contas (o nome pode). Para mudar, reabra o mês primeiro."
      ]
    },
    {
      "id": "rh-ponto-afd",
      "categoria": "rh",
      "titulo": "Como trago as batidas do relógio de ponto para o movimento do mês?",
      "tags": [
        "ponto",
        "relógio de ponto",
        "afd",
        "arquivo afd",
        "batidas",
        "espelho de ponto",
        "hora extra",
        "atraso",
        "falta",
        "rep",
        "portaria 671",
        "pis"
      ],
      "passos": [
        "Acesse o menu **RH › Movimento do mês**.",
        "No relógio de ponto (ou no programa dele), gere o arquivo **AFD** do período e salve no computador.",
        "Abra **RH**, clique em **Movimento do mês** e escolha o mês.",
        "Clique para colar ou importar as novidades e escolha **Importar ponto (AFD)**.",
        "Escolha o arquivo e clique em **Ler o ponto**.",
        "O sistema acha cada funcionário pelo **CPF** (ou pelo **PIS**, nos relógios antigos) e mostra o espelho de cada um: batidas do dia, horas trabalhadas, previstas, extras e atrasos. Clique no nome para abrir o espelho.",
        "Embaixo vêm as sugestões para o movimento: **faltas** (dia útil sem batida), **horas extras 50%**, **horas extras 100%** (domingo e feriado) e **atrasos**. Variações de até 10 minutos no dia não contam.",
        "⚠️ Itens em amarelo pedem atenção e vêm desmarcados, por exemplo dias com número ímpar de batidas. Confira no espelho.",
        "Confira, ajuste se precisar e lance os itens marcados.",
        "💡 Férias e afastamentos lançados no sistema não viram falta. Quem não aparece no arquivo não recebe falta nenhuma.",
        "💡 Batidas de CPF ou PIS que não estão em nenhuma ficha aparecem num aviso. Confira o cadastro do funcionário."
      ]
    },
    {
      "id": "mdfe-contingencia",
      "categoria": "nfe",
      "titulo": "A SEFAZ está fora do ar. Como emito o MDF-e para a viagem sair?",
      "tags": [
        "mdf-e contingência",
        "mdfe offline",
        "sefaz fora do ar",
        "transmitir mdf-e",
        "damdfe contingência",
        "viagem",
        "consultar na SEFAZ",
        "sem resposta",
        "duplicidade"
      ],
      "passos": [
        "Acesse o menu **Fiscal › MDF-e (viagens)**.",
        "Monte a viagem normalmente e clique em **Emitir**. Na confirmação, clique em **SEFAZ fora do ar? Emitir em contingência**.",
        "⚠️ Se o envio ficou **sem resposta da SEFAZ**, clique antes em **Consultar na SEFAZ**: o MDF-e pode ter sido autorizado. A contingência só fica liberada depois da consulta.",
        "✅ O MDF-e fica **Em contingência**. Imprima o **DAMDFE**: ele sai com a faixa **EMITIDO EM CONTINGÊNCIA** e o QR-Code, e a viagem pode sair.",
        "💡 CT-e emitidos em contingência também podem entrar no MDF-e em contingência.",
        "Quando a SEFAZ voltar, abra o MDF-e e clique em **Transmitir à SEFAZ**.",
        "⚠️ Para encerrar a viagem, transmita o MDF-e primeiro."
      ]
    },
    {
      "id": "fiscal-painel-clientes-simples",
      "categoria": "nfe",
      "titulo": "Como vejo o DAS estimado de todas as empresas que atendo?",
      "tags": [
        "painel dos clientes",
        "simples nacional",
        "das",
        "contador",
        "escritório contábil",
        "várias empresas",
        "rbt12",
        "faixa do simples",
        "vencimento do das",
        "grupo de empresas"
      ],
      "passos": [
        "Acesse o menu **Fiscal › Painel dos clientes**.",
        "Escolha o **Mês**. No topo aparecem quantas **Empresas** estão no painel, o **DAS estimado (soma)** de todas e quantas estão **Com alerta**.",
        "A lista mostra, por empresa, a **Receita do mês**, o **RBT12** (receita dos últimos 12 meses), a **Faixa** do Simples, o **DAS estimado** e o **Vencimento**.",
        "Use **Pesquisar por nome ou CNPJ** para achar uma empresa.",
        "Clique na empresa para abrir a apuração completa dela.",
        "💡 Entram no painel as empresas cadastradas em **Configurações** › **Empresas do Grupo**.",
        "⚠️ O valor é uma estimativa feita com as notas lançadas no sistema. A guia oficial continua sendo a do PGDAS-D."
      ]
    },
    {
      "id": "vendas-rota-entrega",
      "categoria": "vendas",
      "titulo": "Como faço uma rota de entrega vendendo direto do caminhão?",
      "tags": [
        "rota",
        "rota de entrega",
        "venda no caminhão",
        "pronta entrega",
        "nf de carga",
        "5904",
        "retorno",
        "1904",
        "vendedor externo",
        "carga"
      ],
      "passos": [
        "Abra **Vendas** › **Rotas de entrega** e clique em **Nova Rota**.",
        "Em **Abrir Nova Rota**, escolha o **Veículo**, o **Responsável (vendedor)** e, se quiser, escreva **Observações**.",
        "Em **Carga**, informe cada **Produto** e a **Quantidade** que vai no veículo e salve.",
        "Na rota aberta, clique em **Emitir NF Carga (5.904)**. É a nota que acompanha a mercadoria na saída.",
        "⚠️ Sem a NF de carga não dá para vender na rota.",
        "A cada venda no caminho, clique em **Registrar Venda na Rota**. Em **Itens da Carga** você acompanha o que foi **Carregado**, **Vendido** e o que está **Disponível**.",
        "Na volta, clique em **Emitir NF Retorno (1.904)** para devolver ao estoque o que sobrou, e depois em **Fechar Rota**.",
        "💡 Na lista de rotas, filtre por **Abertas**, **Em andamento**, **Fechadas** ou **Canceladas**."
      ]
    },
    {
      "id": "os-minhas-os-tecnico",
      "categoria": "ordens-servico",
      "titulo": "Sou técnico. Onde vejo as ordens de serviço que são minhas?",
      "tags": [
        "minhas os",
        "técnico",
        "tecnico",
        "os atribuída",
        "ordem de serviço do técnico",
        "em campo",
        "celular"
      ],
      "passos": [
        "Entre com o seu usuário de técnico e acesse o menu **Minhas OS**.",
        "Aparecem só as ordens de serviço atribuídas a você.",
        "Use os filtros **Todas**, **Abertas**, **Em Andamento** e **Concluídas**.",
        "Clique numa OS para abrir e registrar o atendimento.",
        "💡 Se a lista mostrar **Nenhuma OS atribuída a você**, peça ao responsável para colocar o seu nome como técnico na OS."
      ]
    },
    {
      "id": "mdfe-viagem",
      "categoria": "nfe",
      "titulo": "Como emito o MDF-e da viagem e encerro depois?",
      "tags": [
        "MDF-e",
        "manifesto",
        "DAMDFE",
        "viagem",
        "encerrar MDF-e",
        "encerramento",
        "caminhão",
        "motorista",
        "seguro da carga",
        "apólice",
        "averbação",
        "transportadora",
        "modelo 58",
        "CIOT",
        "pagamento do frete",
        "vale-pedágio",
        "PIX do frete",
        "lotação",
        "NCM",
        "rejeição 684",
        "MDF-e aberto",
        "não encerrado",
        "encerrar MDF-e de outro sistema",
        "caminhoneiro autônomo",
        "TAC",
        "consultar na SEFAZ",
        "sem resposta",
        "duplicidade"
      ],
      "passos": [
        "Acesse o menu **Fiscal › MDF-e (viagens)**.",
        "Primeiro emita os **CT-e** da carga. O MDF-e junta os CT-e autorizados de uma mesma viagem.",
        "No menu, abra **Fiscal** e clique no cartão **MDF-e (viagens)**. Depois clique em **Nova viagem (MDF-e)**.",
        "Em **CT-e da viagem**, marque os CT-e que vão no caminhão.",
        "Escolha o **Veículo de tração**, os **Reboques** (até 3) e os **Motoristas**. O primeiro motorista marcado é o principal.",
        "Em **Trajeto**, informe os **Estados no caminho** só quando a carga passar por outros estados (ex.: MG, SP). As UFs de início e fim, o município de carregamento, o valor, o peso e o produto vêm dos CT-e.",
        "Preencha o **Seguro da carga**: seguradora, CNPJ, **apólice** e, se tiver, a **averbação**.",
        "Em **CIOT da viagem**, digite o **CIOT** (12 números). Se quem gerou o CIOT não foi a sua transportadora, informe o **CPF/CNPJ de quem gerou o CIOT**.",
        "⚠️ Desde 23/11/2026 a SEFAZ recusa o MDF-e de transportadora sem o CIOT.",
        "Quando a viagem tem **um CT-e só**, informe também o **NCM do produto predominante** (8 números) e preencha o **Pagamento do frete**.",
        "No **Pagamento do frete**, informe quem paga, os valores (**Frete**, **Vale-pedágio**, impostos, despesas, outros), se é **à vista** ou **a prazo** (com **Adiantamento** e **Parcelas**) e onde o frete é recebido: **PIX**, **Conta em banco** ou **Instituição de pagamento do frete**.",
        "💡 Caminhão de caminhoneiro autônomo? O pagamento do frete é sempre pedido. Informe o que a transportadora paga a ele e onde ele recebe.",
        "Clique em **Emitir**. Se faltar algo, o sistema mostra a lista antes de enviar.",
        "✅ Autorizado, imprima o **DAMDFE** para ir com o motorista.",
        "⚠️ Ficou **sem resposta da SEFAZ** ou deu **duplicidade**? Clique em **Consultar na SEFAZ** antes de qualquer outra coisa: ele traz a autorização, se houver, ou libera emitir de novo.",
        "Quando a carga for entregue, clique em **Encerrar viagem** e escolha onde ela terminou.",
        "⚠️ A SEFAZ não aceita outro MDF-e na mesma UF enquanto houver um aberto. Encerre sempre que a viagem acabar.",
        "💡 Na lista de MDF-e, o botão **Ver abertos na SEFAZ** mostra todos os MDF-e ainda abertos no CNPJ da empresa, inclusive os emitidos em outro sistema. Clique em **Encerrar**, informe a **cidade** e a **UF** onde a viagem terminou e confirme.",
        "💡 Trocou de motorista no caminho? Use **Incluir motorista**. Para desfazer um MDF-e de viagem que nem começou, use **Cancelar** em até 24 horas."
      ]
    },
    {
      "id": "cte-contingencia",
      "categoria": "nfe",
      "titulo": "A SEFAZ está fora do ar. Como emito o CT-e para a carga sair?",
      "tags": [
        "contingência",
        "contingencia",
        "CT-e offline",
        "off-line",
        "SEFAZ fora do ar",
        "sem internet",
        "transmitir CT-e",
        "DACTE contingência",
        "EPEC",
        "FS-DA",
        "consultar na SEFAZ",
        "sem resposta",
        "duplicidade"
      ],
      "passos": [
        "Acesse o menu **Fiscal › CT-e emitidos**.",
        "Preencha o CT-e normalmente e clique em **Emitir**.",
        "⚠️ Se você clicou em **Emitir** e a SEFAZ ficou **sem responder**, o CT-e pode ter sido autorizado mesmo assim. Clique primeiro em **Consultar na SEFAZ**: se ele estiver autorizado, a tela já mostra o protocolo e o DACTE, e não precisa de contingência.",
        "Se a consulta disser que a SEFAZ **não tem este CT-e** e ela continuar fora do ar, abra o quadro pelo link **SEFAZ fora do ar? Emitir em contingência**, na confirmação da emissão.",
        "Confira o **Motivo da contingência** (mínimo 15 letras) e clique em **Emitir em contingência**.",
        "✅ O CT-e fica **Em contingência**. Imprima o **DACTE**: ele sai com a marca **EMITIDO EM CONTINGÊNCIA** e o QR-Code, e a carga pode viajar.",
        "Quando a SEFAZ voltar, abra o CT-e e clique em **Transmitir à SEFAZ**. A lista de CT-e avisa enquanto houver algum pendente.",
        "⚠️ Transmita o quanto antes. Depois de 7 dias (168 horas) a SEFAZ ainda autoriza, mas como **fora de prazo**.",
        "💡 A conta a receber do frete só é criada depois que a SEFAZ autoriza."
      ]
    },
    {
      "id": "cte-substituto",
      "categoria": "nfe",
      "titulo": "Como corrijo valor ou tomador de um CT-e que já passou do prazo de cancelar?",
      "tags": [
        "CT-e substituto",
        "substituição",
        "substituir CT-e",
        "corrigir valor do frete",
        "trocar tomador",
        "prestação em desacordo",
        "desacordo",
        "rejeição 739"
      ],
      "passos": [
        "Acesse o menu **Fiscal › CT-e emitidos** e abra o CT-e que precisa ser corrigido.",
        "⚠️ Antes de tudo, o cliente que paga o frete (tomador) precisa registrar na SEFAZ o evento **Prestação do serviço em desacordo** sobre o CT-e errado. Sem isso a SEFAZ recusa a substituição.",
        "Abra o CT-e **autorizado** com erro e clique em **Substituir**. Leia o aviso e clique em **Criar o CT-e substituto**.",
        "O rascunho vem igual ao original. Remetente, destinatário, trajeto e chaves das NF-e ficam travados, porque a SEFAZ exige que sejam os mesmos.",
        "Corrija o que estava errado: **Valor do frete**, componentes, **ICMS**, dados da **Carga** ou **Quem paga o frete** (só entre remetente e destinatário).",
        "Marque **O tomador já registrou na SEFAZ a Prestação do serviço em desacordo** e clique em **Emitir**.",
        "✅ Autorizado o substituto, o CT-e antigo fica como **Substituído**, a conta a receber dele é cancelada e a do substituto é criada.",
        "💡 O prazo é de **60 dias** da autorização do CT-e original. Dentro de 7 dias e sem a carga ter saído, prefira **Cancelar** e emitir de novo.",
        "⚠️ CT-e que já tem complementar autorizado não pode ser substituído."
      ]
    },
    {
      "id": "cte-complementar",
      "categoria": "nfe",
      "titulo": "Como cobro uma diferença de frete sem cancelar o CT-e?",
      "tags": [
        "CT-e complementar",
        "complemento de valores",
        "diferença de frete",
        "estadia",
        "pedágio",
        "frete a menor",
        "cobrar a mais",
        "complementar CT-e"
      ],
      "passos": [
        "Acesse o menu **Fiscal › CT-e emitidos** e abra o CT-e já autorizado que vai receber o complemento.",
        "Clique em **Complementar valor**. O sistema cria um rascunho novo, ligado ao CT-e original.",
        "Remetente, destinatário, quem paga o frete, trajeto e carga vêm do original e ficam travados. A SEFAZ exige que sejam iguais.",
        "Informe o **Valor do frete** só com a diferença a cobrar (ex.: a estadia de R$ 350,00) e, se usar, os componentes que somam esse valor.",
        "Confira o **ICMS** e escreva o motivo na **Observação** (ex.: estadia de 1 dia na descarga).",
        "Clique em **Emitir**.",
        "✅ Autorizado, o complementar gera a conta a receber só da diferença e sai com o seu próprio DACTE.",
        "⚠️ Um CT-e aceita até 10 complementares. Não dá para complementar um CT-e complementar: complemente sempre o original.",
        "💡 Para cancelar um CT-e que tem complementar autorizado, cancele primeiro o complementar."
      ]
    },
    {
      "id": "cte-emitir-transporte",
      "categoria": "nfe",
      "titulo": "Como emito o CT-e de um frete que a minha empresa fez?",
      "tags": [
        "CT-e",
        "conhecimento de transporte",
        "emitir CT-e",
        "DACTE",
        "frete",
        "transportadora",
        "subcontratação",
        "cancelar CT-e",
        "carta de correção",
        "CC-e",
        "tomador",
        "RNTRC",
        "modelo 57",
        "consultar na SEFAZ",
        "sem resposta",
        "duplicidade"
      ],
      "passos": [
        "Acesse o menu **Fiscal › CT-e emitidos** e clique em **Novo CT-e**.",
        "O CT-e aparece para empresas com o módulo **Transporte de cargas** liberado. Antes, preencha o **RNTRC** em **Configurações › Minha Empresa**, seção **Transporte de cargas**.",
        "No menu, abra **Fiscal** e clique no cartão **CT-e emitidos**. Depois clique em **Novo CT-e**.",
        "Em **Quem participa**, escolha o **Remetente** (dono da carga) e o **Destinatário** (quem recebe) pelo nome, CNPJ ou CPF. O trajeto sai do endereço de cada um.",
        "Em **Quem paga o frete**, escolha o remetente, o destinatário ou **Outra empresa**.",
        "Preencha o **Valor do frete**, o **CFOP** (o sistema põe 5 ou 6 na frente conforme o estado), o **Produto predominante**, a **Quantidade** da carga e cole as **Chaves das NF-e transportadas**, uma por linha.",
        "💡 Se outra transportadora contratou você, escolha **Subcontratação** e informe a chave do CT-e dela, com CNPJ, inscrição estadual, nome e UF.",
        "Clique em **Emitir**. Se faltar alguma informação, o sistema mostra a lista do que completar antes de enviar.",
        "✅ Autorizado, aparecem o protocolo e os botões **DACTE** (o PDF que acompanha a carga) e **XML**.",
        "⚠️ Se a SEFAZ recusar, a mensagem aparece no topo. Corrija e clique em **Emitir** de novo; o número continua o mesmo.",
        "⚠️ Se a SEFAZ ficar **sem responder** ou disser que já recebeu este CT-e (**duplicidade**), aparece o botão **Consultar na SEFAZ**. Clique nele antes de qualquer outra coisa: ele traz a autorização, se houver, ou libera emitir de novo.",
        "Para corrigir um dado que não muda valor nem participantes, use **Carta de correção**. Para desfazer, use **Cancelar** e escreva o motivo (mínimo de 15 letras).",
        "💡 Em produção, o CT-e autorizado gera a conta a receber de quem paga o frete, e o cancelamento cancela a conta junto. Em homologação (teste) não gera conta."
      ]
    },
    {
      "id": "rh-cadastrar-funcionario",
      "categoria": "rh",
      "titulo": "Como cadastro um funcionário?",
      "tags": [
        "funcionário",
        "funcionario",
        "empregado",
        "colaborador",
        "admissão",
        "admitir",
        "contratar",
        "RH",
        "recursos humanos",
        "ficha",
        "CLT"
      ],
      "passos": [
        "No menu, abra **Recursos Humanos › Funcionários** e clique em **Novo funcionário**.",
        "Na aba **Dados pessoais**, preencha **Nome completo** e **CPF** (obrigatórios). O **PIS / NIS** está na Carteira de Trabalho Digital. Digite o **CEP** que o endereço se preenche sozinho.",
        "Na aba **Contrato e pagamento**, informe a **Data de admissão**, o **Cargo** e o **Salário**. Em **Código da profissão (CBO)**, digite o nome da profissão (ex.: frentista, vendedor, mecânico) e escolha na lista: o código vem da tabela oficial do Ministério do Trabalho. Em **Tipo de contrato**, escolha **Experiência** para quem está começando: o sistema mostra quando vence o 1º período e a prorrogação.",
        "💡 A experiência pode ter no máximo 90 dias somando os dois períodos. O padrão é 45 + 45.",
        "Na aba **Dependentes**, coloque filhos e cônjuge, marcando **IR** e **Sal.-família** quando for o caso.",
        "Clique em **Salvar**. O sistema abre a aba **Documentos** para você marcar o que a pessoa já entregou.",
        "💡 Na lista, clicar no funcionário abre a ficha para consulta: contrato, vale, movimento do mês, dependentes e documentos. Para mudar algo, clique em **Editar**.",
        "✅ Esses dados são os que o seu contador precisa para registrar o funcionário. A folha de pagamento oficial continua com o escritório."
      ]
    },
    {
      "id": "rh-usuario-do-funcionario",
      "categoria": "rh",
      "titulo": "Como dou acesso ao sistema para um funcionário?",
      "tags": [
        "usuário",
        "usuario",
        "login",
        "acesso",
        "senha",
        "novo usuário",
        "funcionário",
        "criar usuário",
        "perfil"
      ],
      "passos": [
        "Acesse o menu **RH › Funcionários**.",
        "Primeiro cadastre a pessoa em **RH › Funcionários**.",
        "Abra **Configurações › Usuários** e clique em **Novo usuário**.",
        "No campo **Funcionário**, pesquise pelo nome, CPF ou matrícula e escolha a pessoa. O nome, o e-mail e o celular vêm da ficha.",
        "Escolha o **Perfil** (o que a pessoa pode fazer), defina a senha e clique em **Salvar**.",
        "💡 Só aparecem funcionários que ainda não têm usuário e que não estão desligados.",
        "⚠️ Com o RH ligado, todo usuário precisa ser um funcionário. O contador de um escritório de fora não entra por aqui: ele acessa pelo vínculo do escritório."
      ]
    },
    {
      "id": "rh-esocial-enviar-s1000",
      "categoria": "rh",
      "titulo": "Como envio as informações da empresa para o eSocial?",
      "tags": [
        "eSocial",
        "esocial",
        "S-1000",
        "empregador",
        "cadastro do empregador",
        "enviar",
        "transmitir",
        "evento",
        "governo",
        "produção restrita",
        "teste"
      ],
      "passos": [
        "Acesse o menu **RH › eSocial** e clique no cartão **Empresa**.",
        "Confira a **Classificação tributária**: para o Simples Nacional fora do Anexo IV é a **01**. Ajuste o **Início da validade** (mês e ano) e marque **Microempresa ou EPP** quando for o caso. Clique em **Salvar dados**.",
        "Clique em **Gerar S-1000**. O sistema monta o evento, assina com o certificado digital A1 da empresa e confere no esquema oficial do governo antes de deixar enviar.",
        "Clique em **Enviar** na barra do topo da tela. O eSocial recebe o lote e devolve um protocolo.",
        "Espere alguns segundos e clique em **Consultar resultado**. O botão avisa a partir de que horas a consulta está liberada.",
        "✅ Evento **Aceito** mostra o número do recibo. Evento **Rejeitado** mostra o motivo logo abaixo da linha: corrija o dado e clique em **Reenviar**.",
        "💡 O S-1000 só é enviado uma vez. Depois de aceito, o botão **Gerar S-1000** some e aparece **Empresa já cadastrada no eSocial**. Ele só volta depois de uma limpeza dos dados de teste.",
        "💡 Precisa mudar o **Início da validade** (ex.: a empresa está no eSocial desde antes)? Troque a data, clique em **Salvar dados** e depois em **Gerar S-1000 com o novo início**. Com ele aceito, clique em **Gerar tabelas**: o estabelecimento, a lotação e as rubricas recebem o novo início. Só depois envie admissões anteriores à data antiga.",
        "⚠️ Por enquanto o eSocial do sistema funciona só no ambiente de testes do governo (produção restrita). O que for enviado ali não vale para a empresa de verdade.",
        "💡 Precisa do certificado digital A1 da empresa cadastrado em **Configurações › Certificado digital**.",
        "💡 Depois de **Enviar**, o botão fica parado até você clicar em **Consultar resultado** na hora mostrada pelo relógio. Assim um lote não atropela o outro."
      ]
    },
    {
      "id": "rh-esocial-limpar-testes",
      "categoria": "rh",
      "titulo": "Como apago o que enviei no ambiente de testes do eSocial?",
      "tags": [
        "eSocial",
        "esocial",
        "limpar",
        "apagar",
        "testes",
        "produção restrita",
        "remover empregador",
        "classTrib 00",
        "recomeçar"
      ],
      "passos": [
        "Abra **RH › eSocial** e clique no cartão **Empresa**.",
        "Clique em **Limpar dados de teste** e confirme em **Sim, criar o evento de limpeza**.",
        "Clique em **Enviar** na barra do topo da tela e, na hora marcada, em **Consultar resultado**.",
        "✅ O eSocial apaga todos os eventos de teste da empresa, inclusive o S-1000, e você pode começar de novo.",
        "⚠️ Isso só existe no ambiente de testes. Na produção nada é apagado por aqui."
      ]
    },
    {
      "id": "rh-esocial-tabelas-rubricas",
      "categoria": "rh",
      "titulo": "Como envio o estabelecimento, a lotação e as rubricas para o eSocial?",
      "tags": [
        "eSocial",
        "esocial",
        "S-1005",
        "S-1010",
        "S-1020",
        "rubricas",
        "verbas",
        "lotação",
        "lotacao",
        "estabelecimento",
        "CNAE",
        "FPAS",
        "terceiros",
        "incidência",
        "natureza",
        "tabelas"
      ],
      "passos": [
        "Abra **RH › eSocial** e clique no cartão **Tabelas e rubricas**. O **S-1000** (informações do empregador) precisa estar **Aceito** antes das tabelas.",
        "No cartão **Empresa**, informe o **CNAE preponderante** (7 dígitos, o da atividade principal no cartão CNPJ), o **FPAS** (515 para comércio e serviços em geral) e clique em **Salvar dados**. No Simples Nacional o **Código de terceiros** vai sempre 0000.",
        "Clique em **Ver e ajustar rubricas** e confira com o contador a **Natureza** e as incidências de **INSS**, **IRRF** e **FGTS** de cada verba. Clique numa rubrica para mudar.",
        "Volte e clique em **Gerar tabelas**. O sistema gera o estabelecimento (S-1005), a lotação (S-1020) e uma rubrica por verba (S-1010), assina e confere no esquema oficial.",
        "Clique em **Enviar** na barra do topo da tela e, na hora marcada, em **Consultar resultado**.",
        "💡 Se mudar uma rubrica ou o CNAE depois de aceitos, ela aparece como **Alterada — reenviar**: é só clicar em **Gerar tabelas** de novo que o sistema manda a alteração.",
        "⚠️ Por enquanto tudo vai para o ambiente de testes do eSocial (produção restrita)."
      ]
    },
    {
      "id": "rh-esocial-admissao",
      "categoria": "rh",
      "titulo": "Como envio a admissão de um funcionário para o eSocial?",
      "tags": [
        "eSocial",
        "esocial",
        "S-2200",
        "admissão",
        "admissao",
        "cadastramento inicial",
        "funcionário",
        "jornada",
        "6x1",
        "escala",
        "sindicato",
        "horário"
      ],
      "passos": [
        "Acesse o menu **RH › eSocial** e clique no cartão **Trabalhadores**.",
        "Antes, as tabelas do empregador precisam estar aceitas: o **estabelecimento (S-1005)** aparece como **Em dia** no cartão **Tabelas e rubricas** do eSocial.",
        "No cartão **Empresa** do eSocial, informe o **CNPJ do sindicato da categoria** e clique em **Salvar dados**.",
        "Na ficha do funcionário (**Recursos Humanos › Funcionários › Editar**), preencha o **Tipo de jornada** e os **Dias e horários** (ex.: Seg a sex 08:00-12:00 e 13:00-17:48). 💡 Logo abaixo do campo, **Usar um modelo** preenche o texto e o tipo de jornada com o horário calculado pelas horas semanais da ficha. Confira também **raça/cor**, **grau de instrução**, **CBO** e o endereço com **CEP**.",
        "Volte ao cartão **Trabalhadores** do eSocial: cada funcionário mostra em vermelho o que ainda falta na ficha.",
        "Na linha do funcionário, clique em **Gerar admissão** (o envio é sempre um por um, para você escolher quem vai). Depois clique em **Enviar** na barra do topo da tela e, na hora marcada, em **Consultar resultado**.",
        "⚠️ Nos testes (produção restrita), use só funcionários fictícios: não mande dados de pessoas reais.",
        "💡 Quem foi admitido antes do início do eSocial da empresa vai como **cadastramento inicial**; quem entrou depois vai como **admissão**. O sistema decide sozinho pela data.",
        "⚠️ Pela regra nova do fim da escala 6x1 (NT 08/2026), quem for admitido a partir de **16/12/2026** só pode ter jornada 12x36, turno de revezamento, demais tipos ou os tipos novos com dois descansos semanais.",
        "⚠️ Por enquanto tudo vai para o ambiente de testes do eSocial (produção restrita)."
      ]
    },
    {
      "id": "rh-ficha-documentos-pcd",
      "categoria": "rh",
      "titulo": "Onde coloco título de eleitor, reservista, CNH e deficiência do funcionário?",
      "tags": [
        "título de eleitor",
        "titulo",
        "reservista",
        "CNH",
        "carteira de motorista",
        "habilitação",
        "CTPS",
        "carteira de trabalho",
        "cônjuge",
        "conjuge",
        "esposa",
        "marido",
        "PcD",
        "deficiência",
        "deficiente",
        "reabilitado",
        "cota",
        "dependente incapaz",
        "inválido"
      ],
      "passos": [
        "Acesse o menu **RH › Funcionários**.",
        "Abra o funcionário e clique em **Editar**. Na aba **Dados pessoais**, desça até **Documentos da ficha de registro**.",
        "Preencha o **Título de eleitor** (12 números, com zona e seção), o **Certificado de reservista** (aparece para homens), a **CNH** com categoria e validade e, se ele ainda tiver a carteira de papel, a **CTPS física**.",
        "💡 Esses documentos ficam só na ficha de registro: o eSocial não pede mais título, reservista, CNH nem CTPS.",
        "💡 Com a **Validade da CNH** preenchida, o aviso de vencimento aparece nos prazos do RH 30 dias antes.",
        "Se o funcionário for casado ou viver em união estável, aparece o campo **Nome do cônjuge**. Se o cônjuge for dependente no IR, cadastre-o também na aba **Dependentes**.",
        "Em **Pessoa com deficiência (PcD)**, marque o tipo de deficiência ou **Reabilitado ou readaptado pelo INSS**. Isso vai na admissão do eSocial (S-2200).",
        "⚠️ A marcação **Conta para a cota de PcD** só é enviada ao eSocial para quem foi admitido antes de 26/10/2026. Nas admissões novas, o próprio eSocial calcula a cota.",
        "Na aba **Dependentes**, marque **Incapaz** quando o dependente tiver incapacidade física ou mental para o trabalho. Isso também vai ao eSocial.",
        "✅ Clique em **Salvar**."
      ]
    },
    {
      "id": "rh-ficha-chave-pix",
      "categoria": "rh",
      "titulo": "Como cadastro a chave Pix do funcionário?",
      "tags": [
        "pix",
        "chave pix",
        "salário",
        "pagamento",
        "celular",
        "cpf",
        "cnpj",
        "e-mail",
        "chave aleatória",
        "ficha"
      ],
      "passos": [
        "Acesse o menu **RH › Funcionários** e abra o funcionário.",
        "Na ficha do funcionário, aba **Contrato e pagamento**, em **Pagamento do salário**, escolha a **Forma** **Pix**.",
        "Em **Tipo da chave**, escolha **CPF**, **Celular**, **E-mail**, **CNPJ** ou **Chave aleatória**.",
        "Digite a **Chave Pix**: o campo coloca os pontos, traços e parênteses sozinho.",
        "💡 Escolhendo **CPF**, o CPF do funcionário já vem preenchido.",
        "⚠️ Celular vai com DDD (11 números). Chave aleatória tem 32 letras e números; pode colar com ou sem traços.",
        "✅ Ao salvar, o sistema confere a chave (CPF e CNPJ válidos, e-mail completo) e mostra o tipo na visualização da ficha."
      ]
    },
    {
      "id": "rh-esocial-desligamento",
      "categoria": "rh",
      "titulo": "Como envio o desligamento de um funcionário para o eSocial?",
      "tags": [
        "eSocial",
        "esocial",
        "S-2299",
        "desligamento",
        "demissão",
        "demissao",
        "rescisão",
        "rescisao",
        "verbas rescisórias",
        "aviso prévio",
        "motivo"
      ],
      "passos": [
        "Acesse o menu **RH › eSocial** e clique no cartão **Trabalhadores**.",
        "A admissão do funcionário (S-2200) precisa estar **aceita** no eSocial.",
        "No cartão **Trabalhadores** do eSocial, clique em **Desligamento (S-2299)** na linha do funcionário.",
        "Informe o **Último dia de trabalho**, o **Tipo de desligamento** e o **Aviso prévio**, e clique em **Calcular e ver as verbas**.",
        "Confira a tabela: cada verba aparece com o código da rubrica do eSocial e o valor, igual ao cálculo da tela de Rescisão.",
        "Se não houver nada impedindo, clique em **Gerar S-2299**. Depois clique em **Enviar** na barra do topo da tela e, na hora marcada, em **Consultar resultado**.",
        "💡 O motivo vai pela tabela oficial do eSocial: sem justa causa 02, justa causa 01, pedido de demissão 07, acordo 33, fim da experiência 06.",
        "✅ Quando o eSocial aceita o desligamento, a ficha do funcionário passa sozinha para **Desligado**, com a data da saída e o motivo. Se a ficha já estava desligada com outra data, a data passa a ser a do eSocial.",
        "⚠️ Depois que o desligamento foi enviado ao eSocial, a ficha não volta para **Ativo** nem muda a data do desligamento. Se o desligamento estava errado, use **Excluir no eSocial** em **Envios e retornos**; com a exclusão aceita, ajuste a ficha e gere o desligamento de novo.",
        "⚠️ O eSocial só aceita desligamento com data até 10 dias depois de hoje.",
        "⚠️ Os valores são prévia: confira com o contador antes de enviar. Por enquanto tudo vai para o ambiente de testes do eSocial."
      ]
    },
    {
      "id": "rh-decimo-terceiro",
      "categoria": "rh",
      "titulo": "Como calculo e pago o 13º salário dos funcionários?",
      "tags": [
        "13º",
        "13o",
        "décimo terceiro",
        "decimo terceiro",
        "gratificação natalina",
        "1ª parcela",
        "2ª parcela",
        "primeira parcela",
        "segunda parcela",
        "adiantamento",
        "avos",
        "INSS 13º",
        "IR 13º",
        "recibo 13º"
      ],
      "passos": [
        "Abra **Recursos Humanos › 13º salário** e escolha o ano. Cada funcionário ativo aparece com os **avos** (meses com 15 dias ou mais de serviço), o 13º do ano, o INSS, o IR e o líquido da 2ª parcela.",
        "A **1ª parcela** (metade, sem INSS e IR) vai até 30 de novembro. Se ela foi paga junto com as férias, o sistema já desconta sozinho. Se foi paga em outro dia, informe o **valor** e a **data** e clique em **Salvar**.",
        "Informe a data em que a **2ª parcela** foi (ou será) paga. O prazo é 20 de dezembro; quando cai no fim de semana, pague antes.",
        "Clique em **Recibo 1ª** ou **Recibo 2ª** para imprimir o recibo no mesmo formato do holerite, em duas vias.",
        "💡 As horas extras e comissões do ano entram pela média de janeiro a novembro.",
        "💡 Meses em que o funcionário ficou afastado pelo INSS (doença ou acidente) não entram: o 13º desse período é pago pelo INSS.",
        "⚠️ Quem foi desligado no ano não aparece aqui: o 13º proporcional vai na rescisão.",
        "⚠️ É um cálculo para conferência. A folha oficial continua com o contador.",
        "💡 Quem foi desligado aparece no 13º dos anos anteriores ao desligamento (para reimprimir recibos, por exemplo). No ano em que saiu, o 13º proporcional vai na rescisão."
      ]
    },
    {
      "id": "rh-esocial-decimo-terceiro",
      "categoria": "rh",
      "titulo": "Como envio o 13º salário para o eSocial?",
      "tags": [
        "eSocial",
        "esocial",
        "13º",
        "13o",
        "décimo terceiro",
        "folha anual",
        "S-1200 anual",
        "S-1299 anual",
        "fechamento do 13º",
        "gratificação natalina",
        "DCTFWeb 13º",
        "corrigir folha",
        "retificação",
        "retificar"
      ],
      "passos": [
        "Acesse o menu **RH › 13º salário**.",
        "Primeiro confira o 13º em **Recursos Humanos › 13º salário** e registre a data em que a 2ª parcela foi paga.",
        "Em **RH › eSocial**, clique no cartão **13º salário**. Para cada funcionário aparece a folha do 13º com as rubricas: o 13º, o desconto da 1ª parcela, o INSS e o IR.",
        "Clique em **Gerar S-1200 do 13º** em cada funcionário. Depois clique em **Enviar** na barra do topo da tela e, na hora marcada, em **Consultar resultado**.",
        "Com a folha do 13º aceita, abra **Pagamentos** do mês em que a 2ª parcela foi paga (normalmente dezembro), confira a data do **13º salário** e gere o S-1210.",
        "Por fim, volte ao cartão **13º salário** e clique em **Fechar o 13º**. O pagamento do 13º fecha junto com o mês de dezembro, no **Fechamento do mês**.",
        "💡 O prazo da folha do 13º é 20 de dezembro; quando cai no fim de semana, envie antes.",
        "⚠️ A 1ª parcela paga junto com as férias já vai na folha mensal das férias. A paga fora das férias ainda precisa ser conferida com o contador.",
        "💡 13º já aceito com erro? Corrija no RH › 13º salário e clique em **Corrigir S-1200 do 13º** (se o 13º estiver fechado, reabra antes)."
      ]
    },
    {
      "id": "rh-esocial-alteracao",
      "categoria": "rh",
      "titulo": "Como envio para o eSocial a mudança de salário, cargo ou jornada de um funcionário?",
      "tags": [
        "eSocial",
        "esocial",
        "S-2206",
        "alteração contratual",
        "alteracao",
        "aumento",
        "reajuste",
        "promoção",
        "cargo",
        "salário",
        "jornada",
        "6x1",
        "escala 6x1",
        "prorrogação",
        "experiência"
      ],
      "passos": [
        "Acesse o menu **RH › Funcionários** e abra o funcionário.",
        "Primeiro altere a ficha do funcionário em **Recursos Humanos › Funcionários** (cargo, salário, tipo de jornada, horários...). O eSocial recebe o contrato inteiro como está na ficha.",
        "No cartão **Trabalhadores** do eSocial, clique em **Alteração (S-2206)** na linha do funcionário.",
        "Confira a **Data da alteração** e clique em **Conferir**. A tela mostra **o que mudou** desde o último envio aceito e o contrato completo que vai ao eSocial.",
        "Se não houver nada impedindo, clique em **Gerar S-2206**. Depois clique em **Enviar** na barra do topo da tela e, na hora marcada, em **Consultar resultado**.",
        "💡 **Efeito no salário desde** só se usa em reajuste de convenção, acordo ou lei com valor retroativo. Nos demais casos, deixe em branco.",
        "💡 Prorrogação da experiência: informe na ficha os dias do 2º período e use como data da alteração o dia seguinte ao fim do 1º período.",
        "⚠️ O eSocial não aceita duas alterações do mesmo funcionário com a mesma data, nem data mais de 180 dias à frente."
      ]
    },
    {
      "id": "rh-esocial-dados-pessoais",
      "categoria": "rh",
      "titulo": "Como envio para o eSocial a mudança de endereço, estado civil ou dependentes de um funcionário?",
      "tags": [
        "eSocial",
        "esocial",
        "S-2205",
        "alteração cadastral",
        "dados pessoais",
        "endereço",
        "mudança de endereço",
        "estado civil",
        "casamento",
        "divórcio",
        "dependente",
        "filho",
        "escolaridade",
        "grau de instrução",
        "telefone",
        "e-mail",
        "deficiência",
        "PcD",
        "nome social"
      ],
      "passos": [
        "Acesse o menu **RH › Funcionários** e abra o funcionário.",
        "Primeiro altere a ficha do funcionário em **Recursos Humanos › Funcionários** (endereço, estado civil, escolaridade, dependentes, deficiência, telefone ou e-mail). O eSocial recebe os dados pessoais inteiros como estão na ficha.",
        "No cartão **Trabalhadores** do eSocial, clique em **Dados pessoais (S-2205)** na linha do funcionário.",
        "Informe a **Data da alteração** (o dia em que o dado mudou de verdade, como o dia da mudança ou do casamento) e clique em **Conferir**. A tela mostra **o que mudou** desde o último envio aceito.",
        "Se não houver nada impedindo, clique em **Gerar S-2205**. Depois clique em **Enviar** na barra do topo da tela e, na hora marcada, em **Consultar resultado**.",
        "💡 A lista de dependentes vai inteira: quem sair da ficha sai também do eSocial.",
        "⚠️ CPF e data de nascimento não mudam por aqui. Se a data de nascimento estiver errada, a tela avisa: é preciso corrigir a admissão.",
        "⚠️ O eSocial não aceita duas alterações de dados pessoais do mesmo funcionário com a mesma data, nem data mais de 180 dias à frente."
      ]
    },
    {
      "id": "rh-esocial-fim-6x1",
      "categoria": "rh",
      "titulo": "O que preciso mandar ao eSocial por causa do fim da escala 6x1?",
      "tags": [
        "6x1",
        "escala 6x1",
        "fim da 6x1",
        "jornada",
        "42 horas",
        "duas folgas",
        "DSR",
        "eSocial",
        "S-2206",
        "15/01/2027",
        "EC 141"
      ],
      "passos": [
        "Acesse o menu **RH › eSocial** e clique no cartão **Trabalhadores**.",
        "Desde 16/12/2026 a jornada passa a ter duas folgas por semana e no máximo 42 horas. Quem estava no eSocial com jornada de uma folga precisa de uma alteração de contrato (S-2206) até **15/01/2027**.",
        "No cartão **Trabalhadores** do eSocial, os funcionários nessa situação aparecem com um aviso em amarelo.",
        "Abra a ficha do funcionário e troque o **Tipo de jornada** por um dos tipos de duas folgas (ou 12x36, turno de revezamento ou demais tipos). Ajuste as **horas semanais** e a **descrição dos horários**.",
        "💡 Na descrição dos horários, durante a transição o eSocial aceita o texto: Horário de trabalho durante período de transição - EC 141/2026.",
        "No cartão **Trabalhadores**, clique em **Alteração (S-2206)**. A data já vem como **16/12/2026**. Clique em **Gerar S-2206** e envie.",
        "✅ Quem já estava com 12x36, turno de revezamento ou demais tipos de jornada e até 42 horas não precisa mandar nada."
      ]
    },
    {
      "id": "rh-esocial-afastamento",
      "categoria": "rh",
      "titulo": "Como envio um afastamento (atestado, licença) para o eSocial?",
      "tags": [
        "eSocial",
        "esocial",
        "S-2230",
        "afastamento",
        "atestado",
        "doença",
        "acidente de trabalho",
        "licença-maternidade",
        "licença-paternidade",
        "serviço militar",
        "INSS",
        "15 dias"
      ],
      "passos": [
        "Acesse o menu **RH › Afastamentos**.",
        "Lance o afastamento no RH, na ficha do funcionário › **Afastamentos**, com o tipo, o início e o fim.",
        "Em **RH › eSocial**, o cartão **Afastamentos** mostra os afastamentos de quem já tem a admissão aceita.",
        "Clique em **Gerar afastamento** (ou **Gerar início do afastamento**, se ainda não se sabe o fim). Depois clique em **Enviar** na barra do topo da tela e, na hora marcada, em **Consultar resultado**.",
        "Quando o funcionário voltar, registre a volta no RH e clique em **Gerar fim do afastamento**.",
        "💡 Doença de até 15 dias não precisa ir ao eSocial, a não ser que a mesma doença se repita em 60 dias e passe de 15 dias somando tudo. Preencha o **CID** para o sistema perceber a repetição.",
        "💡 Acidente de trabalho vai sempre, mesmo de um dia. Casamento, falecimento na família e doação de sangue não vão ao eSocial.",
        "⚠️ Licença-paternidade só tem código no eSocial a partir de 01/01/2027.",
        "⚠️ O eSocial não aceita afastamento com início no futuro, nem dois afastamentos abertos ao mesmo tempo."
      ]
    },
    {
      "id": "rh-esocial-exames",
      "categoria": "rh",
      "titulo": "Como envio o exame médico (ASO) para o eSocial?",
      "tags": [
        "eSocial",
        "esocial",
        "S-2220",
        "ASO",
        "exame",
        "exame admissional",
        "exame periódico",
        "exame demissional",
        "saúde do trabalhador",
        "monitoramento",
        "SST",
        "PCMSO",
        "corrigir exame",
        "retificação",
        "prazo"
      ],
      "passos": [
        "Acesse o menu **RH › Funcionários** e abra o funcionário.",
        "Lance o ASO na ficha do funcionário, aba **Exames (ASO)**. A admissão do funcionário (S-2200) precisa estar **aceita** no eSocial.",
        "Em **RH › eSocial**, no cartão **Exames (ASO)**, cada ASO aparece com o tipo, a data, o resultado e o **prazo**.",
        "Clique em **Gerar S-2220**. Depois clique em **Enviar** na barra do topo da tela e, na hora marcada, em **Consultar resultado**.",
        "⚠️ Prazo: até o dia **15 do mês seguinte** ao ASO. Quando o prazo passa, ele aparece em vermelho.",
        "💡 ASO já aceito com erro nos exames, no resultado ou no médico? Corrija na ficha com **Alterar**. No eSocial ele aparece como **Alterado no RH — corrigir**: clique em **Corrigir S-2220** e envie.",
        "⚠️ ASO com data anterior ao início da empresa no eSocial não é enviado: o eSocial não recebe.",
        "💡 Se a empresa tem PCMSO, informe uma vez o **Médico coordenador do PCMSO** (nome, CRM, UF e, se quiser, CPF) no cartão **Empresa** do eSocial: ele vai junto em todos os exames enviados depois. É opcional.",
        "⚠️ Por enquanto tudo vai para o ambiente de testes do eSocial."
      ]
    },
    {
      "id": "rh-esocial-socio",
      "categoria": "rh",
      "titulo": "Como envio o sócio e o pró-labore para o eSocial?",
      "tags": [
        "eSocial",
        "esocial",
        "S-2300",
        "sócio",
        "socio",
        "pró-labore",
        "pro-labore",
        "prolabore",
        "categoria 723",
        "contribuinte individual",
        "TSVE",
        "folha do sócio",
        "S-1200",
        "S-1210"
      ],
      "passos": [
        "Acesse o menu **RH › Funcionários**.",
        "Cadastre o sócio na ficha com o **Tipo de vínculo** **Sócio (pró-labore)**, com os dados pessoais completos, o cargo e o CBO.",
        "Em **RH › eSocial**, no cartão **Tabelas e rubricas**, clique em **Gerar tabelas** e envie: a rubrica **1300 (pró-labore)** precisa estar aceita antes da primeira folha.",
        "No cartão **Sócios** do eSocial, clique em **Gerar S-2300**. Depois clique em **Enviar** na barra do topo da tela e, na hora marcada, em **Consultar resultado**.",
        "⚠️ Se aparecer **Falta na ficha**, complete o que está listado na ficha do sócio e volte.",
        "✅ Com o S-2300 aceito, o sócio aparece na **folha do mês**: clique em **Ver e gerar** como num empregado. Vão o pró-labore, o INSS de 11% e o IRRF, na categoria 723.",
        "Depois informe o pagamento em **Pagamentos** (S-1210) e feche o mês normalmente.",
        "💡 Para o sócio, o eSocial exige o S-2300 antes de qualquer pró-labore (categoria 723).",
        "💡 Quando o sócio sair, marque **Desligado** com a data na aba **Situação** da ficha. No eSocial aparece **Gerar saída (S-2399)**. O pró-labore do último mês vai normalmente na folha do mês.",
        "⚠️ Por enquanto tudo vai para o ambiente de testes do eSocial."
      ]
    },
    {
      "id": "rh-esocial-excluir-evento",
      "categoria": "rh",
      "titulo": "Como excluo no eSocial um evento enviado por engano?",
      "tags": [
        "eSocial",
        "esocial",
        "S-3000",
        "excluir",
        "exclusão",
        "apagar evento",
        "evento errado",
        "cancelar envio",
        "desfazer",
        "folha enviada por engano"
      ],
      "passos": [
        "Acesse o menu **RH › eSocial** e clique no cartão **Envios e retornos**.",
        "Na lista de eventos, clique em **Detalhes** no evento **aceito** que quer excluir.",
        "Clique em **Excluir no eSocial (S-3000)** e confirme em **Sim, gerar S-3000**.",
        "Depois clique em **Enviar** na barra do topo da tela e, na hora marcada, em **Consultar resultado**.",
        "✅ Com a exclusão aceita, o evento deixa de valer: o item volta a aparecer como não enviado e pode ser gerado de novo, se precisar.",
        "⚠️ Folha (S-1200) com pagamento (S-1210) aceito: exclua ou corrija antes o pagamento. Mês fechado: reabra antes.",
        "⚠️ Evento corrigido depois (retificação): exclua a versão mais nova.",
        "💡 Para só corrigir valores, prefira **Corrigir** (retificação): a exclusão é para o que foi enviado por engano."
      ]
    },
    {
      "id": "rh-esocial-folha-mes",
      "categoria": "rh",
      "titulo": "Como envio a folha do mês para o eSocial?",
      "tags": [
        "eSocial",
        "esocial",
        "S-1200",
        "folha",
        "folha de pagamento",
        "remuneração",
        "holerite",
        "competência",
        "rubrica",
        "DCTFWeb",
        "FGTS Digital",
        "corrigir folha",
        "retificação",
        "retificar"
      ],
      "passos": [
        "Acesse o menu **RH › Movimento do mês**.",
        "Lance o movimento do mês (faltas, horas extras, benefícios) em **RH › Movimento do mês**. A folha do eSocial usa o mesmo cálculo do holerite.",
        "Em **RH › eSocial**, clique no cartão **Folha do mês**. Escolha o mês com as setas.",
        "Na linha do funcionário, clique em **Ver e gerar**: aparecem as verbas com o código da rubrica, os totais, o líquido e as bases do INSS, FGTS e IRRF.",
        "Se não houver nada em vermelho, clique em **Gerar S-1200**. Depois clique em **Enviar** na barra do topo da tela e, na hora marcada, em **Consultar resultado**.",
        "💡 Rubrica que aparece como \"ainda não aceita\" precisa ir antes ao eSocial: no cartão **Tabelas e rubricas** do eSocial, clique em **Gerar tabelas** e envie.",
        "⚠️ Funcionário desligado no mês não tem folha: as verbas vão no desligamento (S-2299).",
        "💡 Férias entram sozinhas: no mês em que as férias são pagas (2 dias antes do início) aparece um quadro **Pagamento das férias** com o adiantamento, o abono, o 13º adiantado, o INSS e o IRRF do recibo. No mês do gozo, a folha mostra as **Férias** e o **1/3** dos dias do mês e o **Desconto do adiantamento de férias** no mesmo valor.",
        "💡 Antes da primeira folha com férias, clique em **Gerar tabelas** no cartão **Tabelas e rubricas** do eSocial e envie: as rubricas de férias precisam estar aceitas.",
        "💡 A **1ª parcela do 13º** registrada em **RH › 13º** (paga fora das férias) entra sozinha na folha do mês em que foi paga, num quadro próprio com a data do pagamento. Depois informe esse pagamento em **Pagamentos**.",
        "⚠️ Por enquanto tudo vai para o ambiente de testes do eSocial.",
        "💡 Folha já aceita com erro? Corrija o movimento ou a ficha, abra a folha do funcionário em **Ver e corrigir** e clique em **Corrigir S-1200**. O eSocial troca a folha inteira pela nova (se o mês estiver fechado, reabra antes; se o líquido mudou, corrija também o pagamento)."
      ]
    },
    {
      "id": "rh-esocial-pagamentos",
      "categoria": "rh",
      "titulo": "Como informo ao eSocial a data em que o salário foi pago?",
      "tags": [
        "eSocial",
        "esocial",
        "S-1210",
        "pagamento",
        "pagamentos",
        "data do pagamento",
        "salário pago",
        "líquido",
        "liquido",
        "rescisão paga",
        "IRRF",
        "imposto de renda",
        "DIRF",
        "dependentes",
        "5º dia útil",
        "quinto dia útil",
        "corrigir pagamento",
        "retificação",
        "retificar",
        "data errada",
        "pagamento esquecido"
      ],
      "passos": [
        "Acesse o menu **RH › eSocial** e clique no cartão **Pagamentos**.",
        "A folha do mês (S-1200) ou o desligamento (S-2299) do funcionário precisa estar **aceito** no eSocial.",
        "Em **RH › eSocial**, clique no cartão **Pagamentos**. Escolha com as setas o **mês em que o dinheiro foi pago**, que nem sempre é o mês da folha.",
        "💡 Exemplo: a folha de dezembro paga em 6 de janeiro é informada em **janeiro**. A folha paga dentro do próprio mês é informada no mesmo mês.",
        "Cada funcionário aparece com o que falta informar (**Folha** ou **Rescisão**), o **Líquido** e a **Data do pagamento** já sugerida. Confira e ajuste a data se precisar.",
        "Clique em **Gerar S-1210**. Depois clique em **Enviar** na barra do topo da tela e, na hora marcada, em **Consultar resultado**.",
        "⚠️ A data tem de ser dentro do mês escolhido, e o eSocial não aceita pagamento de mês futuro. Pode ser uma data mais adiante, desde que ainda seja no mês atual.",
        "⚠️ É um envio por funcionário por mês. Se esquecer um pagamento depois de gerar, use **Corrigir S-1210** (abaixo).",
        "💡 Desconto de plano de saúde ou de pensão alimentícia vai junto, mas o eSocial pede dados do benefício: no cadastro do funcionário, em **Benefícios**, preencha o **CNPJ da operadora** do plano (e o **Registro ANS**, se tiver) e o **CPF de quem recebe a pensão**.",
        "✅ Quando o IR do holerite usou a dedução dos dependentes, ela vai junto no pagamento, como pede a Receita.",
        "💡 Pagamento já aceito com data errada ou faltando um pagamento no mês? Abra o mês, troque a data, marque o que faltou (ou desmarque o que não foi pago) e clique em **Corrigir S-1210**. O eSocial troca o pagamento aceito pelo novo.",
        "⚠️ Se o mês já foi fechado (S-1299), reabra o mês antes de corrigir."
      ]
    },
    {
      "id": "rh-esocial-fechamento",
      "categoria": "rh",
      "titulo": "Como fecho o mês no eSocial?",
      "tags": [
        "eSocial",
        "esocial",
        "S-1299",
        "S-1298",
        "fechamento",
        "fechar o mês",
        "fechar folha",
        "reabrir",
        "reabertura",
        "DCTFWeb",
        "FGTS Digital",
        "sem movimento",
        "competência"
      ],
      "passos": [
        "Acesse o menu **RH › eSocial** e clique no cartão **Fechamento do mês**.",
        "Primeiro envie e deixe **aceitos** a folha (S-1200), os pagamentos (S-1210) e as rescisões do mês.",
        "Em **RH › eSocial**, clique no cartão **Fechamento do mês** e escolha o mês com as setas.",
        "Confira a lista **Eventos do mês**: tudo precisa estar como **aceito**. Se algo estiver na fila ou aguardando, envie e consulte antes.",
        "Leia os avisos em amarelo. Funcionário ativo sem folha no mês não impede o fechamento, mas para incluir a folha depois será preciso reabrir.",
        "Clique em **Fechar** e confirme em **Sim, gerar o S-1299**. Depois clique em **Enviar** na barra do topo da tela e, na hora marcada, em **Consultar resultado**.",
        "✅ Com o fechamento aceito, o mês aparece como **Fechado**. Na produção, é ele que leva o INSS e o IRRF para a DCTFWeb e libera a guia do FGTS Digital.",
        "⚠️ Com o mês fechado, folha, pagamento e desligamento daquele mês ficam travados. Para corrigir, clique em **Reabrir**, faça as correções e feche de novo.",
        "💡 Mês sem funcionário e sem pagamento também pode ser fechado (sem movimento). O eSocial só pede esse fechamento na primeira competência do ano em que isso acontece.",
        "⚠️ Prazo: até o dia 15 do mês seguinte."
      ]
    },
    {
      "id": "rh-codigo-cbo",
      "categoria": "rh",
      "titulo": "Como acho o código da profissão (CBO) do funcionário?",
      "tags": [
        "CBO",
        "código da profissão",
        "ocupação",
        "ocupacao",
        "cargo",
        "função",
        "profissão",
        "classificação brasileira de ocupações",
        "ministério do trabalho"
      ],
      "passos": [
        "Acesse o menu **RH › Funcionários**.",
        "Abra o funcionário e vá na aba **Contrato e pagamento**.",
        "No campo **Código da profissão (CBO)**, digite o nome da profissão, como **frentista**, **balconista** ou **auxiliar administrativo**. Também dá para digitar o código.",
        "Escolha na lista. Quando a busca acha por um nome alternativo, a linha de baixo mostra o nome oficial da CBO.",
        "✅ Embaixo do campo aparece o nome oficial da profissão, confirmando o código.",
        "💡 Se o **Cargo** estiver vazio, a escolha também preenche o cargo. Se o cargo já estiver preenchido, ao clicar no campo a busca começa pelo nome do cargo.",
        "⚠️ O seu contador confirma o CBO na hora do registro. Se ele usar outro código, é só trocar."
      ]
    },
    {
      "id": "vendas-inicio-cartoes",
      "categoria": "vendas",
      "titulo": "Onde encontro cada coisa em Vendas?",
      "tags": [
        "vendas",
        "início",
        "inicio",
        "cartões",
        "cartoes",
        "menu",
        "orçamento",
        "novo orçamento",
        "notas",
        "NF-e",
        "recusadas",
        "crédito",
        "importar lista",
        "cotação",
        "contratos",
        "faturar o mês",
        "rotas",
        "modo vendedor",
        "abas",
        "onde fica"
      ],
      "passos": [
        "Acesse o menu **Vendas**.",
        "No menu, clique em **Vendas**. Abre uma tela com um cartão para cada assunto: **Orçamentos e vendas**, **Novo orçamento**, **Notas fiscais de produto**, **Notas recusadas**, **Solicitações de crédito**, **Importar lista** e os demais que a sua empresa usa.",
        "💡 O cartão **Orçamentos e vendas** mostra quantas vendas o mês já tem e o total. **Notas recusadas** e notas não autorizadas aparecem em destaque quando existem.",
        "Clique no cartão para abrir o assunto. **Novo orçamento** já abre a tela para começar um orçamento.",
        "Para voltar aos cartões, clique em **← Vendas** no alto da tela ou no botão **Vendas** da faixa de módulos.",
        "💡 Cada pessoa vê só os cartões que o seu perfil permite, igual ao menu de antes."
      ]
    },
    {
      "id": "vendas-filtro-tipo-guardado",
      "categoria": "vendas",
      "titulo": "Como vejo só as vendas ou só os orçamentos?",
      "tags": [
        "filtro",
        "vendas",
        "orçamentos",
        "só vendas",
        "só orçamentos",
        "lista",
        "guardar filtro",
        "lembrar"
      ],
      "passos": [
        "Acesse o menu **Vendas › Orçamentos e vendas**.",
        "Na tela **Orçamentos / Vendas**, use o seletor ao lado da pesquisa: **Todos**, **Vendas** ou **Orçamentos**.",
        "✅ O sistema guarda os filtros (tipo, status, vendedor, mês e pesquisa) do jeito que você deixou. Ao sair e voltar para a tela, eles continuam iguais.",
        "💡 Cada tela guarda o seu: produtos e serviço não se misturam, e cada empresa e cada usuário tem os próprios filtros.",
        "Para voltar ao padrão (mês atual, tudo), clique no **x** ao lado do botão de atualizar."
      ]
    },
    {
      "id": "rh-movimento-do-mes",
      "categoria": "rh",
      "titulo": "Como lanço as faltas, horas extras e atestados do mês?",
      "tags": [
        "movimento",
        "mês",
        "folha",
        "falta",
        "atestado",
        "atraso",
        "hora extra",
        "HE",
        "comissão",
        "desconto",
        "ponto",
        "contador",
        "competência"
      ],
      "passos": [
        "No menu, abra **Recursos Humanos › Movimento do mês**. As setas ao lado do nome do mês trocam de mês.",
        "Clique no nome do funcionário para ver os lançamentos dele e em **Lançar para...** para incluir um novo. O botão **Lançamento**, no topo, também serve para qualquer funcionário.",
        "Escolha o **Tipo**: falta (dia inteiro ou meio dia), atestado (de um dia até outro, com a foto ou PDF anexado), atraso, hora extra 50% ou 100% (em horas, por exemplo **1:30**), comissão, desconto ou outro.",
        "A tabela soma tudo por funcionário: dias de falta e atestado, horas de atraso e de hora extra, e os valores.",
        "💡 Hora extra em domingo ou feriado costuma ser 100%. Na dúvida, pergunte ao seu contador.",
        "⚠️ A data precisa ser do mês que está aberto na tela. Lançamento de outro mês vai no movimento daquele mês."
      ]
    },
    {
      "id": "rh-movimento-colar-importar",
      "categoria": "rh",
      "titulo": "Posso colar a mensagem do WhatsApp ou importar uma planilha no movimento do mês?",
      "tags": [
        "colar",
        "whatsapp",
        "e-mail",
        "email",
        "planilha",
        "excel",
        "importar",
        "csv",
        "movimento",
        "lote",
        "mensagem"
      ],
      "passos": [
        "Abra **RH → Movimento do mês** e clique em **Colar ou importar**.",
        "**Colar do WhatsApp ou e-mail**: copie a conversa inteira e cole. Exemplos que o sistema entende: \"João faltou dias 5 e 6\", \"Maria atestado de 10 a 12\", \"Pedro 2h30 de hora extra dia 15\", \"adiantamento Carlos R$ 500 dia 20\", \"comissão Maria 350,00\".",
        "💡 A data e a hora das mensagens, as saudações e as assinaturas são ignoradas. Uma linha só com o nome (ex.: \"Pedro:\") vale para as linhas de baixo. Domingo, feriado ou 100% viram hora extra 100%.",
        "**Importar planilha**: Excel (.xlsx, .xls) ou .csv. Use **Baixar planilha modelo** para ver as colunas: Funcionário (ou Matrícula), Evento, Data, Até, Horas/Dias, Valor e Observação.",
        "Confira a prévia: dá para trocar o funcionário, o tipo, a data, as horas e o valor de cada item. Os itens em amarelo precisam de atenção (nome repetido, data de outro mês, falta o valor, lançamento igual já existe) e vêm desmarcados.",
        "Clique em **Lançar**. ✅ Se algum item tiver erro, nada é lançado e o sistema diz qual corrigir.",
        "⚠️ Benefícios (vale-transporte, refeição, planos) não entram por aqui: eles vêm da ficha do funcionário pelo botão **Trazer da ficha**."
      ]
    },
    {
      "id": "rh-abas-por-assunto",
      "categoria": "rh",
      "titulo": "Onde ficam as ações de férias, afastamento e rescisão no RH?",
      "tags": [
        "abas",
        "menu",
        "férias",
        "aviso",
        "recibo",
        "aviso com recibo",
        "afastamento",
        "rescisão",
        "atalhos",
        "onde fica"
      ],
      "passos": [
        "Acesse o menu **RH**.",
        "Clique em **RH** no menu: abre a tela com um cartão colorido para cada assunto, com o número que pede atenção agora (ex.: movimento atrasado, férias perto do limite, documentos pendentes).",
        "No topo de cada tela do RH há abas por assunto: **Funcionários**, **Movimento do mês**, **Férias**, **Afastamentos**, **Rescisão**, **Benefícios** e **Documentos da admissão**.",
        "Embaixo das abas ficam as ações daquele assunto. A mais usada fica em destaque, à esquerda.",
        "Quando a ação é de um funcionário (ex.: **Prévia do holerite**, **Programar férias**, **Novo afastamento**, **Prévia da rescisão**), escolha o nome ali mesmo e o sistema abre a tela certa.",
        "Em **Férias → Aviso com recibo de férias**: escolha o funcionário e clique nas férias; sai um PDF com o aviso e o recibo, para imprimir e colher as duas assinaturas de uma vez. **Aviso de férias** e **Recibo de férias** baixam cada um separado.",
        "💡 A aba **Afastamentos** mostra quem está afastado agora e o histórico da empresa; a aba **Rescisão** lista os funcionários para simular as verbas, sem desligar ninguém."
      ]
    },
    {
      "id": "rh-relatorios",
      "categoria": "rh",
      "titulo": "Quais relatórios o RH tem e como exporto para o Excel?",
      "tags": [
        "relatório",
        "relatorios",
        "quadro",
        "custo",
        "folha",
        "encargos",
        "horas extras",
        "faltas",
        "aniversariantes",
        "contratos",
        "excel",
        "planilha",
        "pdf",
        "imprimir"
      ],
      "passos": [
        "Acesse o menu **RH › Relatórios** e escolha o relatório.",
        "**Quadro de funcionários**: cargo, setor, admissão, tempo de casa, situação e salário do mês, com o total da folha. Marque **Incluir desligados** para ver o histórico.",
        "**Custo por funcionário**: salário, FGTS de 8%, provisão de férias + 1/3 (1/9 do salário), provisão do 13º (1/12) e o custo da empresa com benefícios. Em **INSS da empresa**, escolha Simples Nacional (anexos I, II, III e V não pagam) ou cerca de 27,8% para Simples anexo IV, Presumido e Real.",
        "**Faltas, atrasos e horas extras**: soma os lançamentos do movimento do mês por funcionário no período escolhido (até 24 meses).",
        "**Férias a vencer**, **Aniversariantes** (aniversário e tempo de empresa) e **Contratos vencendo** (experiência e prazo determinado).",
        "Em cada relatório, **Planilha** baixa um arquivo que o Excel abre e **PDF** baixa o relatório com o cabeçalho e o logo da empresa, pronto para imprimir.",
        "⚠️ O custo é uma estimativa para planejar: o valor exato dos encargos está na folha do contador."
      ]
    },
    {
      "id": "rh-adiantamento-financeiro",
      "categoria": "rh",
      "titulo": "Como o vale do funcionário vira conta a pagar no Financeiro?",
      "tags": [
        "adiantamento",
        "confirmar",
        "conta a pagar",
        "dia 20",
        "financeiro",
        "mês passado",
        "pagar funcionário",
        "produção restrita",
        "teste",
        "trocar funcionário do vale",
        "vale",
        "vale no funcionário errado"
      ],
      "passos": [
        "Acesse o menu **RH › Movimento do mês**.",
        "Quem tem **Recebe adiantamento todo mês** marcado na ficha já aparece com o vale lançado ao abrir o **Movimento do mês** atual, com o valor e o dia da ficha.",
        "Confira os valores. Para mudar, clique no funcionário e no lápis do vale.",
        "Clique em **Confirmar e lançar no Financeiro**, na faixa azul. Cada vale vira uma conta a pagar no nome do funcionário, vencendo no dia do vale.",
        "✅ Se você mudar o valor ou a data do vale depois, a conta a pagar acompanha. Se excluir o vale, a conta é cancelada.",
        "⚠️ Depois que o vale é pago no Financeiro, ele não muda mais pelo RH. Para desfazer, estorne o pagamento no Financeiro.",
        "💡 Contratou alguém no meio do mês, ou está lançando um mês que já passou? Clique em **Trazer da ficha (vales e benefícios)**: fora do mês atual, os vales não entram sozinhos.",
        "⚠️ Enquanto o eSocial da empresa estiver em **produção restrita** (fase de testes), o vale fica só no RH e não vira conta a pagar. Quando o eSocial passar para produção, a confirmação volta a aparecer.",
        "⚠️ Depois que o vale está no Financeiro, ele não pode ser passado para outro funcionário. Se lançou no funcionário errado, exclua o vale (a conta em aberto é cancelada) e lance de novo."
      ]
    },
    {
      "id": "rh-enviar-movimento-contador",
      "categoria": "rh",
      "titulo": "Como mando o movimento do mês para o meu contador?",
      "tags": [
        "enviar",
        "contador",
        "contabilidade",
        "escritório",
        "fechar o mês",
        "fechamento",
        "folha",
        "movimento",
        "e-mail",
        "PDF",
        "atestado"
      ],
      "passos": [
        "Abra **RH › Movimento do mês** no mês que terminou e confira os lançamentos de todos os funcionários.",
        "Na faixa de cima, clique em **Quem faz a folha**, escolha **Escritório de contabilidade** e informe o e-mail do escritório (dá para pôr mais de um, separados por vírgula). Se o escritório já acessa a sua empresa pelo sistema, o e-mail dele aparece como sugestão: é só clicar.",
        "Marque **Mandar junto os atestados e comprovantes** para os anexos irem no mesmo e-mail. Clique em **Salvar**.",
        "Clique em **Fechar e enviar ao contador**. O sistema fecha o mês, monta o PDF com o resumo de cada funcionário e manda o e-mail com os atestados anexados.",
        "✅ A faixa fica verde com a data, a hora e para quem foi. O seu contador também vê no painel dele que a sua empresa já mandou.",
        "💡 Antes de enviar, clique em **Baixar prévia (PDF)** para ver exatamente o que o contador vai receber.",
        "💡 Se o contador responder o e-mail, a resposta vai direto para quem enviou.",
        "⚠️ Vale sem valor impede o fechamento: informe o valor ou exclua o lançamento."
      ]
    },
    {
      "id": "rh-reabrir-movimento",
      "categoria": "rh",
      "titulo": "Esqueci de lançar algo e o mês já foi fechado. E agora?",
      "tags": [
        "reabrir",
        "corrigir",
        "esqueci",
        "fechado",
        "enviado",
        "travado",
        "cadeado",
        "mudar lançamento",
        "reenviar"
      ],
      "passos": [
        "Abra **RH › Movimento do mês** no mês fechado e clique em **Reabrir**.",
        "Escreva o **Motivo da reabertura** (ex.: faltou a hora extra do dia 28) e clique em **Reabrir o mês**. O motivo fica registrado.",
        "Faça os ajustes nos lançamentos.",
        "Clique em **Fechar e enviar ao contador** de novo. O contador recebe o movimento completo, já corrigido.",
        "⚠️ Se o mês já tinha sido enviado, avise o seu contador: ele pode já ter começado a folha com o movimento anterior."
      ]
    },
    {
      "id": "rh-contabilidade-propria",
      "categoria": "rh",
      "titulo": "A minha empresa tem contabilidade própria. Como o RH entrega o movimento para ela?",
      "tags": [
        "contabilidade interna",
        "contador interno",
        "equipe própria",
        "departamento pessoal",
        "entregar",
        "conferir",
        "conferido",
        "devolver",
        "correção",
        "folha"
      ],
      "passos": [
        "Acesse o menu **RH › Movimento do mês**.",
        "Em **RH › Movimento do mês**, clique em **Quem faz a folha** e escolha **Contabilidade da própria empresa**. Clique em **Salvar**.",
        "Quando terminar os lançamentos do mês, o RH clica em **Fechar e entregar à contabilidade**. Não precisa de e-mail de fora.",
        "Os usuários com perfil **Contador** recebem um aviso por e-mail com o PDF e os atestados, e veem no **Início** que o movimento chegou.",
        "O contador abre o movimento, baixa o PDF e, depois de usar na folha, clica em **Marcar como conferido**.",
        "Se faltar algo, o contador clica em **Devolver para correção** e escreve o que precisa ajustar. O mês reabre para o RH, que corrige e entrega de novo.",
        "💡 O contador só consulta: ele não lança, não altera e não exclui lançamentos.",
        "⚠️ Sem nenhum usuário com perfil **Contador**, o movimento fica marcado como entregue, mas ninguém recebe o aviso. Cadastre em **Configurações › Usuários**."
      ]
    },
    {
      "id": "rh-painel-escritorio-folha",
      "categoria": "rh",
      "titulo": "Sou contador: como vejo quais clientes já mandaram o movimento da folha?",
      "tags": [
        "escritório",
        "contador",
        "painel",
        "folha do mês",
        "clientes",
        "quem enviou",
        "faltando",
        "movimento",
        "cobrar"
      ],
      "passos": [
        "Acesse o menu **Escritório › Folha dos clientes** (ou o **Início** do escritório).",
        "No **Início** do escritório, o bloco **Folha do mês** mostra quantos clientes já enviaram o movimento e quantos faltam.",
        "Até o dia 15 o bloco mostra o mês passado; depois do dia 15, o mês corrente.",
        "Na lista de quem falta, aparece se o cliente ainda está lançando (**em aberto**), se **fechou, falta enviar** ou se **reabriu**. Clique em **Entrar** para abrir a empresa dele.",
        "💡 Só entram na conta os clientes com o RH ligado e com funcionários cadastrados. Os demais aparecem como **sem RH no sistema**.",
        "Para ver todos os clientes numa tela, abra **Escritório › Folha dos clientes**: escolha o mês, veja quem enviou, quem fechou e quem ainda está lançando, e clique em **Baixar PDF** para pegar o movimento de cada empresa sem procurar no e-mail.",
        "💡 Não aparece o bloco? O administrador do escritório pode ligá-lo em **Personalizar painel**."
      ]
    },
    {
      "id": "rh-ferias",
      "categoria": "rh",
      "titulo": "Como marco as férias de um funcionário?",
      "tags": [
        "1/3",
        "13º",
        "abono",
        "afastamento INSS",
        "auxílio-doença",
        "aviso de férias",
        "dividir férias",
        "ferias",
        "férias",
        "férias em dobro",
        "perdeu férias",
        "período aquisitivo",
        "vender férias"
      ],
      "passos": [
        "Abra o funcionário em **RH › Funcionários**, clique em **Editar** e vá na aba **Férias**.",
        "A tela mostra cada período de 12 meses: o **direito** (até 30 dias, menos se houver muitas faltas lançadas no movimento), o **saldo** e o dia limite para começar as férias sem pagar em dobro.",
        "Clique em **Marcar férias**, escolha o período, o **primeiro dia** e os **dias de descanso**. Se o funcionário vender dias, informe em **Dias vendidos (abono)**, até 1/3.",
        "Marque **Adiantar a 1ª parcela do 13º junto** se ele pedir.",
        "💡 Dá para dividir em até 3 partes: uma com pelo menos 14 dias e as outras com pelo menos 5.",
        "⚠️ A lei não deixa as férias começarem nos 2 dias antes de feriado ou da folga semanal, e o funcionário precisa ser avisado com 30 dias. O sistema avisa ao salvar.",
        "✅ O pagamento (até 2 dias antes) e o aviso (30 dias antes) aparecem em **Prazos do DP** no Início, e as férias do mês vão no PDF para o contador.",
        "⚠️ Período vencido sem férias aparece em vermelho como **Prazo perdido (em dobro)**: marque o quanto antes e avise o contador.",
        "⚠️ Quem ficou mais de 6 meses afastado pelo INSS dentro de um período perde as férias daquele período, e o próximo período começa na volta ao trabalho. A aba **Férias** já mostra os períodos assim, e o sistema não deixa marcar férias no período perdido."
      ]
    },
    {
      "id": "rh-beneficios",
      "categoria": "rh",
      "titulo": "Como cadastro vale-transporte, vale-refeição, plano de saúde e outros descontos do funcionário?",
      "tags": [
        "benefício",
        "benefícios",
        "vale-transporte",
        "VT",
        "vale-refeição",
        "VR",
        "vale-alimentação",
        "VA",
        "plano de saúde",
        "plano odontológico",
        "seguro de vida",
        "pensão alimentícia",
        "consignado",
        "empréstimo",
        "desconto",
        "6%"
      ],
      "passos": [
        "Abra o funcionário em **RH › Funcionários**, clique em **Editar** e vá na aba **Benefícios**.",
        "Clique em **Benefício ou desconto** e escolha o **Tipo**.",
        "**Vale-transporte**: informe o valor das **passagens do dia** (ida + volta). Os dias do mês são os dias úteis (seg a sex, sem feriado) ou um número fixo, para quem trabalha aos sábados. O desconto já vem em **6% do salário**.",
        "**Vale-refeição / alimentação**: valor por dia trabalhado ou valor fixo no mês, com ou sem desconto do funcionário.",
        "**Plano de saúde / odonto**: a mensalidade, os **dependentes** que estão no plano e quanto é descontado do funcionário.",
        "**Pensão alimentícia**, **consignado** e **outro desconto fixo**: só o desconto. No consignado, informe a 1ª parcela e o total: ele para sozinho depois da última.",
        "✅ Todo mês os benefícios entram sozinhos no **Movimento do mês**, com o custo da empresa e o desconto do funcionário, e vão no PDF para o contador.",
        "💡 Pela lei, o desconto do vale-transporte é de até 6% do salário e nunca passa do valor do próprio vale: o sistema limita sozinho.",
        "💡 Mudou algo só neste mês (ex.: faltou 3 dias)? Ajuste o valor no lançamento do benefício no Movimento do mês.",
        "⚠️ Benefício incluído depois de o mês ser aberto, ou mês que já passou: clique em **Trazer da ficha (vales e benefícios)** no Movimento do mês. Só o mês atual recebe os benefícios sozinho."
      ]
    },
    {
      "id": "rh-adiantamento-vale",
      "categoria": "rh",
      "titulo": "Como marco que o funcionário recebe adiantamento (vale)?",
      "tags": [
        "adiantamento",
        "vale",
        "quinzena",
        "40%",
        "dia 20",
        "salário",
        "adiantar"
      ],
      "passos": [
        "Abra o funcionário em **Recursos Humanos › Funcionários** e vá na aba **Contrato e pagamento**.",
        "Em **Adiantamento (vale)**, marque **Recebe adiantamento todo mês**.",
        "Escolha a **Forma**: **Percentual do salário** (o mais comum é 40%) ou **Valor fixo**, e o **Dia do pagamento**.",
        "O sistema mostra quanto fica o adiantamento do mês. Clique em **Salvar**.",
        "⚠️ Para quem ganha por hora, use **Valor fixo**: o percentual precisa de um salário mensal."
      ]
    },
    {
      "id": "rh-documentos-admissao",
      "categoria": "rh",
      "titulo": "Como controlo os documentos que o funcionário entregou?",
      "tags": [
        "documentos",
        "admissão",
        "pendente",
        "entregue",
        "anexar",
        "ASO",
        "exame admissional",
        "CTPS",
        "carteira de trabalho",
        "comprovante",
        "checklist"
      ],
      "passos": [
        "Acesse o menu **RH › Documentos da admissão** (ou **RH › Funcionários**).",
        "Abra o funcionário e vá na aba **Documentos**.",
        "Para cada documento, escolha a **Situação**: **Pendente**, **Entregue** ou **Dispensado** (quando não se aplica, como a reservista para mulheres).",
        "Clique em **Anexar** para guardar o PDF ou a foto do documento (até 10 MB). Anexar já marca como entregue.",
        "No **Exame admissional (ASO)**, informe a **Validade**: a lista de funcionários avisa quando estiver vencendo.",
        "💡 Na lista de funcionários aparece quantos documentos obrigatórios faltam. Marque **Só com aviso** para ver só quem tem pendência."
      ]
    },
    {
      "id": "rh-lista-documentos-admissao",
      "categoria": "rh",
      "titulo": "Posso mudar a lista de documentos pedidos na admissão?",
      "tags": [
        "lista de documentos",
        "documentos da admissão",
        "obrigatório",
        "validade",
        "configurar",
        "personalizar",
        "novo documento"
      ],
      "passos": [
        "Sim. Abra **Recursos Humanos › Documentos da admissão**.",
        "Mude o nome ou a explicação, marque **Obrigatório** (entra na contagem de pendentes) e **Pede validade** (para documentos que vencem). Clique em **Salvar** na linha alterada.",
        "Para incluir um documento novo, preencha a última linha e clique em **Adicionar**.",
        "O ícone da lixeira tira o documento da lista. Quem já tinha esse documento registrado continua com ele guardado na ficha."
      ]
    },
    {
      "id": "rh-experiencia-vencendo",
      "categoria": "rh",
      "titulo": "Como sei quando a experiência de um funcionário vai vencer?",
      "tags": [
        "experiência",
        "contrato de experiência",
        "vencer",
        "prorrogar",
        "prorrogação",
        "45 dias",
        "90 dias",
        "efetivar"
      ],
      "passos": [
        "Acesse o menu **RH › Funcionários**.",
        "Na lista de **Recursos Humanos › Funcionários**, quem está em experiência mostra a etiqueta **Experiência vence em X dias**.",
        "A etiqueta fica laranja com 15 dias ou menos e vermelha com 5 dias ou menos.",
        "Na ficha, aba **Contrato e pagamento**, aparecem as datas do 1º período e da prorrogação.",
        "⚠️ Decida antes do vencimento se vai prorrogar, efetivar ou encerrar, e avise o seu contador.",
        "✅ Para efetivar, mude o **Tipo de contrato** para **Prazo indeterminado** e salve."
      ]
    },
    {
      "id": "rh-exames-aso",
      "categoria": "rh",
      "titulo": "Onde lanço o exame médico (ASO) do funcionário?",
      "tags": [
        "ASO",
        "aso",
        "exame",
        "exame admissional",
        "exame periódico",
        "exame demissional",
        "exame de retorno",
        "atestado de saúde ocupacional",
        "médico do trabalho",
        "clínica",
        "PCMSO",
        "NR-07",
        "NR 7",
        "CRM",
        "audiometria",
        "S-2220",
        "eSocial",
        "saúde ocupacional",
        "apto",
        "inapto"
      ],
      "passos": [
        "Abra o funcionário em **RH › Funcionários** e vá na aba **Exames (ASO)**.",
        "Clique em **Novo ASO** e copie do papel da clínica: o **Tipo do exame** (admissional, periódico, retorno ao trabalho, mudança de função ou demissional), a **Data do ASO** e o **Resultado** (apto ou inapto).",
        "Preencha o **Médico que assinou o ASO**, o **CRM** e a **UF do CRM**. No próximo ASO, o médico do anterior já vem preenchido.",
        "Em **Exames feitos**, digite parte do nome do exame (ex.: \"audiometria\", \"hemograma\", \"acuidade\") e escolha na lista: o código oficial do eSocial entra sozinho. A avaliação clínica (código 0295) já vem na primeira linha. Use **Mais um exame** para os outros.",
        "💡 Na audiometria, diga se é a **inicial** (a primeira, de referência) ou **sequencial** (as seguintes).",
        "Confira o **Próximo exame periódico**: o sistema sugere 12 meses depois do ASO. Use os atalhos **12 meses** ou **24 meses** conforme o PCMSO da empresa (anual para quem trabalha exposto a risco, a cada 2 anos para os demais).",
        "Clique em **Salvar** e depois em **Anexar ASO** para guardar o PDF ou a foto do atestado.",
        "✅ O ASO mais recente marca o documento do exame como entregue na aba **Documentos**, com a validade do próximo periódico. Quando estiver para vencer, o aviso aparece na lista de funcionários e no painel.",
        "⚠️ O admissional é um só e tem de ser o primeiro exame. Nenhum ASO pode ter data futura.",
        "⚠️ Resultado **inapto** quer dizer que a pessoa não pode trabalhar nessa função: fale com o médico do trabalho e com o contador antes de seguir.",
        "💡 Os exames lançados aqui vão ao eSocial (S-2220) pela tela **RH › eSocial**, no cartão **Exames (ASO)**.",
        "⚠️ Depois que o ASO vai ao eSocial, o tipo e a data não mudam mais, e ele não pode ser excluído por aqui. Exames, resultado e médico podem ser corrigidos com **Alterar**: a correção vai ao eSocial."
      ]
    },
    {
      "id": "rh-socio-pro-labore",
      "categoria": "rh",
      "titulo": "Como cadastro o sócio que recebe pró-labore?",
      "tags": [
        "pró-labore",
        "pro-labore",
        "prolabore",
        "sócio",
        "socio",
        "retirada",
        "dono",
        "administrador",
        "contribuinte individual",
        "INSS 11%",
        "recibo de pró-labore",
        "Simples",
        "Anexo IV"
      ],
      "passos": [
        "Acesse o menu **RH › Funcionários**.",
        "Em **RH › Funcionários**, clique em **Novo funcionário** e preencha os **Dados pessoais** do sócio, como de um empregado.",
        "Na aba **Contrato e pagamento**, em **Tipo de vínculo**, escolha **Sócio (pró-labore)**.",
        "Informe o **Início como sócio**, o **Cargo** (ex.: sócio administrador), o código da profissão (**CBO**) e o **Pró-labore mensal**.",
        "Salve. Na ficha do sócio somem as abas que não valem para ele: férias, benefícios, exames e crachá.",
        "Clique em **Prévia do pró-labore** para ver o mês: o **INSS de 11%** (até o teto), o **IRRF** e o líquido. Use **Baixar PDF** para o **Recibo de Pró-labore**.",
        "💡 Os dependentes cadastrados na aba **Dependentes** com \"deduz do IR\" entram no cálculo do IRRF. Se for melhor, o sistema usa o desconto simplificado.",
        "⚠️ Sócio não tem FGTS, 13º, férias nem rescisão, e não entra no movimento do mês nem no custo da folha.",
        "⚠️ Empresa do Simples no **Anexo IV** paga também 20% de INSS patronal sobre o pró-labore, fora do recibo. Nos Anexos I a III não há essa parte.",
        "💡 Para achar os sócios na lista de funcionários, use o filtro **Só sócios**.",
        "💡 Quando o sócio deixar de receber pró-labore, marque **Desligado** na aba **Situação**."
      ]
    },
    {
      "id": "rh-desligar-funcionario",
      "categoria": "rh",
      "titulo": "O funcionário saiu da empresa. O que faço no cadastro?",
      "tags": [
        "apagar funcionário",
        "corrigir matrícula",
        "demissão",
        "demitir",
        "desligado",
        "desligar",
        "excluir funcionário",
        "mudar CPF",
        "readmissão",
        "recontratar",
        "rescisão",
        "saiu",
        "voltou para a empresa"
      ],
      "passos": [
        "Acesse o menu **RH › Funcionários**.",
        "Abra o funcionário e vá na aba **Situação**.",
        "Escolha **Desligado**, informe a **Data do desligamento** e o **Motivo**, e clique em **Salvar**.",
        "✅ Se o funcionário tinha usuário no sistema, o acesso dele é desativado na data do desligamento: na hora, se a data for hoje ou já passou; ou automaticamente no dia, se for futura (ex.: aviso prévio).",
        "💡 Desligue em vez de excluir: o histórico e os documentos continuam guardados.",
        "💡 Se a pessoa voltar para a empresa, faça um cadastro novo com o mesmo CPF. No campo **Usuário do sistema** do cadastro novo, escolha o login dela: ele sai do cadastro antigo e passa para o novo. Depois reative o usuário em **Configurações › Usuários** (o sistema não reativa sozinho).",
        "⚠️ **Excluir** é só para cadastro feito por engano. Se o funcionário já tem exame, férias, afastamento, benefício, 13º, movimento do mês ou evento no eSocial, o sistema não deixa excluir e pede para marcar **Desligado**.",
        "⚠️ Depois que a admissão foi enviada ao eSocial, **CPF**, **matrícula** e **data de admissão** não podem ser mudados na ficha. Para corrigir, fale com o suporte pela Central de Ajuda.",
        "⚠️ Depois que o desligamento foi enviado ao eSocial, a ficha não volta para **Ativo** nem muda a **Data do desligamento**. A correção começa pela exclusão do desligamento no eSocial (**RH › eSocial › Envios e retornos**)."
      ]
    },
    {
      "id": "rh-ferias-quadro-geral",
      "categoria": "rh",
      "titulo": "Como vejo as férias de todos os funcionários de uma vez?",
      "tags": [
        "férias",
        "quadro de férias",
        "programação de férias",
        "escala de férias",
        "férias vencidas",
        "férias em dobro",
        "limite férias",
        "saldo de férias",
        "calendário"
      ],
      "passos": [
        "Acesse o menu **RH › Férias**.",
        "Os quadros do alto mostram quantos estão com **Prazo perdido**, **Perto do limite**, **Pode tirar** e **Em dia**. Clique num quadro para ver só essas pessoas.",
        "Na tabela, **Saldo** é quanto a pessoa já pode tirar e **Tirar até** é o último dia para começar as férias sem pagar em dobro.",
        "A linha do tempo de cada funcionário mostra o ano inteiro: as barras laranja são as férias marcadas, a linha escura é hoje e a linha vermelha é o limite para começar sem pagar em dobro. Use as setas ao lado do ano para ver outro ano.",
        "Para marcar as férias, clique no funcionário: abre um painel ali mesmo, com os períodos, o botão **Marcar férias** e os botões **Aviso** e **Recibo** de cada férias marcada.",
        "⚠️ **Prazo perdido** quer dizer que o limite já passou: as férias desse período são pagas em dobro (CLT art. 137). Marque o quanto antes.",
        "💡 O direito de cada período sai das faltas lançadas no **Movimento do mês**. Lance as faltas para o saldo ficar certo."
      ]
    },
    {
      "id": "rh-beneficios-quanto-comprar",
      "categoria": "rh",
      "titulo": "Quanto preciso comprar de vale-transporte e vale-refeição neste mês?",
      "tags": [
        "benefícios",
        "vale-transporte",
        "VT",
        "vale-refeição",
        "VR",
        "vale-alimentação",
        "VA",
        "compra de vale",
        "recarga",
        "total do mês",
        "operadora",
        "plano de saúde"
      ],
      "passos": [
        "Acesse o menu **RH › Benefícios**.",
        "Escolha o mês com as setas. O quadro **Quanto comprar** mostra o total de cada benefício e de cada operadora.",
        "Abaixo vem a lista por funcionário: valor do mês, desconto em folha e como foi calculado (dias úteis × valor do dia, por exemplo).",
        "💡 Para o total sair separado por operadora, escreva o nome dela na **Descrição** do benefício, na ficha do funcionário (ex.: \"Metrobus\", \"Alelo\").",
        "💡 Os dias úteis contam de segunda a sexta, sem feriado nacional. Se o funcionário trabalha em outra escala, informe os **dias no mês** no benefício.",
        "Para incluir ou mudar um benefício, clique no funcionário: abre a aba **Benefícios** da ficha.",
        "✅ Os mesmos valores vão para o **Movimento do mês** quando você clica em **Trazer da ficha**."
      ]
    },
    {
      "id": "rh-aviso-recibo-ferias",
      "categoria": "rh",
      "titulo": "Como imprimo o aviso e o recibo de férias para o funcionário assinar?",
      "tags": [
        "aviso de férias",
        "recibo de férias",
        "imprimir",
        "assinar",
        "ciente",
        "PDF",
        "30 dias",
        "pagamento de férias",
        "1/3",
        "abono"
      ],
      "passos": [
        "Acesse o menu **RH › Funcionários**.",
        "Abra o funcionário, clique em **Editar** e vá na aba **Férias**.",
        "Ao lado de cada férias marcada há os botões **Aviso** e **Recibo**. Clique para baixar o PDF.",
        "**Aviso**: entregue ao funcionário com pelo menos 30 dias de antecedência e peça para ele assinar e datar o **Ciente** (CLT art. 135). Guarde a via assinada.",
        "**Recibo**: traz as férias, o 1/3, os dias vendidos e o adiantamento do 13º calculados sobre o salário da ficha, com o INSS, o IRRF e o valor líquido estimados. Confira com o valor da folha do seu contador e colha a assinatura no pagamento.",
        "⚠️ Férias que começam depois do limite do período (12 meses depois do fim do período aquisitivo) são pagas em dobro (CLT art. 137): o recibo calcula a dobra e o aviso mostra o alerta.",
        "⚠️ O pagamento das férias tem que ser feito até 2 dias antes do início (CLT art. 145).",
        "⚠️ Médias de horas extras, comissões e adicionais não entram no cálculo do recibo: confira com o seu contador.",
        "💡 Se o aviso for gerado com menos de 30 dias do início, o PDF mostra um alerta."
      ]
    },
    {
      "id": "rh-contrato-experiencia-vale-transporte",
      "categoria": "rh",
      "titulo": "Como imprimo o contrato de experiência e a declaração do vale-transporte?",
      "tags": [
        "contrato de experiência",
        "contrato",
        "experiência",
        "prorrogação",
        "45 dias",
        "90 dias",
        "vale-transporte",
        "VT",
        "declaração",
        "opção",
        "admissão",
        "imprimir",
        "assinar"
      ],
      "passos": [
        "Acesse o menu **RH › Funcionários**.",
        "Em **RH › Funcionários**, clique no funcionário para abrir a ficha.",
        "No alto, clique em **Contrato de experiência** ou em **Declaração do vale-transporte**. O PDF é baixado pronto para imprimir.",
        "**Contrato de experiência**: sai com a função, o CBO, o salário, a jornada, o local e o prazo. Se a ficha tiver o 2º período, a última página é o **Termo de prorrogação**, para assinar quando a experiência for prorrogada.",
        "💡 O botão do contrato só aparece quando o **Tipo de contrato** da ficha é **Experiência**. A experiência soma no máximo 90 dias, com uma prorrogação só (CLT art. 445 e 451).",
        "**Declaração do vale-transporte**: o funcionário marca se **quer** ou **não quer** o vale, confere o endereço, completa as linhas e as viagens por dia e assina. Se ele já tem vale-transporte cadastrado na aba **Benefícios**, a operadora e o valor já vêm preenchidos.",
        "⚠️ Confira na ficha o salário, a jornada semanal e o endereço antes de imprimir: o documento sai com o que está cadastrado.",
        "✅ Guarde as vias assinadas e anexe o PDF escaneado na aba **Documentos** da ficha."
      ]
    },
    {
      "id": "rh-compra-beneficios-financeiro",
      "categoria": "rh",
      "titulo": "Como lanço a compra do vale-transporte e do vale-refeição no Financeiro?",
      "tags": [
        "compra de vale",
        "recarga",
        "vale-transporte",
        "VT",
        "vale-refeição",
        "VR",
        "operadora",
        "conta a pagar",
        "financeiro",
        "fornecedor",
        "benefícios",
        "teste",
        "produção restrita"
      ],
      "passos": [
        "Abra **RH › Benefícios** e escolha o mês com as setas.",
        "No quadro **Quanto comprar**, clique em **Lançar no Financeiro** no total que quer pagar (ex.: Vale-transporte · Metrobus).",
        "Escolha o **Fornecedor** (a operadora), confira o **Vencimento** e o **Valor da compra** e clique em **Criar conta a pagar**.",
        "✅ O cartão passa a mostrar **No Financeiro, a pagar**, com o valor, o fornecedor e o vencimento. Depois de pago no Financeiro, mostra **Pago**.",
        "💡 O valor vem calculado pelos dias úteis do mês. Ajuste se a operadora cobrar taxa ou se ficou saldo da recarga anterior.",
        "⚠️ A operadora precisa estar cadastrada em **Pessoas** com a marcação **Fornecedor**.",
        "⚠️ A mesma compra não é lançada duas vezes. Se precisar corrigir, cancele a conta a pagar no **Financeiro** e lance de novo aqui.",
        "💡 O botão só aparece quando o módulo **Financeiro** está liberado para a empresa.",
        "⚠️ Enquanto o eSocial da empresa estiver em **produção restrita** (fase de testes), a compra fica só no RH e o botão **Lançar no Financeiro** não aparece. Quando o eSocial passar para produção, ele volta."
      ]
    },
    {
      "id": "rh-previa-holerite",
      "categoria": "rh",
      "titulo": "Como vejo quanto o funcionário vai receber no mês?",
      "tags": [
        "holerite",
        "contracheque",
        "folha",
        "salário líquido",
        "INSS",
        "IRRF",
        "imposto de renda",
        "FGTS",
        "DSR",
        "hora extra",
        "prévia",
        "quanto vai receber",
        "recibo de pagamento",
        "imprimir holerite",
        "duas vias",
        "todos os funcionários"
      ],
      "passos": [
        "Abra o funcionário em **RH › Funcionários** e clique em **Prévia do holerite**.",
        "Escolha o mês com as setas. A prévia usa o salário da ficha e o que foi lançado no **Movimento do mês**: faltas, atrasos, horas extras, comissões, vale e benefícios.",
        "A tabela mostra os proventos, os descontos e o **Valor líquido**. Embaixo aparecem a base do INSS e do FGTS, a base do IRRF e o FGTS que a empresa deposita.",
        "💡 O IRRF já vem com a redução da Lei 15.270: quem ganha até R$ 5 mil por mês não paga, e de R$ 5 mil a R$ 7.350 paga menos.",
        "💡 O DSR (descanso semanal remunerado) sobre horas extras e comissões é calculado pelos domingos e feriados do mês.",
        "Clique em **Baixar PDF** para guardar ou mandar ao funcionário para conferência.",
        "💡 No mês das férias, a prévia paga só os dias trabalhados (os dias de férias saem no recibo de férias). O INSS do mês é calculado sobre o salário mais as férias, descontando o que já saiu no recibo.\", \"⚠️ É uma prévia: adicional noturno, insalubridade e regras da convenção coletiva não entram. A folha oficial continua sendo a do seu contador.",
        "⚠️ Sem salário na ficha (aba **Contrato e pagamento**) a prévia não é calculada.",
        "Para imprimir, clique em **Baixar PDF**: sai o **Recibo de Pagamento Mensal** em duas vias (empresa e funcionário), com o código de cada verba, as bases do INSS, FGTS e IRRF e o campo de assinatura.",
        "💡 Para imprimir de todos de uma vez, abra **RH › Movimento do mês** e clique em **Holerites do mês (PDF)**: um funcionário por folha."
      ]
    },
    {
      "id": "rh-afastamentos",
      "categoria": "rh",
      "titulo": "Como registro atestado longo, acidente de trabalho ou licença do funcionário?",
      "tags": [
        "CAT",
        "INSS",
        "S-2230",
        "acidente de trabalho",
        "afastado",
        "afastamento",
        "afastamento enviado",
        "atestado",
        "auxílio-doença",
        "casamento",
        "corrigir afastamento",
        "eSocial",
        "excluir afastamento",
        "falecimento",
        "gala",
        "licença-maternidade",
        "licença-paternidade",
        "nojo",
        "perícia"
      ],
      "passos": [
        "Abra o funcionário em **RH › Funcionários**, clique em **Editar** e vá na aba **Afastamentos**.",
        "Clique em **Novo afastamento**, escolha o **Tipo** e informe o **Primeiro dia afastado**.",
        "Informe o **Último dia previsto**. Nas licenças (maternidade, paternidade, casamento, falecimento) pode deixar em branco: o sistema completa pelos dias da lei.",
        "Quando o funcionário voltar, clique em **Registrar volta / alterar** e informe **Voltou a trabalhar em**.",
        "✅ Enquanto durar o afastamento, a ficha fica como **Afastado** e volta sozinha para **Ativo** no retorno. Os afastamentos do mês vão no PDF do **Movimento do mês** para o contador.",
        "💡 Na doença e no acidente de trabalho, a empresa paga os 15 primeiros dias e o INSS paga a partir do 16º. A tela mostra a conta.",
        "⚠️ Acidente de trabalho: a CAT tem que ser comunicada até o dia útil seguinte ao acidente. Depois da volta, o funcionário tem 12 meses de estabilidade.",
        "⚠️ Mais de 6 meses recebendo do INSS no mesmo período de férias faz o funcionário perder as férias daquele período (CLT art. 133). A aba **Férias** mostra isso, e o novo período começa na volta ao trabalho.",
        "💡 Atestado de 1 ou 2 dias continua sendo lançado no **Movimento do mês**, como **Atestado**.",
        "⚠️ Depois que o início do afastamento foi enviado ao eSocial, ele não pode ser excluído, e o **tipo** e o **primeiro dia** não mudam. O fim, a volta, o CID e a observação podem ser corrigidos. Se foi lançado por engano, fale com o suporte pela Central de Ajuda."
      ]
    },
    {
      "id": "rh-previa-rescisao",
      "categoria": "rh",
      "titulo": "Quanto vou pagar se desligar este funcionário?",
      "tags": [
        "rescisão",
        "demissão",
        "demitir",
        "dispensa",
        "justa causa",
        "pedido de demissão",
        "acordo",
        "aviso prévio",
        "aviso indenizado",
        "multa do FGTS",
        "40%",
        "verbas rescisórias",
        "acerto",
        "fim da experiência",
        "seguro-desemprego"
      ],
      "passos": [
        "Abra o funcionário em **RH › Funcionários** e clique em **Prévia da rescisão**.",
        "Escolha o **Tipo de desligamento**, o **Último dia de trabalho** e o **Aviso prévio** (trabalhado ou indenizado).",
        "Se tiver o extrato do FGTS, informe o **Saldo do FGTS** para a multa sair certa. Se a 1ª parcela do 13º já foi paga, informe em **1ª parcela do 13º já paga**.",
        "Clique em **Calcular**. Aparecem o aviso prévio (30 dias + 3 por ano de casa, até 90), o saldo de salário, o 13º, as férias com 1/3, os descontos e o **Valor líquido da rescisão**.",
        "💡 Aviso indenizado conta como tempo de serviço: o 13º e as férias são calculados até o fim do aviso.\", \"💡 Se o funcionário fez horas extras ou recebeu comissões, a média delas entra no 13º e nas férias, pelo que foi lançado no **Movimento do mês**.\", \"💡 Funciona também para quem recebe **por hora**: o sistema usa o valor da hora vezes as horas do mês pela jornada da ficha (44 horas por semana = 220 horas no mês).",
        "⚠️ O prazo para pagar e entregar os documentos é de 10 dias depois do término do contrato. A tela mostra a data.",
        "⚠️ Se aparecer aviso vermelho de estabilidade (acidente de trabalho ou gestante) ou de funcionário afastado, fale com o contador antes de desligar.",
        "Clique em **Baixar PDF** para guardar a simulação.",
        "💡 É só uma simulação: não desliga ninguém. Para desligar, use a aba **Situação** da ficha. O termo de rescisão oficial é do contador."
      ]
    },
    {
      "id": "rh-cracha",
      "categoria": "rh",
      "titulo": "Como faço o crachá do funcionário?",
      "tags": [
        "crachá",
        "cracha",
        "cartão",
        "cartao",
        "foto",
        "código de barras",
        "QR",
        "chip",
        "aproximação",
        "proximidade",
        "RFID",
        "relógio de ponto",
        "ponto",
        "catraca",
        "acesso",
        "nova via",
        "perdeu o crachá",
        "PVC"
      ],
      "passos": [
        "Abra o funcionário em **RH › Funcionários** e entre na aba **Crachá**.",
        "Clique em **Enviar foto** e escolha uma foto de rosto com fundo claro (JPG ou PNG).",
        "Clique em **Baixar crachá (PDF)**. O crachá sai no tamanho padrão (8,5 × 5,4 cm): na frente, logo, foto, nome e cargo; no verso, código de barras, QR e o **Número do crachá**.",
        "💡 Imprima em cartão PVC numa impressora de crachá ou leve o PDF a uma gráfica.",
        "Se a empresa usa crachá com chip (encostar para ler), digite em **Número do chip** o número que vem impresso no cartão e clique em **Salvar**.",
        "Para cadastrar todos no relógio de ponto ou na catraca, volte à lista de funcionários e clique em **Lista para ponto e catraca**. Sai uma planilha com matrícula, CPF, PIS, número do crachá e do chip.",
        "Para imprimir os crachás de todo mundo de uma vez, clique em **Crachás** na lista de funcionários.",
        "⚠️ Crachá perdido ou estragado: clique em **Crachá perdido: nova via**. O número muda; cadastre a lista nova no relógio e na catraca para o crachá antigo parar de funcionar.",
        "💡 O nome no crachá é o nome social, se estiver preenchido; senão, o primeiro e o último nome."
      ]
    },
    {
      "id": "rh-prazo-sem-novidade",
      "categoria": "rh",
      "titulo": "Até quando mando o movimento ao contador? E se o mês não teve novidade?",
      "tags": [
        "prazo",
        "lembrete",
        "atrasado",
        "sem novidade",
        "não teve novidade",
        "nada de novo",
        "folha",
        "contador",
        "movimento",
        "dia útil"
      ],
      "passos": [
        "Acesse o menu **RH › Movimento do mês**.",
        "Em **RH › Movimento do mês**, a faixa de cima mostra **Enviar até** com a data. Se passar sem enviar, fica vermelha: **Atrasado**.",
        "O prazo padrão é o **2º dia útil do mês seguinte**, porque o salário vence no 5º dia útil e o contador precisa calcular antes.",
        "Para mudar, clique em **Quem faz a folha** e escolha em **Mandar o movimento até o … dia útil**. Ali também liga ou desliga o **lembrete por e-mail** (1 dia antes e no dia do prazo).",
        "Mês sem faltas, atrasos, horas extras, comissões nem descontos? Clique em **Este mês não teve novidade** e confirme. O mês é fechado e o contador recebe o aviso para só calcular.",
        "💡 Vale e benefícios que vêm da ficha não contam como novidade: o botão aparece mesmo com eles.",
        "✅ Fica registrado quem enviou, quando e para quem. O contador vê no painel dele quem mandou, quem disse **sem novidade** e quem está atrasado."
      ]
    },
    {
      "id": "orcamento-mudar-ordem-itens",
      "categoria": "vendas",
      "titulo": "Como mudo a posição de um item no orçamento?",
      "tags": [
        "ordem",
        "posição",
        "mover item",
        "arrastar",
        "subir item",
        "descer item",
        "reordenar",
        "organizar itens",
        "orçamento"
      ],
      "passos": [
        "Acesse o menu **Vendas › Orçamentos e vendas** e abra o orçamento para editar.",
        "Abra o orçamento para editar e passe o mouse sobre a linha do item.",
        "À esquerda do nome aparece uma **alcinha** (seis pontinhos).",
        "Clique nela, segure e arraste a linha para cima ou para baixo. Uma linha colorida mostra onde o item vai ficar.",
        "Solte o botão e clique em **Salvar**.",
        "✅ A nova ordem vale para o PDF do orçamento, para a venda e para a nota fiscal.",
        "💡 Útil para deixar duas marcas da mesma peça uma ao lado da outra."
      ]
    },
    {
      "id": "nfse-emitida-em-outro-sistema",
      "categoria": "nfse",
      "titulo": "Emiti uma nota de serviço em outro sistema (portal nacional ou da prefeitura). Ela aparece aqui?",
      "tags": [
        "nota control",
        "outro sistema",
        "emissor da prefeitura",
        "emissor nacional",
        "portal nacional",
        "gov.br",
        "nota emitida fora",
        "importar nfs-e",
        "numeração",
        "dps",
        "conta a receber",
        "iss.net",
        "ligar à os",
        "vincular os"
      ],
      "passos": [
        "Acesse o menu **Serviços › Notas fiscais de serviço**.",
        "Sim. Várias vezes por dia, e também ao abrir **Notas fiscais de serviço**, o sistema busca as notas emitidas fora dele: no **portal nacional da NFS-e** (Emissor Nacional) e no sistema da prefeitura. Entram as do mês atual e do anterior.",
        "✅ Elas aparecem na lista com a origem **Outro sistema**, com o número, o cliente e os valores da nota oficial.",
        "✅ Cada nota autorizada gera a **conta a receber** no Financeiro, pelo valor líquido, com vencimento para daqui a 28 dias. Se não quiser, mude em **Configurações › Minha Empresa** a opção **Nota emitida fora do ERP gera conta a receber?** para **Não**.",
        "💡 Se a nota é de uma **ordem de serviço**, abra a nota e clique em **Ligar à OS**. Ela passa a aparecer na OS, a OS fica como faturada e, com a opção marcada, a conta a receber da OS vira a da nota — sem cobrar duas vezes.",
        "✅ Se o cliente ainda não tiver cadastro, ele é cadastrado com os dados da nota.",
        "💡 A numeração também acompanha: a linha **Última nota na prefeitura** mostra o último número usado e o próximo que o sistema vai usar. Rascunhos com número já usado lá fora são renumerados sozinhos.",
        "⚠️ Nota cancelada no outro sistema entra como **Cancelada**, sem conta a receber.",
        "⚠️ Se você já tinha lançado à mão no Financeiro a conta dessa nota, confira para não ficar em dobro."
      ]
    },
    {
      "id": "transporte-veiculos-motoristas",
      "categoria": "clientes",
      "titulo": "Como cadastro os caminhões e os motoristas?",
      "tags": [
        "transporte",
        "transportadora",
        "caminhão",
        "carreta",
        "cavalo",
        "reboque",
        "veículo de carga",
        "placa",
        "RENAVAM",
        "tara",
        "motorista",
        "CNH",
        "MDF-e",
        "CT-e",
        "RNTRC"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Veículos de carga** (ou **Cadastros › Motoristas**).",
        "O cadastro aparece para empresas com o módulo **Transporte de cargas** liberado.",
        "No menu, abra **Cadastros › Veículos de carga** e clique em **Novo veículo**.",
        "Escolha **Tração** (caminhão ou cavalo) ou **Reboque** (carreta) e preencha **Placa**, **UF**, **Tara** (peso vazio) e o **Tipo de carroceria**. Para tração, escolha o **Tipo de rodado**; para reboque, informe a **Capacidade (kg)**.",
        "Se o veículo é de autônomo ou de outra empresa, marque **O veículo é de terceiro** e preencha os dados do proprietário, com o **RNTRC** dele.",
        "Em **Cadastros › Motoristas**, cadastre nome, **CPF** e a **CNH** com a validade.",
        "💡 Na lista de motoristas, a CNH vencida aparece em vermelho e a que vence em até 30 dias em laranja.",
        "💡 O RNTRC da sua empresa fica em **Configurações › Minha Empresa**, na seção **Transporte de cargas**."
      ]
    },
    {
      "id": "cadastros-inicio-cartoes",
      "categoria": "clientes",
      "titulo": "Onde encontro cada cadastro?",
      "tags": [
        "cadastros",
        "cadastro",
        "início",
        "inicio",
        "cartões",
        "cartoes",
        "clientes",
        "fornecedores",
        "produtos",
        "serviços",
        "técnicos",
        "veículos",
        "centro de custo",
        "categorias",
        "abas",
        "onde fica"
      ],
      "passos": [
        "Acesse o menu **Cadastros**.",
        "No menu, clique em **Cadastros**. Abre uma tela com um cartão para cada cadastro: **Clientes**, **Fornecedores**, **Produtos**, **Serviços**, **Técnicos**, **Centros de custo** e os demais que a sua empresa usa.",
        "Clique no cartão para abrir o cadastro.",
        "Para voltar aos cartões, clique em **← Cadastros** no alto da tela ou na aba **Cadastros** do menu do topo.",
        "💡 Cada pessoa vê só os cadastros que o seu perfil permite, igual ao menu de antes."
      ]
    },
    {
      "id": "menu-onde-encontro-cadastros",
      "categoria": "clientes",
      "titulo": "Onde encontro o cadastro de clientes, produtos e transportadoras?",
      "tags": [
        "menu",
        "cadastros",
        "onde fica",
        "clientes",
        "produtos",
        "transportadoras",
        "categorias",
        "fornecedores",
        "não acho",
        "sumiu"
      ],
      "passos": [
        "Acesse o menu **Cadastros**.",
        "Todos os cadastros ficam no menu **Cadastros**, logo abaixo do Dashboard: **Clientes**, **Fornecedores**, **Transportadoras**, **Produtos**, **Categorias**, **Serviços** e os demais.",
        "O menu **Vendas** mostra só o que é venda: **Orçamentos / Vendas de produtos**, **Minhas Solicitações de Crédito**, **Notas fiscais de produto**, **Notas recusadas pelo cliente**, **Importar Lista** e **Cotação de Fornecedor**.",
        "Os orçamentos de serviço ficam no menu **Serviços** › **Orçamentos de serviço**, junto com as **Ordens de serviço** e as **Notas fiscais de serviço**.",
        "**Títulos** (contas a receber e a pagar) ficam no menu **Financeiro**.",
        "Regras de NCM, regras de CFOP e o cadastro do **Contador** ficam no menu **Fiscal**.",
        "**Links de WhatsApp** ficam em **Configurações**.",
        "💡 Cada pessoa vê só os itens do seu perfil e dos módulos contratados pela empresa."
      ]
    },
    {
      "id": "venda-prazo-livre-vencimento",
      "categoria": "vendas",
      "titulo": "Como coloco um prazo combinado com o cliente, como 20 dias, na venda?",
      "tags": [
        "prazo",
        "vencimento",
        "data de vencimento",
        "20 dias",
        "outro prazo",
        "condição de pagamento",
        "boleto",
        "a prazo",
        "dias"
      ],
      "passos": [
        "Acesse o menu **Vendas › Orçamentos e vendas** e abra a venda (ou o orçamento que vai virar venda).",
        "Ao gerar ou editar a venda (de produto ou de serviço), em **Condição** escolha **Outro prazo (dias ou data)**.",
        "Digite o prazo em **Prazo (dias)** — por exemplo **20** — e a data de **Vencimento** é calculada sozinha.",
        "💡 Se preferir, digite direto a data em **Vencimento**: a condição se ajusta sozinha para o número de dias até essa data.",
        "✅ O prazo combinado vai para o pedido, para a conta a receber, para o boleto e para a nota fiscal.",
        "💡 As opções prontas (15, 30, 60, 90 dias, parcelado) continuam disponíveis para o dia a dia."
      ]
    },
    {
      "id": "cliente-cep-obrigatorio",
      "categoria": "clientes",
      "titulo": "Por que o CEP é obrigatório no cadastro do cliente?",
      "tags": [
        "cep",
        "obrigatório",
        "endereço",
        "cidade",
        "codigo ibge",
        "ibge",
        "município",
        "nota recusada",
        "cadastro cliente",
        "fornecedor"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Clientes** e abra o cliente.",
        "No cadastro de cliente ou fornecedor, todo endereço precisa ter **CEP** com 8 números — igual ao **CPF/CNPJ**, o sistema não salva sem ele.",
        "Digite o **CEP** e clique na lupa ao lado: rua, bairro, cidade e UF são preenchidos sozinhos. Confira e corrija se algo vier errado.",
        "💡 Para cliente pessoa física não há consulta pelo CPF, por isso o CEP é o caminho mais rápido para completar o endereço.",
        "✅ O código do município que a NF-e e a NFS-e exigem é descoberto pelo sistema a partir do CEP e da cidade — não existe mais campo para digitar esse código.",
        "✅ Ao editar um cliente, só muda o que você alterou na tela. O restante do cadastro fica como estava.",
        "⚠️ Cadastros antigos sem CEP vão pedir o CEP na próxima vez em que forem editados."
      ]
    },
    {
      "id": "vendas-editar-excluir-financeiro",
      "categoria": "vendas",
      "titulo": "O que acontece com as contas a receber quando edito ou excluo uma venda?",
      "tags": [
        "editar venda",
        "alterar valor",
        "excluir venda",
        "apagar venda",
        "título",
        "contas a receber",
        "parcelas",
        "financeiro"
      ],
      "passos": [
        "Acesse o menu **Vendas › Orçamentos e vendas** e abra a venda.",
        "Ao **editar** uma venda e mudar os itens, desconto, frete, parcelas, vencimento ou cliente, a conta a receber dela é atualizada sozinha ao salvar.",
        "✅ Se nenhuma parcela foi recebida ainda, as parcelas são refeitas conforme o pagamento escolhido na venda.",
        "💡 Se alguma parcela já foi recebida, ela fica como está e a diferença é dividida entre as parcelas em aberto, mantendo os vencimentos.",
        "⚠️ Não dá para baixar o valor da venda para menos do que já foi recebido.",
        "⚠️ Parcela com **boleto emitido** não muda de valor: cancele o boleto em **Contas a Receber** antes de editar a venda.",
        "Ao **excluir** uma venda, a conta a receber dela é apagada junto. Se o cliente usou crédito na venda, o crédito volta para ele.",
        "⚠️ Venda com parcela já recebida ou com boleto ativo não pode ser excluída nem voltar para orçamento.",
        "✅ O **estoque** acompanha: ao editar, só a diferença de quantidade entra ou sai; ao excluir, volta o que a venda tinha baixado e o orçamento ou a OS de origem fica em aberto de novo.",
        "⚠️ Venda com **NF-e emitida** não pode ser excluída: cancele a NF-e primeiro."
      ]
    },
    {
      "id": "vendas-sinal-saldo-entrega",
      "categoria": "vendas",
      "titulo": "Como vender sob encomenda com sinal no pedido e o restante na entrega?",
      "tags": [
        "sinal",
        "entrada",
        "50%",
        "sob encomenda",
        "pedido",
        "prazo de entrega",
        "entrega em dias",
        "aguardando sinal",
        "capota",
        "fabricado",
        "dias úteis",
        "prazo de produção",
        "saldo na entrega"
      ],
      "passos": [
        "Acesse o menu **Vendas › Novo orçamento**.",
        "No orçamento, preencha **Sinal %** (ex: 50) e **Dias** (prazo para entregar depois que o cliente confirma) no campo **SINAL % / ENTREGA (DIAS)**.",
        "✅ O PDF do orçamento sai com \"50% no ato do pedido e 50% na entrega\" e \"Prazo de entrega: 15 dias após a confirmação do pedido\".",
        "Quando o cliente confirmar, clique em **Gerar Venda**. A condição **Sinal + saldo na entrega** já vem escolhida, com a **Entrega prevista** calculada pelo prazo.",
        "Escolha a **Forma de pagamento** usada no sinal (PIX, dinheiro, cartão...). Todas as formas continuam disponíveis.",
        "Se o cliente já pagou o sinal, deixe marcado **Sinal já recebido agora** — o sistema já dá baixa no sinal.",
        "⚠️ Se desmarcar, a venda aparece na lista como **Aguardando sinal** até a baixa do sinal em Contas a Receber.",
        "✅ No financeiro ficam 2 parcelas: o sinal (hoje) e o saldo, vencendo na data prevista de entrega.",
        "💡 Produto fabricado (com ficha técnica) pode ser vendido mesmo sem estoque: o estoque fica negativo, indicando quantas peças faltam produzir.",
        "⚠️ No item de produto fabricado, a coluna **Prazo de entrega** vem do **Prazo de produção (dias úteis)** da Ficha Técnica e fica travada no orçamento (ex: \"7 dias úteis\"). Sem prazo na ficha, sai \"A combinar\"."
      ]
    },
    {
      "id": "vendas-bandeja-servicos",
      "categoria": "vendas",
      "titulo": "Como adicionar vários serviços de uma vez no orçamento?",
      "tags": [
        "bandeja",
        "vários serviços",
        "adicionar serviços",
        "arrastar",
        "marcar",
        "orçamento",
        "mão de obra",
        "serviço"
      ],
      "passos": [
        "Acesse o menu **Serviços › Orçamentos de serviço** e abra (ou crie) o orçamento.",
        "Num **orçamento de serviço**, clique em **Bandeja de serviços**, ao lado do botão **+ Novo Item**. A bandeja não aparece no orçamento de produto.",
        "Abre um painel do lado direito com todos os serviços cadastrados. Use a **busca** ou as **categorias** para filtrar.",
        "Marque os serviços e clique em **Adicionar selecionados**, ou arraste um serviço para fora da bandeja, em cima do orçamento.",
        "💡 Se você adicionar um serviço que já está no orçamento, a quantidade dele aumenta em vez de criar uma linha repetida.",
        "💡 Na aba **Revisões** você adiciona todos os serviços de uma revisão de uma vez (ex: Revisão 500h). Se o campo **Modelo** do orçamento estiver preenchido, as revisões desse modelo aparecem primeiro.",
        "⚠️ As peças da revisão não entram no orçamento de serviço. Faça um orçamento de produto separado para elas.",
        "✅ Os serviços entram com o valor do cadastro. Para cobrar outro valor desse cliente, é só editar o item no orçamento."
      ]
    },
    {
      "id": "vendas-dashboard-vendedor",
      "categoria": "vendas",
      "titulo": "Como funciona o painel do Vendedor e o comparativo entre vendedores?",
      "tags": [
        "dashboard vendedor",
        "painel do vendedor",
        "comparativo de vendedores",
        "ranking de vendas",
        "carteira de clientes",
        "meu faturamento"
      ],
      "passos": [
        "Acesse o menu **Dashboard** com o usuário do vendedor.",
        "Quem tem o perfil **Vendedor** vê, ao entrar no sistema, um painel próprio — com as vendas e orçamentos apenas dele, nunca o faturamento total da empresa.",
        "O painel mostra vendas de hoje e do mês, quantidade de clientes na carteira, situação dos orçamentos (abertos, aprovados, perdidos) e o faturamento próprio dos últimos 12 meses em gráfico.",
        "💡 Administrador, Gerente e Financeiro podem comparar todos os vendedores: no Dashboard geral, use o botão de comparativo para ver vendas, orçamentos e carteira lado a lado, por mês.",
        "✅ \"Vendas fora da carteira\" no comparativo mostra quando um vendedor vendeu para um cliente que está na carteira de outro vendedor."
      ]
    },
    {
      "id": "clientes-historico",
      "categoria": "clientes",
      "titulo": "Como ver tudo que um cliente já comprou ou cotou?",
      "tags": [
        "histórico do cliente",
        "compras anteriores",
        "itens comprados",
        "orçamentos do cliente",
        "financeiro do cliente",
        "ficha do cliente"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Clientes** e abra o cliente.",
        "Na ficha do cliente (ou a partir de um orçamento, venda ou NF-e dele), clique no botão **Histórico**.",
        "A aba **Itens** lista tudo que o cliente já comprou ou cotou, com data, referência (venda ou orçamento) e valor — clique numa linha para abrir o documento de origem.",
        "A aba **Orçamentos** mostra todos os orçamentos do cliente, com status e o número da NF-e quando já foi emitida a partir de uma venda gerada.",
        "A aba **Financeiro** mostra os títulos (a receber/a pagar) do cliente — só aparece para quem tem permissão de ver o Financeiro (ver **Configurações → Permissões**).",
        "💡 Use o filtro de **Período** no topo para restringir o histórico a um mês/ano específico; o padrão é mostrar tudo."
      ]
    },
    {
      "id": "clientes-endereco-apelido-cnae",
      "categoria": "clientes",
      "titulo": "Como identificar endereços e o CNAE de uma empresa cliente?",
      "tags": [
        "apelido do endereço",
        "múltiplos endereços",
        "cnae",
        "cnae principal",
        "cnae secundário",
        "atividade econômica",
        "endereço de entrega"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Clientes** e abra o cliente.",
        "No cadastro do cliente, ao adicionar ou editar um endereço, preencha o campo **Apelido (opcional)** — por exemplo \"Filial Norte\" ou \"Clínica Esperança\" — para diferenciar endereços quando o cliente tem mais de um.",
        "💡 O apelido aparece no lugar do logradouro na lista de endereços, facilitando encontrar o endereço certo na hora de gerar uma venda ou orçamento.",
        "Para cliente Pessoa Jurídica, os campos **CNAE Principal** e **CNAEs Secundários** são preenchidos automaticamente ao buscar os dados pelo CNPJ.",
        "✅ Ambos os campos de CNAE podem ser editados livremente depois de preenchidos — úteis quando a atividade cadastrada na junta comercial está desatualizada."
      ]
    },
    {
      "id": "cte-credito-presumido-autonomo",
      "categoria": "compras",
      "titulo": "Como registro o crédito do frete de caminhoneiro autônomo?",
      "tags": [
        "CT-e",
        "frete",
        "autônomo",
        "caminhoneiro",
        "TAC",
        "MEI",
        "crédito presumido",
        "IBS",
        "CBS",
        "Nota Fiscal Fácil",
        "contra CT-e",
        "reforma tributária",
        "211110"
      ],
      "passos": [
        "Acesse o menu **Compras › Fretes recebidos (CT-e)**.",
        "Vale a partir de **2027** para empresa do regime regular que paga frete a **caminhoneiro autônomo** (pessoa física ou MEI).",
        "O autônomo emite o CT-e pelo aplicativo **Nota Fiscal Fácil**, da SEFAZ. O CT-e chega sozinho em **Compras › Fretes recebidos (CT-e)**.",
        "Abra o CT-e. Se ele foi emitido por autônomo e a sua empresa é quem paga o frete, aparece o quadro **Crédito presumido do frete de autônomo**.",
        "⚠️ Só registre depois de **pagar o frete inteiro** ao transportador.",
        "Clique em **Registrar crédito presumido**, confira o **Valor do frete pago**, marque a declaração de pagamento e clique em **Enviar à SEFAZ**.",
        "✅ Registrado, o quadro mostra a data, o valor e o protocolo da SEFAZ.",
        "💡 O percentual do crédito de 2027 ainda não foi publicado pelo governo; o registro leva o valor do frete, como permite a regra."
      ]
    },
    {
      "id": "compras-inicio-cartoes",
      "categoria": "compras",
      "titulo": "Onde encontro cada coisa em Compras?",
      "tags": [
        "compras",
        "início",
        "inicio",
        "cartões",
        "cartoes",
        "nota de compra",
        "XML",
        "importar",
        "entrada",
        "SEFAZ",
        "frete",
        "CT-e",
        "abas",
        "onde fica"
      ],
      "passos": [
        "Acesse o menu **Compras**.",
        "No menu, clique em **Compras**. Abre uma tela com os cartões **Notas de compra**, **Importar XML**, **Lançar compra** e **Fretes recebidos (CT-e)**.",
        "💡 **Notas de compra** fica em destaque quando há nota da SEFAZ esperando entrada. **Fretes recebidos** fica em destaque quando há frete para confirmar.",
        "Para voltar aos cartões, clique em **← Compras** no alto da tela ou no botão **Compras** da faixa de módulos."
      ]
    },
    {
      "id": "compras-reforma-tributaria-ibs-cbs",
      "categoria": "compras",
      "titulo": "Como funcionam os campos de IBS/CBS (Reforma Tributária) nas compras?",
      "tags": [
        "reforma tributária",
        "ibs",
        "cbs",
        "imposto seletivo",
        "reprocessar",
        "cst ibs cbs"
      ],
      "passos": [
        "Acesse o menu **Compras › Importar XML** (ou **Compras › Notas de compra**, para uma compra já lançada).",
        "Ao importar o XML de uma compra cujo fornecedor já emite na Reforma Tributária, os campos de **IBS**, **CBS** e **Imposto Seletivo** são preenchidos automaticamente na compra e nos itens.",
        "💡 Para uma compra antiga (importada antes desses campos existirem), abra a compra e clique no botão de reprocessar ao lado do XML — o sistema relê o XML já salvo e preenche os valores, sem mudar estoque ou financeiro.",
        "✅ Para atualizar várias compras de uma vez, use o botão **Reforma Tributária** na lista de Compras — ele reprocessa todas as compras que têm XML salvo mas ainda não têm esses campos preenchidos."
      ]
    },
    {
      "id": "fiscal-inicio-cartoes",
      "categoria": "nfe",
      "titulo": "Onde encontro cada coisa no Fiscal?",
      "tags": [
        "fiscal",
        "início",
        "inicio",
        "cartões",
        "cartoes",
        "menu",
        "Simples",
        "DAS",
        "apuração",
        "notas",
        "NF-e",
        "NFS-e",
        "CT-e",
        "frete",
        "NCM",
        "CFOP",
        "contador",
        "abas",
        "onde fica"
      ],
      "passos": [
        "Acesse o menu **Fiscal**.",
        "No menu, clique em **Fiscal**. Abre uma tela com um cartão para cada assunto: **Apuração do Simples**, **Revisão dos últimos 5 anos**, **Notas fiscais de produto**, **Notas fiscais de serviço**, **Fretes recebidos (CT-e)**, **Regras de NCM**, **Classificação da reforma**, **Conferência da reforma**, **Regras de CFOP** e **Contador** (aparecem só os que a sua empresa usa).",
        "💡 O cartão **Apuração do Simples** já mostra o valor do DAS do mês passado e o vencimento. **Fretes recebidos** fica em destaque quando tem frete para confirmar.",
        "Para voltar aos cartões, clique em **← Compras** no alto da tela ou no botão **Compras** da faixa de módulos.",
        "💡 As notas de produto também ficam em **Vendas**. As abas mostradas são as do caminho por onde você entrou."
      ]
    },
    {
      "id": "nfe-carta-correcao",
      "categoria": "nfe",
      "titulo": "Como faço uma Carta de Correção e mando para o cliente?",
      "tags": [
        "carta de correção",
        "carta de correcao",
        "cc-e",
        "cce",
        "corrigir nota",
        "nota autorizada",
        "erro na nota",
        "dacce",
        "xml da carta",
        "enviar carta",
        "inscrição estadual"
      ],
      "passos": [
        "Na lista de notas fiscais, clique em **Ações** na nota autorizada e escolha **Emitir carta de correção** (ou, no detalhe da nota, **Outras ações** > **Carta de correção**).",
        "Escreva o que está sendo corrigido (mínimo de 15 caracteres) e clique em **Enviar CC-e**.",
        "⚠️ A carta não pode mudar valores, impostos, quantidade, o cliente da nota nem a data de emissão. Nesses casos é preciso cancelar e emitir outra nota.",
        "✅ Quando aparecer **CC-e registrada**, o cliente recebe por e-mail o PDF da nota com a carta no final, mais o XML da carta e o da nota, com cópia para o e-mail da empresa.",
        "Depois da carta, o **download do DANFE** e o **Enviar por e-mail** da nota já saem com a carta mais recente no final do PDF — não precisa fazer nada diferente. No detalhe da nota, a seção **Cartas de Correção** mostra o histórico e o **XML** de cada carta.",
        "💡 Se fizer mais de uma carta na mesma nota, a mais recente vale: escreva nela todas as correções, não só a nova.",
        "💡 Carta que não aparece na lista (feita antes desta função existir)? Use **Consultar status no SEFAZ** no detalhe da nota: o sistema busca a carta na SEFAZ e ela passa a aparecer."
      ]
    },
    {
      "id": "nfe-corrigir-endereco-cliente-ibge",
      "categoria": "nfe",
      "titulo": "A nota foi recusada por falta de endereço, cidade ou Inscrição Estadual do cliente. Como corrijo?",
      "tags": [
        "codigo ibge",
        "ibge",
        "municipio",
        "cidade",
        "endereço",
        "bairro",
        "cep",
        "rejeitada",
        "recusada",
        "destinatario",
        "dados do cliente",
        "atualizar cadastro",
        "inscrição estadual",
        "ie",
        "produtor rural"
      ],
      "passos": [
        "Acesse o menu **Fiscal › Notas fiscais de produto** e abra a nota que deu o erro (ela fica como rascunho ou Rejeitada).",
        "**Opção 1 — corrigir só na nota:** na seção **Dados do Cliente**, preencha o campo que faltou (por exemplo **CEP**, **Cidade** ou **Bairro**) e clique em **Salvar rascunho**.",
        "**Opção 2 — corrigir no cadastro do cliente:** abra o cliente em outra aba, edite o endereço, preencha o campo que faltou e salve. Volte na nota e recarregue a página: os campos que estavam vazios na nota são completados sozinhos com o cadastro. Para trocar também o que já estava preenchido, clique em **Atualizar dados do cadastro**, em **Dados do Cliente**.",
        "✅ Ao transmitir, o sistema também completa sozinho, com o cadastro do cliente, o que ainda estiver vazio na nota (como a Inscrição Estadual).",
        "💡 A opção 2 é a melhor: o cadastro fica certo e as próximas notas desse cliente já saem corretas.",
        "💡 O código do município que a nota exige é encontrado pelo próprio sistema a partir do **CEP** e da **Cidade** — você não precisa digitar nenhum código.",
        "💡 Produtor rural (pessoa física) com Inscrição Estadual: no cadastro do cliente, adicione um **Estabelecimento** com a IE e a UF da fazenda. Ao clicar em **Atualizar dados do cadastro**, a nota passa a sair com essa IE.",
        "⚠️ Em nota gerada a partir de uma venda, o nome e o CPF/CNPJ do cliente não podem ser trocados na nota — só a Inscrição Estadual, o contato e o endereço.",
        "✅ Depois de corrigir, transmita a nota de novo."
      ]
    },
    {
      "id": "contador-envio-automatico",
      "categoria": "nfe",
      "titulo": "Como enviar as notas fiscais para o contador automaticamente todo mês?",
      "tags": [
        "contador",
        "contabilidade",
        "enviar notas para contador",
        "e-mail mensal",
        "xml",
        "danfe",
        "danfse",
        "nfe",
        "nfse"
      ],
      "passos": [
        "Acesse **Fiscal → Contador** no menu (dentro de Vendas ou Serviços, em Configurações).",
        "Preencha o **nome** e o **e-mail** do seu contador ou escritório de contabilidade.",
        "Escolha o **dia do mês** em que o envio deve acontecer (por exemplo, dia 5).",
        "Ative a chave **Envio mensal ativo** e clique em **Salvar Configuração**.",
        "✅ A partir daí, todo dia configurado o sistema busca sozinho as NF-e e NFS-e do mês anterior, monta um arquivo .zip com o **XML** e o **PDF** (DANFE/DANFSe) de cada uma e envia por e-mail para o contador. As notas canceladas vão numa pasta **Canceladas**.",
        "💡 Notas emitidas em ambiente de teste (homologação, sem valor fiscal) não vão no pacote.",
        "💡 Use o botão **Enviar agora (teste)** para disparar o envio na hora, sem esperar o dia configurado — útil para conferir se o e-mail está chegando certinho antes de deixar no automático.",
        "⚠️ Se nenhuma nota fiscal foi emitida no mês, o e-mail ainda é enviado, avisando que não houve notas no período."
      ]
    },
    {
      "id": "estoque-inicio-cartoes",
      "categoria": "produtos",
      "titulo": "Onde encontro cada coisa no Estoque?",
      "tags": [
        "estoque",
        "início",
        "inicio",
        "cartões",
        "cartoes",
        "inventário",
        "ajuste",
        "separação",
        "lotes",
        "locais",
        "promoções",
        "produção",
        "ordem de produção",
        "abas",
        "onde fica"
      ],
      "passos": [
        "Acesse o menu **Estoque**.",
        "No menu, clique em **Estoque**. Abre uma tela com um cartão para cada assunto: **Inventário / Ajuste**, **Produtos**, **Separação de pedidos**, **Controle de lotes**, **Locais de estoque**, **Promoções** e **Ordens de produção** (aparecem só os que a sua empresa usa).",
        "💡 **Separação de pedidos** fica em destaque quando há venda esperando para separar. **Promoções** e **Ordens de produção** mostram quantas estão ativas ou em aberto.",
        "Para voltar aos cartões, clique em **← Compras** no alto da tela ou no botão **Compras** da faixa de módulos."
      ]
    },
    {
      "id": "produtos-codigo-interno-aleatorio",
      "categoria": "produtos",
      "titulo": "Como o sistema cria o código interno do produto?",
      "tags": [
        "código interno",
        "codigo",
        "iniciais",
        "aleatório",
        "atualizar código",
        "código antigo",
        "etiqueta"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Produtos** e abra (ou crie) o produto.",
        "Se o campo **Código interno** ficar em branco, o sistema cria o código com as **iniciais da empresa** seguidas de 9 números aleatórios (ex.: KO482915307).",
        "O **Código original** do fabricante não faz mais parte do código interno.",
        "Produtos antigos, que ainda têm o final do código original no código interno, recebem o código novo quando você edita e salva qualquer campo deles.",
        "💡 Para trocar todos de uma vez, na lista de **Produtos** abra **Ações** e clique em **Atualizar códigos internos**. Só usuários administradores veem esse botão.",
        "✅ Só o **Código interno** muda: código original, preço, estoque e o restante do cadastro continuam iguais.",
        "⚠️ As etiquetas já impressas com o código antigo deixam de valer. Imprima as etiquetas de novo depois de atualizar.",
        "💡 Código interno digitado à mão não é trocado."
      ]
    },
    {
      "id": "produtos-novo",
      "categoria": "produtos",
      "titulo": "Como cadastrar um novo produto?",
      "tags": [
        "produto",
        "cadastrar",
        "código",
        "preço",
        "estoque",
        "ncm"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Produtos** e clique em **Novo Produto**.",
        "Preencha o **Nome** do produto e o **Código Interno** (código usado pela empresa).",
        "Selecione a **Categoria** do produto. Se não existir, cadastre a categoria antes (veja o artigo *Como criar uma categoria*).",
        "Informe o **Preço de Custo** e o **Preço de Venda**.",
        "Informe a **Quantidade Disponível** em estoque.",
        "Preencha o **NCM** (código fiscal de 8 dígitos). Esse campo é obrigatório para emitir Nota Fiscal.",
        "Se o produto tiver código de barras, informe no campo **EAN/Código de Barras**.",
        "Clique em **Salvar**. O produto já fica disponível para uso em orçamentos e vendas."
      ]
    },
    {
      "id": "produtos-clonar",
      "categoria": "produtos",
      "titulo": "Como cadastrar um produto parecido aproveitando outro (clonar)?",
      "tags": [
        "clonar",
        "copiar",
        "duplicar",
        "produto parecido",
        "outra marca",
        "código original",
        "código equivalente"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Produtos**.",
        "Na lista de **Produtos**, abra o menu do produto que serve de base e clique em **Clonar**.",
        "Ajuste o que for diferente: **Descrição**, **Código original**, **Código equivalente**, **Marca**, **Valor de custo** e **IPI**.",
        "💡 O resto (NCM, categoria, tributação, unidade) é copiado igual ao produto de origem.",
        "⚠️ Se mudar o **Código original**, o código de barras não é copiado, porque é outra peça.",
        "✅ O novo produto é criado com estoque zerado e um código interno próprio."
      ]
    },
    {
      "id": "producao-ordem-de-producao",
      "categoria": "produtos",
      "titulo": "Como produzir uma peça e dar entrada no estoque (ordem de produção)?",
      "tags": [
        "ordem de produção",
        "OP",
        "produção",
        "fabricar",
        "capota",
        "sob encomenda",
        "baixa de insumos",
        "consumo",
        "entrada no estoque",
        "aguardando sinal",
        "fábrica"
      ],
      "passos": [
        "Vá em **Estoque › Ordens de produção**.",
        "✅ Venda sob encomenda: quando uma venda deixa um produto fabricado com estoque negativo, a ordem é aberta sozinha, já ligada ao cliente e com a entrega prevista.",
        "Para produzir para estoque (sem pedido), clique em **Nova ordem**, escolha o produto e a quantidade. A tela mostra o material necessário e o que falta no estoque.",
        "⚠️ Ordem de venda com sinal ainda não pago aparece como **Aguardando sinal** e não pode ser iniciada — dê baixa no sinal em Contas a Receber para liberar.",
        "Abra a ordem e clique em **Iniciar produção** quando começar o trabalho.",
        "Ao terminar, clique em **Concluir**. Confira o **Consumo real** de cada material: se gastou mais (ou menos) que o previsto, corrija — é isso que sai do estoque.",
        "✅ Ao confirmar, o material sai do estoque e o produto pronto entra. A ordem mostra o custo real por unidade e a diferença entre previsto e consumido.",
        "💡 Dá para concluir mesmo com material faltando no sistema (o estoque do material fica negativo) — útil quando a compra ainda não foi lançada."
      ]
    },
    {
      "id": "produtos-ficha-tecnica",
      "categoria": "produtos",
      "titulo": "Como cadastrar a ficha técnica de um produto fabricado?",
      "tags": [
        "ficha tecnica",
        "bom",
        "insumo",
        "materia prima",
        "fabricacao",
        "producao",
        "perda de material",
        "mao de obra",
        "custo de fabricacao",
        "capota",
        "manufaturado"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Produtos** e abra (ou crie) o produto acabado.",
        "No cadastro do produto, escolha o **Formato** \"Ficha Técnica (Manufaturado)\" — use isso no produto acabado que sua empresa fabrica (ex: a capota pronta), não nos materiais que ela compra.",
        "Informe a **Perda de material (%)** na seção Ficha Técnica — o quanto costuma se perder de material no processo de fabricação (recorte, refugo). Ex: 15%.",
        "Preencha o **Prazo de produção (dias úteis)** — ex: 7. É esse prazo que aparece no orçamento para o produto; o vendedor não consegue mudar.",
        "💡 Cadastre também os materiais usados na fabricação (resina, fibra de vidro, catalisador, etc.) como produtos comuns, com formato **Simples**, cada um com seu **Preço de Custo** preenchido.",
        "Salve o produto manufaturado. Depois de salvo, role até a seção **Insumos (materiais)** e clique em **Adicionar insumo** para informar cada material e a quantidade usada por unidade fabricada.",
        "💡 Para lançar vários de uma vez, clique em **Bandeja de insumos**: marque os materiais, ajuste a quantidade de cada um e clique em **Adicionar selecionados** (ou arraste para fora da bandeja). Ela mostra só produtos com **Tipo de produto** Matéria Prima — se um insumo não aparecer, corrija o tipo no cadastro dele.",
        "⚠️ Insumo fica sempre com formato **Simples**. Se um produto já é insumo de alguma ficha, o sistema não deixa mudar o formato dele para **Manufaturado** e mostra em quais produtos (ex: capotas) ele está sendo usado.",
        "💡 Materiais que servem para várias peças (pincel, rolo, lixa, disco) entram com a fração usada. Ex: se um pincel dura 5 peças, informe **0,2**.",
        "💡 Se outro modelo usa quase os mesmos materiais, clique em **Copiar de outro modelo** na seção de insumos e depois só ajuste as quantidades.",
        "Na seção **Mão de obra**, clique em **Adicionar mão de obra** e escolha o profissional (ex: Pintor, Laminador). Se ainda não existir, clique em **+ Novo tipo** e diga se ele recebe **Por peça pronta** (empreitada) ou **Por hora**, e o valor.",
        "Quem recebe por peça: informe **1** peça por unidade fabricada. Quem recebe por hora: informe quantas horas gasta em cada unidade.",
        "⚠️ Profissional com salário fixo mensal não entra aqui: cadastre o salário como despesa fixa em **Custos de produção**.",
        "✅ Pronto! O sistema calcula sozinho o custo e o valor de venda do produto acabado, somando insumos (já com a perda), mão de obra e a parte das despesas fixas.",
        "⚠️ Em produto com Ficha Técnica os campos **Valor de custo** e **Custo adicional** ficam travados: o custo vem só da ficha. Para mudar o preço, ajuste insumos, perda, mão de obra ou as despesas fixas.",
        "O card **Capacidade de produção e custo** mostra quantas unidades dá para fabricar agora com o estoque atual de cada insumo, e qual insumo está limitando a produção.",
        "⚠️ Se o preço de algum insumo mudar (por exemplo, depois de uma nova compra), clique no ícone de atualizar no card de capacidade para recalcular o custo do produto acabado."
      ]
    },
    {
      "id": "produtos-custos-producao",
      "categoria": "produtos",
      "titulo": "Como colocar aluguel, energia e outras despesas fixas no custo de cada peça fabricada?",
      "tags": [
        "despesa fixa",
        "custo fixo",
        "rateio",
        "aluguel",
        "energia",
        "agua",
        "contador",
        "salario",
        "producao media",
        "custo de producao",
        "capota",
        "fabrica",
        "diluir custo"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Custos de produção**.",
        "Clique em **Adicionar despesa** e cadastre cada despesa fixa do mês com o valor mensal: aluguel, energia, água, contador e salários fixos.",
        "Em **Produção média (unidades/mês)**, informe quantas peças a fábrica faz por mês e clique em **Salvar**.",
        "⚠️ Use a média real dos últimos 3 meses (total produzido nos 3 meses ÷ 3), não um chute. Se a produção informada for maior que a real, o custo fica menor do que deveria.",
        "O sistema divide o total das despesas pela produção média e mostra a **Despesa fixa por unidade**. Ex: R$ 3.200 de despesas ÷ 12 peças = R$ 266,67 por peça.",
        "✅ Esse valor entra sozinho no custo e no preço de venda de todos os produtos com Ficha Técnica, e é recalculado sempre que você muda uma despesa ou a produção média.",
        "💡 Modelos que dão mais trabalho podem carregar uma parte maior: no cadastro do produto, seção Ficha Técnica, preencha **Peso no rateio das despesas fixas** (1 = parte igual, 1,5 = 50% a mais, 0,8 = 20% a menos).",
        "💡 Profissional pago por peça (empreitada) não entra aqui: ele fica na seção **Mão de obra** da ficha técnica de cada modelo."
      ]
    },
    {
      "id": "produtos-mao-de-obra-valor",
      "categoria": "produtos",
      "titulo": "Onde cadastro ou mudo o valor do pintor, laminador ou montador?",
      "tags": [
        "mão de obra",
        "mao de obra",
        "pintor",
        "laminador",
        "montador",
        "ajudante",
        "empreitada",
        "valor por peça",
        "valor hora",
        "profissional",
        "alterar valor",
        "editar",
        "ficha técnica",
        "capota"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Profissionais**. (Também dá para chegar pelo link **editar valores dos profissionais**, na seção Mão de obra do produto.)",
        "Para cadastrar um profissional novo, clique em **Novo profissional**, informe o **Nome do cargo/função**, escolha **Por peça pronta** ou **Por hora** e digite o valor.",
        "Para mudar um valor, clique no lápis (**Editar valor**) na linha do profissional, digite o novo valor e clique no ✓ para salvar.",
        "✅ O custo e o preço de venda de todas as peças que usam esse profissional na Ficha Técnica são recalculados na hora.",
        "💡 Para colocar o profissional numa peça, abra o produto, vá na seção **Ficha Técnica › Mão de obra** e clique em **Adicionar mão de obra**."
      ]
    },
    {
      "id": "produtos-fabricado-margem-frete",
      "categoria": "produtos",
      "titulo": "Mudei a margem de lucro ou o frete. O preço da peça fabricada muda sozinho?",
      "tags": [
        "margem",
        "margem de lucro",
        "frete",
        "frete padrão",
        "preço",
        "valor de venda",
        "recalcular",
        "capota",
        "fabricado",
        "ficha técnica",
        "configurações",
        "não mudou"
      ],
      "passos": [
        "Acesse o menu **Configurações › Minha Empresa** para ver a **Margem de lucro**.",
        "Peças com Ficha Técnica (fabricadas) usam sempre a **Margem de lucro** das **Configurações** da empresa.",
        "Ao salvar uma nova margem nas Configurações, o sistema recalcula na hora o preço de venda de todas as peças fabricadas.",
        "O **Frete (%)** da peça fabricada fica no cadastro dela, em **Dados financeiros**. Peça nova começa com 0%, porque o frete dos insumos já entra no custo deles. Preencha só se quiser reservar um valor para a entrega.",
        "✅ Também recalculam sozinhos: mudar a ficha técnica, o valor de um profissional (Estoque › Profissionais), as despesas fixas, a produção média ou o imposto (Estoque › Custos de produção).",
        "⚠️ Produtos comprados para revenda guardam a margem e o frete de quando foram cadastrados. Para aplicar a margem nova neles, use o botão **Recalcular preços** na lista de produtos.",
        "💡 Orçamentos já feitos mantêm o preço da época. Para usar o preço novo, inclua o item de novo no orçamento."
      ]
    },
    {
      "id": "produtos-imposto-venda",
      "categoria": "produtos",
      "titulo": "Como colocar o imposto das notas (DAS) no preço da peça fabricada?",
      "tags": [
        "imposto",
        "DAS",
        "simples nacional",
        "alíquota",
        "aliquota",
        "imposto sobre venda",
        "nota fiscal",
        "preço",
        "capota",
        "fábrica",
        "custo de produção",
        "tributo"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Custos de produção** e vá até o bloco **Imposto sobre a venda**.",
        "Em **Valor do DAS**, digite o valor da última guia do Simples que você pagou.",
        "Em **Faturamento do mês**, digite o total das notas emitidas no mês a que essa guia se refere.",
        "O sistema calcula a **Alíquota** sozinho. Ex.: DAS de R$ 1.800,00 ÷ faturamento de R$ 30.000,00 = 6%.",
        "💡 Se você já sabe o percentual (o contador informou), deixe os dois valores em branco e digite direto na **Alíquota**.",
        "Clique em **Salvar**: o preço de venda de todos os produtos com Ficha Técnica é recalculado com o imposto embutido.",
        "✅ O imposto é calculado sobre o **preço de venda**, não sobre o custo, igual ao DAS sobre o valor da nota. Com 6%, um preço de venda de R$ 1.000,00 passa a R$ 1.063,83, e 6% desse preço (R$ 63,83) pagam o imposto sem diminuir o seu lucro.",
        "⚠️ A alíquota do Simples muda conforme o faturamento dos últimos 12 meses. Atualize esse bloco sempre que chegar um DAS novo.",
        "💡 Para tirar o imposto do preço, apague os campos e clique em **Salvar**."
      ]
    },
    {
      "id": "produtos-servico",
      "categoria": "produtos",
      "titulo": "Como cadastrar um serviço no catálogo?",
      "tags": [
        "servico",
        "hora",
        "km",
        "kilometragem",
        "limpeza",
        "instalacao",
        "manutencao",
        "orçamento servico"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Produtos**.",
        "Clique em **+ Novo Produto**.",
        "No topo do formulário, clique no botão **🔧 Serviço** para mudar o tipo de cadastro.",
        "Preencha o **Nome do serviço** (ex: Hora trabalhada, Limpeza de bico injetor, Km rodado).",
        "Selecione a **Unidade** adequada: **HR** (hora), **KM** (quilômetro), **DIA** (diária), **SV** (serviço avulso).",
        "Informe o **Valor de custo interno** (opcional) e a **Margem de lucro** para calcular o valor de venda automaticamente.",
        "💡 Os campos de estoque, NCM, CEST e dimensões são ocultados automaticamente para serviços — não é necessário preencher.",
        "Clique em **Salvar**. O serviço aparecerá no catálogo com o badge **SERVIÇO** e poderá ser adicionado a orçamentos normalmente.",
        "✅ Na listagem de produtos, use o filtro **🔧 Serviços** para visualizar apenas os serviços cadastrados."
      ]
    },
    {
      "id": "produtos-categoria",
      "categoria": "produtos",
      "titulo": "Como criar uma categoria de produto ou de serviço?",
      "tags": [
        "categoria",
        "grupo",
        "organizar",
        "produto",
        "serviço",
        "servico",
        "excluir categoria",
        "nome repetido",
        "duplicada"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Categorias**.",
        "Clique em **Nova Categoria**.",
        "Em **Categoria de**, escolha **Produto** ou **Serviço**.",
        "Informe o **Nome** da categoria (ex: Filtros, Correias, Mão de obra, Deslocamento).",
        "Clique em **Salvar**.",
        "✅ As categorias de produto aparecem só no cadastro de produtos, e as de serviço só no cadastro de serviços.",
        "💡 Também dá para criar a categoria direto no cadastro do produto ou serviço, pela opção **Nova categoria** da lista. Ela já nasce do tipo certo.",
        "⚠️ Não é possível ter duas categorias com o mesmo nome no mesmo tipo. Use a que já existe.",
        "⚠️ Uma categoria que está sendo usada não pode ser excluída. Troque a categoria desses cadastros antes, ou apenas inative a categoria."
      ]
    },
    {
      "id": "produtos-preco",
      "categoria": "produtos",
      "titulo": "Como atualizar o preço de um produto?",
      "tags": [
        "preço",
        "atualizar",
        "custo",
        "venda",
        "editar"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Produtos**.",
        "Encontre o produto desejado (use a barra de pesquisa se necessário).",
        "Clique no produto e depois em **Editar** (ícone de lápis).",
        "Atualize o **Preço de Custo** e/ou o **Preço de Venda** nos campos correspondentes.",
        "Clique em **Salvar** para confirmar."
      ]
    },
    {
      "id": "produtos-estoque",
      "categoria": "produtos",
      "titulo": "Como ajustar a quantidade em estoque?",
      "tags": [
        "estoque",
        "quantidade",
        "ajuste",
        "inventário",
        "saldo"
      ],
      "passos": [
        "Acesse o menu **Estoque › Inventário / Ajuste** (ou **Cadastros › Produtos**, para um produto só).",
        "Para ajuste pontual de um produto: acesse **Produtos**, encontre o produto, clique em **Editar** e altere o campo **Quantidade Disponível**, depois salve.",
        "💡 Se você não mexer na **Quantidade Disponível**, salvar o cadastro não altera o estoque, mesmo que alguém tenha vendido o produto nesse meio tempo.",
        "Para ajuste em lote de vários produtos: acesse **Estoque → Inventário / Ajuste** no menu.",
        "Na tela de inventário, localize os produtos e informe a quantidade real contada.",
        "Confirme o ajuste. O sistema registra a diferença como entrada ou saída de estoque.",
        "⚠️ O estoque é descontado automaticamente ao confirmar uma venda e reposto automaticamente ao registrar uma compra ou devolução.",
        "⚠️ O ajuste em **Inventário / Ajuste** depende da sua permissão de **Movimentação de estoque**. Se aparecer aviso de acesso negado, fale com o administrador."
      ]
    },
    {
      "id": "clientes-novo",
      "categoria": "clientes",
      "titulo": "Como cadastrar um novo cliente?",
      "tags": [
        "cliente",
        "cadastrar",
        "cpf",
        "cnpj",
        "pessoa física",
        "pessoa jurídica",
        "endereço"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Clientes** e clique em **Novo Cliente**.",
        "Selecione o tipo: **Pessoa Física** (CPF) ou **Pessoa Jurídica** (CNPJ).",
        "Preencha o nome, CPF ou CNPJ e os dados de contato (telefone, e-mail).",
        "⚠️ O sistema confere os números do CPF e do CNPJ e não deixa salvar um documento inválido. O novo CNPJ com letras (ex: 12.ABC.345/01DE-35) também é aceito.",
        "Preencha o **Endereço** completo — necessário para emitir Nota Fiscal.",
        "Informe a **Inscrição Estadual** se o cliente for empresa contribuinte do ICMS.",
        "Clique em **Salvar**.",
        "✅ O cliente já estará disponível para ser selecionado em orçamentos e vendas.",
        "💡 Cadastrou como Pessoa Física e o cliente é uma empresa? Abra o cadastro, clique em **Editar**, troque o tipo para **Pessoa Jurídica**, preencha o CNPJ e a razão social e salve. Endereços, contatos, vendas e OS continuam ligados ao mesmo cliente."
      ]
    },
    {
      "id": "clientes-buscar",
      "categoria": "clientes",
      "titulo": "Como encontrar um cliente já cadastrado?",
      "tags": [
        "cliente",
        "buscar",
        "pesquisar",
        "procurar",
        "encontrar"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Clientes**.",
        "Use a barra de pesquisa no topo da lista para buscar por nome, CPF, CNPJ ou telefone.",
        "Clique no cliente desejado para ver os detalhes ou editar os dados."
      ]
    },
    {
      "id": "clientes-conceder-credito",
      "categoria": "clientes",
      "titulo": "Como dar um crédito ao cliente por devolução ou garantia?",
      "tags": [
        "crédito",
        "saldo de crédito",
        "vale-compra",
        "devolução",
        "garantia",
        "cortesia",
        "estorno",
        "abatimento"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Clientes**, abra o cliente e clique em **Histórico**.",
        "Abra o **Histórico do Cliente** e vá na aba **Crédito**.",
        "Na seção **Saldo de crédito (vale-compra)**, preencha o **Valor**, escolha o **Motivo** (devolução de mercadoria, garantia, cortesia comercial ou outro) e, se quiser, uma justificativa.",
        "Clique em **Conceder**. ✅ O crédito já fica disponível na hora, sem precisar de aprovação.",
        "💡 Esse saldo é diferente do **limite de crédito** (compra a prazo/fiado) — é um valor a favor do cliente, tipo um vale-compra.",
        "Para usar o crédito, gere uma venda normalmente a partir de um orçamento: na tela de **Gerar Venda**, se o cliente tiver saldo, aparece o campo **Crédito do cliente** na seção de valores — informe quanto quer abater e o total a receber é reduzido automaticamente.",
        "⚠️ Se a venda for cancelada/revertida para orçamento depois de usar o crédito, o valor volta automaticamente para o saldo do cliente."
      ]
    },
    {
      "id": "fornecedores-novo",
      "categoria": "fornecedores",
      "titulo": "Como cadastrar um fornecedor?",
      "tags": [
        "fornecedor",
        "cadastrar",
        "cnpj",
        "empresa"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Fornecedores** e clique em **Novo Fornecedor**.",
        "Preencha o nome, CNPJ e dados de contato.",
        "Informe o endereço completo.",
        "Clique em **Salvar**.",
        "✅ O fornecedor ficará disponível para vincular a compras e importações de lista de preços."
      ]
    },
    {
      "id": "fornecedores-lista-precos",
      "categoria": "fornecedores",
      "titulo": "Como importar a lista de preços de um fornecedor?",
      "tags": [
        "importar",
        "fornecedor",
        "lista",
        "preços",
        "planilha",
        "excel"
      ],
      "passos": [
        "No menu, acesse **Ferramentas → Importar Lista do Fornecedor** (ou **Importar Cotação**).",
        "Selecione o fornecedor na lista.",
        "Faça o upload do arquivo enviado pelo fornecedor (Excel ou PDF de alguns fornecedores suportados).",
        "O sistema lê os itens e apresenta uma pré-visualização com os produtos identificados.",
        "Revise os itens e confirme a importação.",
        "✅ Os preços e produtos são atualizados automaticamente no cadastro."
      ]
    },
    {
      "id": "orcamentos-codigo-exibido",
      "categoria": "vendas",
      "titulo": "Como escolher qual código da peça aparece no orçamento do cliente?",
      "tags": [
        "código",
        "código equivalente",
        "código original",
        "código interno",
        "referência",
        "part number",
        "orçamento",
        "trocar código"
      ],
      "passos": [
        "Acesse o menu **Vendas › Orçamentos e vendas** e abra o orçamento.",
        "Ao adicionar ou editar um item do orçamento, procure a faixa **Código no Orçamento**.",
        "Escolha **Código Interno** (o seu código), **Código Original** (o do fabricante) ou **Código Equivalente**.",
        "O código que vai aparecer para o cliente fica escrito ao lado dos botões.",
        "💡 A escolha vale para a tela, a impressão, o PDF enviado por e-mail e a venda gerada a partir do orçamento.",
        "⚠️ Se o botão estiver apagado, o produto não tem esse código no cadastro. Preencha o campo no cadastro do produto e escolha o produto de novo no item."
      ]
    },
    {
      "id": "orcamentos-novo",
      "categoria": "vendas",
      "titulo": "Como criar um novo orçamento?",
      "tags": [
        "orçamento",
        "criar",
        "novo",
        "cliente",
        "itens",
        "produtos",
        "serviço",
        "orçamento de serviço",
        "orçamento de produto",
        "misturar",
        "estoque",
        "saldo",
        "marca",
        "sem estoque",
        "disponível"
      ],
      "passos": [
        "Acesse o menu **Vendas › Novo orçamento** e escolha **Orçamento de produto** ou **Orçamento de serviço**.",
        "⚠️ Produtos e serviços não ficam no mesmo orçamento: o de produto vira NF-e e o de serviço vira NFS-e. Se o cliente precisa dos dois, faça um orçamento de cada.",
        "💡 Enquanto o orçamento ainda não tem itens, dá para trocar entre **Produto** e **Serviço** no alto da tela. Depois do primeiro item, o tipo fica fixo.",
        "Selecione o **Cliente**. Se ainda não estiver cadastrado, cadastre-o antes.",
        "Clique em **Adicionar Item** para incluir os itens do orçamento. A busca mostra só produtos ou só serviços, conforme o tipo do orçamento.",
        "💡 Na lista da busca (no **Adicionar Item** e na busca da tabela de itens), cada produto mostra a marca e o **Estoque** com a quantidade que tem: verde quando há saldo e vermelho quando é 0. Assim, quando a mesma peça existe em marcas diferentes, dá para escolher na hora a que tem no estoque.",
        "Para cada item: selecione o produto, informe a quantidade e confirme o preço.",
        "Aplique **desconto** se necessário (por item ou no total).",
        "Clique em **Salvar Orçamento**.",
        "Para enviar ao cliente: clique em **Enviar por E-mail** ou **Imprimir** (abre um PDF para impressão)."
      ]
    },
    {
      "id": "orcamentos-venda",
      "categoria": "vendas",
      "titulo": "Como transformar um orçamento em venda?",
      "tags": [
        "orçamento",
        "venda",
        "converter",
        "gerar",
        "confirmar"
      ],
      "passos": [
        "Acesse o menu **Vendas › Orçamentos e vendas** e abra o orçamento desejado.",
        "Clique em **Gerar Venda** (botão de ações).",
        "Confirme a forma de pagamento, condição (à vista ou a prazo) e a data de vencimento se for parcelado.",
        "Clique em **Confirmar Venda**.",
        "✅ O orçamento vira uma venda, o estoque é descontado automaticamente e o financeiro é gerado.",
        "A partir daí você pode emitir a **Nota Fiscal** diretamente pela venda."
      ]
    },
    {
      "id": "vendas-tipo-operacao",
      "categoria": "vendas",
      "titulo": "Como registrar comodato, consignação, demonstração ou bonificação?",
      "tags": [
        "comodato",
        "consignação",
        "demonstração",
        "bonificação",
        "remessa",
        "devolução",
        "empréstimo",
        "brinde",
        "doação",
        "tipo de operação",
        "cfop"
      ],
      "passos": [
        "Acesse o menu **Vendas › Orçamentos e vendas** e abra o orçamento ou a venda.",
        "Ao gerar a venda (ou criar uma venda avulsa), abra a seção **Informações fiscais** e escolha o **Tipo de Operação**.",
        "Use **Comodato** para empréstimo de equipamento, **Consignação** para mercadoria que fica com o cliente sem ser vendida ainda, **Demonstração** para levar o produto para o cliente testar, **Bonificação** para brinde/doação sem cobrança, ou **Simples Remessa** para outras saídas sem venda.",
        "Quando o item retornar, registre uma nova venda escolhendo o tipo **Retorno de Comodato**, **Devolução de Consignação**, **Retorno de Demonstração** ou **Devolução de Simples Remessa**, conforme o caso.",
        "⚠️ Essas operações não geram título financeiro (conta a receber) — só a **Venda normal** gera cobrança.",
        "💡 O CFOP de cada tipo de operação já vem preenchido automaticamente na Nota Fiscal. Para conferir ou ajustar os códigos, acesse **Fiscal → Regras de CFOP**.",
        "✅ O estoque é decrementado normalmente em todos os tipos — só o financeiro muda."
      ]
    },
    {
      "id": "contratos-cliente-novo",
      "categoria": "vendas",
      "titulo": "Como criar um contrato recorrente com um cliente?",
      "tags": [
        "contrato",
        "PMP",
        "plano de manutenção preventiva",
        "peças",
        "recorrente",
        "mensalidade",
        "cobrança automática",
        "equipamento"
      ],
      "passos": [
        "Acesse o menu **Vendas › Contratos**.",
        "Clique em **Novo Contrato**.",
        "Busque e selecione o **Cliente**.",
        "Escolha o **Tipo de Contrato**: Serviço (PMP de equipamento), Fornecimento de Peças, ou Peças + Serviço.",
        "Defina a **Periodicidade** (mensal, bimestral, trimestral, semestral ou anual) e o **Valor Recorrente**.",
        "Informe a **Data de Início** e, se o contrato tiver prazo definido, a **Data de Fim**.",
        "Salve o contrato.",
        "Se o contrato envolve manutenção de equipamento, adicione os **Equipamentos Cobertos** na aba correspondente.",
        "Se o contrato envolve peças, cadastre os **Itens Inclusos** (com cota por ciclo e/ou desconto) na aba correspondente.",
        "💡 A partir daqui, o sistema gera automaticamente a cobrança (título financeiro) de cada ciclo na data de vencimento — não é preciso lançar manualmente todo mês.",
        "⚠️ Se o cliente não pagar, o título vencido segue o fluxo normal do Financeiro (cobrança). Isso é diferente do contrato de assinatura do próprio sistema, onde a falta de pagamento bloqueia o acesso."
      ]
    },
    {
      "id": "orcamentos-email",
      "categoria": "vendas",
      "titulo": "Como enviar um orçamento por e-mail para o cliente?",
      "tags": [
        "orçamento",
        "email",
        "enviar",
        "pdf",
        "cliente"
      ],
      "passos": [
        "Acesse o menu **Vendas › Orçamentos e vendas** e abra o orçamento.",
        "Clique no botão **Ações** e selecione **Enviar por E-mail**.",
        "O sistema envia automaticamente um PDF do orçamento para o e-mail cadastrado do cliente.",
        "Você também recebe uma cópia no e-mail da empresa.",
        "⚠️ Se o cliente não tiver e-mail cadastrado, o botão ficará desabilitado. Cadastre o e-mail no perfil do cliente primeiro."
      ]
    },
    {
      "id": "orcamentos-clone",
      "categoria": "vendas",
      "titulo": "Como duplicar um orçamento existente?",
      "tags": [
        "duplicar",
        "clonar",
        "cópia",
        "orçamento"
      ],
      "passos": [
        "Acesse o menu **Vendas › Orçamentos e vendas** e encontre o orçamento que deseja duplicar.",
        "Clique em **Ações → Duplicar Orçamento**.",
        "O sistema cria uma cópia com os mesmos itens e cliente.",
        "Faça os ajustes necessários e salve."
      ]
    },
    {
      "id": "orcamentos-perdido",
      "categoria": "vendas",
      "titulo": "O que fazer quando um orçamento não fechou?",
      "tags": [
        "perdido",
        "cancelar",
        "orçamento",
        "não fechou",
        "motivo"
      ],
      "passos": [
        "Acesse o menu **Vendas › Orçamentos e vendas** e encontre o orçamento.",
        "Clique em **Ações → Marcar como Perdido**.",
        "Informe o motivo da perda (ex: 'cliente optou por concorrente', 'preço acima do esperado').",
        "Confirme. O orçamento fica marcado como perdido e não aparece mais na lista ativa.",
        "💡 Registrar o motivo ajuda a identificar padrões e melhorar as negociações futuras."
      ]
    },
    {
      "id": "vendas-nova",
      "categoria": "vendas",
      "titulo": "Como registrar uma venda diretamente sem orçamento?",
      "tags": [
        "venda",
        "nova",
        "direto",
        "sem orçamento"
      ],
      "passos": [
        "Acesse o menu **Vendas › Novo orçamento** e escolha **Venda**.",
        "💡 Se a ideia é só passar preço para o cliente, escolha **Orçamento** — ele pode virar venda depois.",
        "Selecione o cliente.",
        "Adicione os produtos clicando em **Adicionar Item**.",
        "Confirme a forma de pagamento e condição.",
        "Clique em **Confirmar Venda**.",
        "✅ O estoque é descontado e o financeiro é gerado automaticamente.",
        "⚠️ Se um produto não tiver estoque suficiente, a venda não é criada e o sistema mostra o produto e o saldo disponível. Serviços e produtos fabricados (com ficha técnica) não são bloqueados."
      ]
    },
    {
      "id": "vendas-bipar-codigo-barras",
      "categoria": "vendas",
      "titulo": "Como bipar o código de barras pra adicionar item mais rápido no orçamento/venda?",
      "tags": [
        "código de barras",
        "bipar",
        "scanner",
        "leitor",
        "EAN",
        "DUN-14",
        "caixa fechada",
        "câmera",
        "QR"
      ],
      "passos": [
        "Acesse o menu **Vendas › Novo orçamento** (ou abra uma venda).",
        "No orçamento ou na venda, use o campo **Bipar código de barras / QR** logo acima da busca de produto.",
        "Funciona com **leitor USB** (o leitor digita o código e aperta Enter sozinho), **digitação manual** (digite o código e aperte Enter) ou pela **câmera do celular/notebook** — clique no ícone de câmera ao lado do campo.",
        "O sistema busca o produto pelo código informado (EAN/código de barras cadastrado) e adiciona automaticamente o item na lista, sem precisar procurar pelo nome.",
        "💡 Se o código bipado for de uma **caixa fechada (DUN-14)**, o sistema reconhece e já lança a quantidade certa de unidades de uma vez — não precisa bipar unidade por unidade.",
        "⚠️ Se o produto não tiver o EAN/código de barras cadastrado, a bipagem não encontra o item — cadastre o código em **Produtos → editar produto → campo EAN/Código de Barras**."
      ]
    },
    {
      "id": "compras-nova",
      "categoria": "compras",
      "titulo": "Como registrar uma compra de mercadoria?",
      "tags": [
        "compra",
        "registrar",
        "fornecedor",
        "entrada",
        "estoque",
        "nota"
      ],
      "passos": [
        "No menu, clique em **Compras → Lançar compra**.",
        "Selecione o **Fornecedor**.",
        "Adicione os itens comprados (produto, quantidade e valor).",
        "Informe o número e a data da nota fiscal de compra.",
        "Clique em **Salvar**.",
        "✅ O estoque é atualizado automaticamente com as quantidades compradas."
      ]
    },
    {
      "id": "compras-xml",
      "categoria": "compras",
      "titulo": "Como importar uma nota fiscal de compra pelo arquivo XML?",
      "tags": [
        "importar",
        "xml",
        "nota",
        "compra",
        "fornecedor",
        "nfe",
        "vencimento",
        "duplicata",
        "conta a pagar",
        "forma de pagamento",
        "à vista",
        "a vista",
        "pix",
        "boleto",
        "dinheiro"
      ],
      "passos": [
        "Acesse o menu **Compras › Importar XML**.",
        "Clique em **Importar NF-e (XML)**.",
        "Selecione o arquivo XML da nota fiscal enviado pelo fornecedor.",
        "O sistema lê os dados e exibe os itens da nota para revisão.",
        "Revise e confirme. Os produtos e quantidades são importados automaticamente.",
        "⚠️ Se algum produto não for encontrado no cadastro, o sistema avisa para você vincular ou cadastrar.",
        "⚠️ O sistema só aceita nota **autorizada pela SEFAZ** e **destinada à sua empresa**. XML de outra empresa, nota emitida por você mesmo, nota de teste (homologação) ou arquivo sem o protocolo de autorização são recusados com o motivo na tela.",
        "💡 O vencimento da conta a pagar vem das duplicatas da nota. Se a nota não tiver duplicata, a conta vence na **data de emissão** da nota — se o fornecedor deu outro prazo, troque o **Vencimento (1ª parcela)** antes de confirmar.",
        "Na última etapa, confira a **Forma de pagamento** (PIX, boleto, dinheiro, cartão...). Ela já vem da nota, mas você pode trocar.",
        "✅ Mesmo à vista, a conta a pagar nasce **em aberto**, com a forma de pagamento escolhida. Quando pagar, dê a baixa no **Financeiro** — a forma já vem preenchida."
      ]
    },
    {
      "id": "compras-xml-varias-marcas",
      "categoria": "compras",
      "titulo": "O mesmo código da peça existe em várias marcas. Como escolher a certa na nota de compra?",
      "tags": [
        "marca",
        "multimarca",
        "várias marcas",
        "vincular",
        "produto repetido",
        "duplicado",
        "importar nota",
        "xml",
        "compra"
      ],
      "passos": [
        "Acesse o menu **Compras › Importar XML** e importe a nota normalmente.",
        "Quando o código da peça está cadastrado em mais de uma marca, o sistema tenta escolher sozinho: pela **última compra do mesmo fornecedor**, pelo **código de barras** da nota, pela **marca escrita na descrição** ou por um **orçamento ou venda recente** com uma das marcas.",
        "✅ Se conseguir, o item já vem vinculado e mostra o motivo da escolha. Se estiver errada, é só clicar no botão da marca certa logo abaixo.",
        "⚠️ Se não der para saber, o item aparece como **Escolher a marca…** com um botão para cada marca. Clique na marca que chegou na nota.",
        "Enquanto houver item sem marca escolhida, o botão **Continuar** fica bloqueado e o sistema avisa quantos faltam.",
        "💡 A escolha fica guardada: na próxima nota do mesmo fornecedor com o mesmo código, a marca já vem certa.",
        "💡 Só use **Criar novo produto** quando for mesmo uma marca nova que ainda não está cadastrada."
      ]
    },
    {
      "id": "financeiro-inicio-cartoes",
      "categoria": "financeiro",
      "titulo": "Onde encontro cada coisa no Financeiro?",
      "tags": [
        "financeiro",
        "início",
        "inicio",
        "cartões",
        "cartoes",
        "menu",
        "a receber",
        "a pagar",
        "boletos",
        "fluxo de caixa",
        "DRE",
        "resultado",
        "abas",
        "onde fica"
      ],
      "passos": [
        "Acesse o menu **Financeiro**.",
        "No menu, clique em **Financeiro**. Abre uma tela com um cartão para cada assunto: **A receber**, **A pagar**, **Todos os títulos**, **Boletos emitidos**, **Crédito de clientes**, **Régua de cobrança**, **Fluxo de caixa** e **Resultado (DRE)**.",
        "💡 Nos cartões **A receber** e **A pagar** aparece o que já venceu e o que vence hoje. Quando tem algo vencido, o número fica em destaque branco.",
        "Clique no cartão para abrir o assunto.",
        "Para voltar aos cartões, clique em **← Financeiro** no alto da tela ou no botão **Financeiro** da faixa de módulos."
      ]
    },
    {
      "id": "financeiro-receber",
      "categoria": "financeiro",
      "titulo": "Como ver o que tenho a receber?",
      "tags": [
        "receber",
        "financeiro",
        "contas",
        "títulos",
        "clientes",
        "pagamento"
      ],
      "passos": [
        "No menu, clique em **Financeiro → A receber**.",
        "A lista já abre só com as contas a receber do mês atual. Para ver outro mês, use as setas ao lado do período.",
        "Títulos vencidos aparecem destacados em vermelho.",
        "Use a busca para achar um cliente e os botões **Em aberto**, **Recebidos** e **Cancelados** para separar as contas."
      ]
    },
    {
      "id": "financeiro-baixar-receber",
      "categoria": "financeiro",
      "titulo": "Como registrar que um cliente pagou?",
      "tags": [
        "receber",
        "pago",
        "baixar",
        "quitar",
        "recebimento",
        "desconto",
        "acréscimo",
        "multa",
        "juros"
      ],
      "passos": [
        "Acesse **Financeiro → A receber**.",
        "Encontre o título do cliente e clique na linha para ver as parcelas.",
        "Na parcela, abra o menu **Ações** e escolha **Informar Recebimento**.",
        "Confira a data, a conta e a forma de pagamento.",
        "💡 Se combinou um abatimento, preencha **Desconto R$**. Se cobrou algo a mais, preencha **Acréscimo R$**. O total é recalculado na hora.",
        "✅ O título fica marcado como recebido e sai da lista de pendências."
      ]
    },
    {
      "id": "financeiro-pagar",
      "categoria": "financeiro",
      "titulo": "Como ver o que tenho a pagar?",
      "tags": [
        "pagar",
        "financeiro",
        "fornecedor",
        "contas",
        "vencimento"
      ],
      "passos": [
        "No menu, clique em **Financeiro → A pagar**.",
        "A lista já abre só com as contas a pagar do mês atual. Para ver outro mês, use as setas ao lado do período.",
        "Títulos vencidos aparecem em destaque.",
        "Use a busca para achar um fornecedor e os botões **Em aberto**, **Pagos** e **Cancelados** para separar as contas."
      ]
    },
    {
      "id": "financeiro-filtrar-abertos-pagos",
      "categoria": "financeiro",
      "titulo": "Como ver só as contas em aberto, pagas ou canceladas?",
      "tags": [
        "filtro",
        "em aberto",
        "pagos",
        "pagas",
        "recebidos",
        "quitados",
        "baixados",
        "pendentes",
        "situação",
        "receber",
        "pagar",
        "canceladas",
        "cancelados"
      ],
      "passos": [
        "Abra **Financeiro → A receber** ou **Contas a Pagar**.",
        "Escolha o mês (ou o período) no seletor de datas.",
        "Ao lado das abas **Todos / Receber / Pagar**, clique em **Em aberto** para ver só o que ainda falta pagar ou receber.",
        "Clique em **Pagos** (na aba Receber aparece **Recebidos**) para ver só o que já foi baixado no período.",
        "Clique em **Cancelados** para ver as contas canceladas no período. Elas não entram nos totais nem no **PDF**.",
        "💡 Um título com parcelas pagas e parcelas em aberto no mesmo período aparece nos dois filtros.",
        "💡 O botão **PDF** gera o relatório já com o filtro escolhido.",
        "✅ O filtro fica guardado: ao voltar para a tela, ele continua do jeito que você deixou."
      ]
    },
    {
      "id": "financeiro-lancamento-parcelado",
      "categoria": "financeiro",
      "titulo": "Como lançar uma despesa ou receita parcelada?",
      "tags": [
        "parcelas",
        "parcelado",
        "parcelar",
        "despesa",
        "receita",
        "lançar",
        "cartão",
        "prestação",
        "vezes",
        "mensal",
        "carnê",
        "aluguel",
        "energia",
        "fornecedor"
      ],
      "passos": [
        "Acesse o menu **Financeiro › Todos os títulos**.",
        "Em **Financeiro**, clique em **Lançar Despesa** (ou **Lançar Receita**).",
        "Escolha o **Fornecedor** (despesa) ou o **Cliente** (receita): digite o nome, o CNPJ ou o CPF.",
        "⚠️ Se não aparecer na lista, cadastre primeiro em **Cadastros › Fornecedores** ou **Cadastros › Clientes**. Vale também para aluguel, energia e internet: cadastre quem recebe o pagamento.",
        "Preencha a **Descrição** (até 50 letras), o **Valor** e a categoria.",
        "Em **Parcelas**, escolha em quantas vezes (de À vista até 48x).",
        "Informe o **Vencimento da 1ª parcela** e o **Intervalo**: todo mês no mesmo dia, a cada 30, 28 ou 15 dias, ou toda semana.",
        "Escolha se o valor digitado é **o total** (o sistema divide entre as parcelas) ou **o valor de cada parcela**.",
        "Confira a lista de parcelas que aparece logo abaixo, com datas e valores, e clique em **Salvar Lançamento**.",
        "💡 Se a divisão não der exata, o centavo que sobra vai para a 1ª parcela.",
        "💡 Vencimento no dia 31 cai no último dia dos meses mais curtos (ex.: 28 de fevereiro).",
        "✅ Cada parcela aparece no mês do seu vencimento e pode ser baixada separadamente."
      ]
    },
    {
      "id": "financeiro-baixar-pagar",
      "categoria": "financeiro",
      "titulo": "Como registrar que fiz um pagamento?",
      "tags": [
        "pagar",
        "baixar",
        "quitar",
        "pagamento",
        "fornecedor",
        "desconto",
        "acréscimo"
      ],
      "passos": [
        "Acesse **Financeiro → A pagar**.",
        "Encontre o título do fornecedor e clique na linha para ver as parcelas.",
        "Na parcela, abra o menu **Ações** e escolha **Informar Pagamento**.",
        "Confira a data, a conta e a forma de pagamento.",
        "💡 Ganhou desconto do fornecedor? Preencha **Desconto R$**. O total é recalculado na hora.",
        "✅ O título fica marcado como pago."
      ]
    },
    {
      "id": "financeiro-credito-cliente",
      "categoria": "financeiro",
      "titulo": "Como funciona o crédito do cliente e o limite pra vendas a prazo?",
      "tags": [
        "crédito",
        "limite de crédito",
        "aprovar cliente",
        "venda a prazo",
        "bloqueado",
        "solicitar aumento",
        "documentos",
        "aguardando documentos"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Clientes**, abra o cliente e clique em **Histórico**.",
        "Abra o **Histórico do cliente** (pela ficha do cliente, ou pelo orçamento/venda/NF-e dele) e clique na aba **Crédito**.",
        "⚠️ Por padrão nenhum cliente vem aprovado — enquanto não for liberado, o sistema bloqueia vendas a prazo (parceladas) acima do saldo já em aberto dele. Vendas à vista nunca são bloqueadas.",
        "**Admin e Financeiro** conferem os documentos do cliente (notas fiscais de compra recentes em outros fornecedores, contrato social, comprovante de endereço, etc.), marcam **Aprovado** e definem o **limite de crédito** em R$.",
        "Documentos comprovando a análise podem ser anexados na própria aba — só quem gerencia crédito (Admin/Financeiro) vê e anexa esses arquivos.",
        "**Vendedor**: se uma venda a prazo for bloqueada por falta de limite, use o botão **Solicitar aumento** na mesma aba Crédito, informando o valor desejado e a justificativa.",
        "O Financeiro responde a solicitação: pode **Aprovar** (já atualiza o limite do cliente), **Negar**, ou **Pedir documentos** — nesse caso ele marca numa lista quais documentos faltam (varia conforme o cliente é pessoa física ou jurídica).",
        "💡 Quando o Financeiro pede documentos, o vendedor pode baixar um **PDF pronto** com a lista explicada, pra enviar direto ao cliente por e-mail ou WhatsApp — o botão \"Baixar PDF pra enviar ao cliente\" aparece na resposta.",
        "O vendedor acompanha todos os pedidos que já fez, com a resposta do Financeiro, em **Vendas → Solicitações de crédito** — sem precisar reabrir cliente por cliente.",
        "✅ Status e limite aprovado ficam visíveis para qualquer um com acesso ao cliente; só o processo de aprovação em si (e os documentos anexados) fica restrito ao Admin/Financeiro."
      ]
    },
    {
      "id": "financeiro-ligar-receber-pagar",
      "categoria": "financeiro",
      "titulo": "Como ligar contas a pagar a uma venda para saber quanto sobrou?",
      "tags": [
        "ligar",
        "vincular",
        "vínculo",
        "amarrar",
        "custo",
        "lucro",
        "lucratividade",
        "margem",
        "sobra",
        "resultado",
        "negócio",
        "frete",
        "compra para venda",
        "parcela",
        "receber",
        "pagar"
      ],
      "passos": [
        "Acesse o menu **Financeiro › Todos os títulos**.",
        "Exemplo: você comprou na Tratortem R$ 10.000 em 3x, pagou R$ 300 de frete e vendeu para a JBJ por R$ 20.000 em 3x. Ligando as contas, o sistema mostra quanto sobrou dessa venda.",
        "✅ **Ligação automática:** quando você marca as vendas em **Vendas atendidas por esta compra** (na compra ou no CT-e do frete dela), a conta a pagar da compra e a do frete são ligadas sozinhas às contas a receber dessas vendas, divididas pelo valor de cada venda. Você não precisa fazer nada no Financeiro.",
        "✅ **Devolução de compra:** quando você emite a NF-e de devolução de uma compra, o sistema desconta o valor devolvido do custo dessa compra nas vendas ligadas (aparece como \"devolução NF-e ...\" ao lado da compra). Os fretes continuam contando, porque foram pagos.",
        "No **Financeiro**, abra a conta a receber da venda (clique na linha para ver as parcelas).",
        "Para ligar a conta inteira, clique em **Ligar contas a pagar** e marque uma ou mais contas a pagar (compra, frete...). Todas as parcelas a receber ficam ligadas a todas as parcelas a pagar, com qualquer número de parcelas — o sistema divide os valores sozinho.",
        "💡 Quando a compra ou o frete já tem a venda marcada (em **Vendas atendidas** da compra ou do CT-e), a ligação é feita sozinha — não precisa fazer nada aqui.",
        "Para ligar uma conta avulsa (como o frete), clique em **Ações** na parcela a receber e escolha **Vincular conta a pagar**. Marque uma ou mais contas e clique em **Ligar**.",
        "A parcela mostra as contas ligadas, e o quadro **Resultado do negócio** mostra receita, custos ligados e sobra. O aviso **paga antes de receber** aparece quando a conta a pagar vence antes do recebimento.",
        "⚠️ A ligação serve só para calcular o lucro: ela **não** dá baixa nem abate uma conta na outra. Cada parcela continua sendo paga e recebida separadamente.",
        "💡 Na ligação feita à mão, cada parcela a pagar só pode ser ligada a uma venda, para o custo não contar em dobro. Para trocar, clique no ícone de desfazer ligação ao lado dela e ligue de novo. A ligação à mão continua valendo para o que não tem venda marcada na compra.",
        "✅ Em **Relatórios → Resultado por negócio** você vê o lucro de cada venda com contas ligadas. Em **Relação de contas a receber / pagar**, a coluna **Ligada a** e o filtro **Com ligação / Sem ligação** mostram as ligações. Nos dois relatórios, o botão **Baixar PDF** gera o PDF com os mesmos filtros da tela."
      ]
    },
    {
      "id": "financeiro-estornar-baixa",
      "categoria": "financeiro",
      "titulo": "Dei baixa na parcela errada. Como desfaço o recebimento?",
      "tags": [
        "estornar baixa",
        "desfazer baixa",
        "desfazer recebimento",
        "baixa errada",
        "parcela errada",
        "voltar parcela",
        "reabrir parcela",
        "recebimento errado",
        "pagamento errado"
      ],
      "passos": [
        "Acesse o menu **Financeiro › Todos os títulos** e clique na linha do título para ver as parcelas.",
        "Na parcela que foi baixada por engano, abra o menu **Ações** e escolha **Estornar baixa**.",
        "⚠️ Informe o **motivo** (mínimo 10 caracteres). Fica gravado quem estornou, quando, o valor e a data do pagamento desfeito.",
        "✅ A parcela volta a ficar **em aberto**, com o valor original, e o painel do Dashboard já mostra o valor certo ao recarregar a página.",
        "💡 Depois é só usar **Informar recebimento** na parcela certa.",
        "⚠️ Parcelas pagas com **crédito do cliente**, abatidas por **devolução de compra** ou pagas por **boleto no banco** não podem ser estornadas por aqui — fale com o suporte."
      ]
    },
    {
      "id": "financeiro-cancelar-titulo",
      "categoria": "financeiro",
      "titulo": "Como cancelar um título ou parcela que foi gerado errado?",
      "tags": [
        "cancelar título",
        "excluir título",
        "cancelar parcela",
        "conta a receber errada",
        "estornar cobrança",
        "justificativa",
        "remessa não gera cobrança"
      ],
      "passos": [
        "Acesse o menu **Financeiro › Todos os títulos** e clique na linha do título para expandir as parcelas.",
        "Para apagar tudo: clique em **Cancelar título** (ao lado de \"Parcelas\"). Para apagar só uma parcela: use o menu de ações da parcela e escolha **Cancelar**.",
        "⚠️ É obrigatório informar o **motivo** (mínimo 10 caracteres). O título/parcela não é apagado do sistema — fica com status **CANCELADO**, registrando quem cancelou, quando e por quê. Esse motivo aparece depois na própria linha do título.",
        "⚠️ Não é possível cancelar um título que já tem parcela recebida (total ou parcial). Nesse caso, estorne a baixa da parcela primeiro.",
        "⚠️ Se a conta é de uma **venda** (número começando com V), cancelar a conta **não cancela a venda**: a OS ou o orçamento continuam vendidos. Para desfazer a venda, abra a venda e use **Cancelar Venda**. Lá você escolhe se a conta vai junto.",
        "⚠️ Se a parcela tem **boleto em aberto no banco**, cancele o boleto em **Financeiro › Boletos** antes. Senão o cliente ainda poderia pagar.",
        "💡 Se a conta a receber nasceu de uma NF-e de **remessa** (conserto, comodato, demonstração, bonificação, brinde, amostra), o certo é emitir a nota como **Sem Pagamento** na forma de pagamento — assim o sistema já não gera cobrança nenhuma."
      ]
    },
    {
      "id": "nfse-gerar-de-os",
      "categoria": "nfse",
      "titulo": "Como emitir uma nota fiscal de serviço (NFS-e) para uma OS?",
      "tags": [
        "nfse",
        "nota de serviço",
        "iss",
        "ordem de serviço",
        "emitir nfs-e",
        "nota fiscal servico",
        "gerar venda",
        "codigo ibge",
        "enviar email"
      ],
      "passos": [
        "Acesse o menu **Serviços › Ordens de serviço** e abra a OS que deseja faturar. Confirme que ela está com status **Concluída** ou **Aprovada pelo Cliente**.",
        "Clique no botão **Gerar Venda** no cabeçalho da OS — isso cria a Venda e já gera o título financeiro (Contas a Receber), independente de emitir nota ou não.",
        "Na tela da Venda gerada, clique em **Emitir NFS-e**. O sistema cria um rascunho pré-preenchido com os dados da empresa (prestador), do cliente (tomador), o valor da venda e a descrição baseada na OS.",
        "💡 Revise os campos: **Código de Tributação Nacional**, **Alíquota ISS**, **Valor do Serviço** e **Descrição do Serviço**. Edite se necessário e clique em **Salvar**.",
        "💡 Casos especiais (isenção, imunidade, cooperativa, sociedade de profissionais, suspensão judicial do ISS) têm campos próprios em **Tributação ISS**: **Exigibilidade do ISSQN** e **Regime Especial de Tributação**. Deixe no padrão (Exigível / Nenhum) se o serviço for uma prestação comum.",
        "⚠️ O campo **Local de Prestação** vem com a cidade do Local do Atendimento da OS. O **Município Incidência ISSQN** também, a não ser que a empresa esteja configurada com ISS **Sempre a cidade da empresa** (veja abaixo). A regra de qual prefeitura recebe o ISS varia por tipo de serviço e por prefeitura — confirme com seu contador.",
        "💡 Se a sua prefeitura não aceita ISS de outra cidade (ex.: Goiânia), vá em **Configuração da Empresa**, editar, e em **Município de incidência do ISS** escolha **Sempre a cidade da empresa**. Toda NFS-e nova já sai com o ISS na cidade da empresa, e o local da prestação continua o real.",
        "✅ Depois de autorizada, a nota mostra no **Município Incidência ISSQN** a cidade que a Receita gravou de fato.",
        "💡 No local da prestação e no município do ISS basta digitar o nome da cidade e escolher a UF — o sistema descobre o código do município sozinho.",
        "Na tela de detalhes da NFS-e, clique em **Assinar DPS** para gerar e assinar digitalmente o Documento Provisório de Serviço.",
        "Com o status **DPS assinada**, clique em **Enviar ao SEFIN** para transmitir ao portal nacional de NFS-e.",
        "⚠️ O envio eletrônico exige certificado digital A1 configurado na empresa e que o município seja aderente ao Padrão Nacional NFS-e (nfse.gov.br).",
        "⚠️ Se a prefeitura recusar, a nota fica como **Rejeitada** e o motivo aparece em vermelho no topo. Clique em **Editar**, corrija o campo indicado, salve e clique de novo em **Assinar DPS** e **Enviar ao SEFIN**.",
        "💡 Se a tela ficar aguardando a resposta, clique em **Atualizar** para buscar a situação da nota no portal nacional.",
        "✅ Após autorização, a NFS-e recebe número, chave de acesso e código de verificação, e um e-mail com o DANFSe e o XML é enviado automaticamente para os e-mails cadastrados do cliente.",
        "Clique em **Baixar PDF** a qualquer momento para gerar a DANFSe (Documento Auxiliar da NFS-e), com QR code para consulta de autenticidade — funciona mesmo em rascunho, antes do envio.",
        "💡 Se o cliente não quer nota fiscal, não tem problema — a Venda e o título financeiro já foram gerados no primeiro passo, mesmo sem emitir a NFS-e. Use o botão **Enviar por E-mail** na tela da Venda para mandar o PDF da venda ao cliente."
      ]
    },
    {
      "id": "nfse-avulsa",
      "categoria": "nfse",
      "titulo": "Como emitir uma nota fiscal de serviço sem Ordem de Serviço nem Venda?",
      "tags": [
        "nfse avulsa",
        "nota fiscal de serviço sem os",
        "nota avulsa",
        "serviço fora do sistema",
        "faturar sem ordem de serviço",
        "nfse manual"
      ],
      "passos": [
        "Acesse o menu **Serviços › Notas fiscais de serviço** e clique em **Nova NFS-e**.",
        "Use essa opção quando o serviço já foi todo controlado fora do sistema (ex: histórico digitado em planilha) e você não quer redigitar tudo como Ordem de Serviço só para poder faturar.",
        "⚠️ Se o serviço tem OS com venda gerada, **não use a nota avulsa**. Emita pela venda (botão **Emitir NFS-e**). A nota avulsa cria outra conta a receber e o cliente fica cobrado em dobro no Financeiro.",
        "Acesse **Serviços → Notas fiscais de serviço** e clique em **Nova** e escolha **NFS-e Avulsa**.",
        "Busque e selecione o **cliente** (tomador do serviço), descreva o **serviço prestado** e informe o **valor**. Em **Competência (data do serviço)**, informe o dia em que o serviço foi feito — já vem com a data de hoje e não pode ser uma data futura.",
        "Clique em **Criar rascunho**. O sistema já preenche automaticamente os dados do prestador (sua empresa) e do tomador (cliente selecionado) com base no cadastro dele.",
        "💡 Revise os mesmos campos de qualquer NFS-e antes de emitir: **Alíquota ISS**, **Código de Tributação Nacional**, **Local de Prestação** e **Município Incidência ISSQN** — eles vêm com o padrão configurado na empresa, mas confirme com seu contador se esse serviço específico precisa de algo diferente.",
        "Depois de revisar, clique em **Assinar DPS** e depois **Enviar ao SEFIN**, igual ao fluxo normal de NFS-e.",
        "✅ Quando a nota é autorizada, a **conta a receber** é criada sozinha no Financeiro, pelo valor líquido. A nota avulsa não cria uma Venda.",
        "⚠️ Se aparecer o aviso de que a conta não foi criada, confira o cliente em **Cadastros › Clientes** e use **Lançar Receita** em **Financeiro › Todos os títulos**."
      ]
    },
    {
      "id": "nfse-iss-retido-automatico",
      "categoria": "nfse",
      "titulo": "Por que a nota de serviço já veio com ISS retido pelo tomador?",
      "tags": [
        "iss retido",
        "retenção de iss",
        "retém iss na fonte",
        "substituto tributário",
        "responsável tributário",
        "tomador retém",
        "construtora",
        "órgão público",
        "valor líquido"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Clientes** e abra o cliente (pessoa jurídica).",
        "No cadastro do cliente (pessoa jurídica), marque **Retém ISS na fonte**. A partir daí, toda nota de serviço para ele — avulsa, pela OS ou pela Venda — já vem com **ISS retido pelo tomador** marcado.",
        "💡 Use para clientes que a lei da sua cidade obriga a reter o ISS, como construtoras e órgãos públicos. Na dúvida, confira com a prefeitura ou o contador.",
        "O sistema também consulta a lista da prefeitura no Ambiente Nacional da NFS-e. Se o cliente aparecer nela, a nota já vem marcada e o cadastro dele passa a ficar marcado sozinho.",
        "⚠️ Goiânia ainda não publica essa lista no Ambiente Nacional — por isso, em Goiânia, marque **Retém ISS na fonte** no cadastro do cliente.",
        "Com o ISS retido, o cliente paga o **valor líquido** (valor do serviço menos o ISS). A conta a receber da nota — ou da venda de origem — é ajustada para esse valor quando a nota é autorizada.",
        "💡 O campo continua editável: se uma nota específica não deve ter retenção, desmarque **ISS retido pelo tomador** antes de emitir.",
        "⚠️ Se a consulta à prefeitura não responder, nada é marcado sozinho — confira e marque à mão quando o cliente reter o ISS."
      ]
    },
    {
      "id": "nfse-retencoes-federais",
      "categoria": "nfse",
      "titulo": "Como informar na nota de serviço o PIS, COFINS e IR retidos pelo cliente?",
      "tags": [
        "retenção",
        "retencao",
        "pis",
        "cofins",
        "irrf",
        "imposto de renda retido",
        "csll",
        "retenções federais",
        "tomador retém",
        "situação tributária pis cofins"
      ],
      "passos": [
        "Acesse o menu **Serviços › Notas fiscais de serviço** e abra a nota.",
        "Na tela da NFS-e, vá até a seção **Retenções Federais (opcional)**.",
        "Preencha os valores retidos pelo cliente em **IRRF retido**, **PIS** e **COFINS**, conforme ele informou.",
        "Quando houver PIS ou COFINS, escolha também a **Situação Tributária do PIS/COFINS** e o **Tipo de Retenção do PIS/COFINS/CSLL** — na dúvida, confirme com a contabilidade.",
        "⚠️ Se preencher PIS ou COFINS sem escolher a **Situação Tributária do PIS/COFINS**, o sistema não deixa assinar a DPS e mostra um aviso — sem ela os valores não seriam declarados na nota.",
        "✅ O IRRF retido pode ser informado sozinho, sem precisar da situação do PIS/COFINS."
      ]
    },
    {
      "id": "nfse-aliquota-iss-faturamento",
      "categoria": "nfse",
      "titulo": "A alíquota do ISS da nota muda sozinha conforme o faturamento?",
      "tags": [
        "aliquota iss",
        "alíquota",
        "iss",
        "simples nacional",
        "faixa",
        "rbt12",
        "faturamento",
        "mes anterior",
        "percentual iss",
        "retenção",
        "nfse",
        "nota de serviço",
        "recalcular"
      ],
      "passos": [
        "Acesse o menu **Configurações › Minha Empresa** para ver a **Alíquota ISS** padrão.",
        "Sim, para empresas do **Simples Nacional**. Todo dia 1º o sistema recalcula a **Alíquota ISS padrão** da empresa pelo faturamento (regra do mês anterior, LC 123, art. 21, § 4º) e todas as notas do mês já nascem com ela.",
        "Em **Configurações › Minha Empresa** aparece a conta da última atualização: faturamento do período → faixa → ISS. O botão **Recalcular agora** refaz a conta na hora.",
        "Nota com competência de outro mês (ex.: serviço de outubro faturado em novembro) usa a alíquota daquele mês, não a do mês atual.",
        "O faturamento de cada mês vem das notas emitidas no sistema (sem canceladas e substituídas). Se você informou o valor de algum mês em **Fiscal → Apuração do Simples → Receitas anteriores**, vale o valor informado.",
        "⚠️ Se faltar o faturamento de meses antes de você começar a usar o sistema, a alíquota não é trocada e aparece um aviso. Informe esses meses em **Receitas anteriores** (ou importe o extrato do PGDAS-D) e clique em **Recalcular agora**.",
        "💡 Você pode digitar outra alíquota na configuração ou na nota, se o contador orientar. O valor digitado na configuração vale até o próximo dia 1º."
      ]
    },
    {
      "id": "nfse-configurar",
      "categoria": "nfse",
      "titulo": "Como configurar os dados da empresa para emitir NFS-e?",
      "tags": [
        "nfse",
        "inscricao municipal",
        "aliquota iss",
        "serie dps",
        "codigo tributacao",
        "codigo municipal",
        "ctribmun",
        "tabela correlacao",
        "configurar",
        "numero inicial nfse",
        "continuar numeração",
        "nbs",
        "ibs",
        "cbs",
        "preencher ibs cbs",
        "simples nacional",
        "percentual tributos",
        "certificado"
      ],
      "passos": [
        "Acesse **Configurações › Minha Empresa** e localize a seção **Configuração de NF-e e Preços** (após clicar em **Editar Dados**).",
        "Preencha a **Inscrição Municipal** da empresa junto à prefeitura. Ela fica no quadro **Dados da Empresa**, ao lado da Inscrição Estadual.",
        "Informe o **Código de Tributação Nacional padrão** (ex: 14.01.01 para manutenção/revisão; 01.05.01 para licenciamento de software).",
        "Informe o **Código Tributação Municipal padrão**: é o código da prefeitura que corresponde ao código nacional, tirado da tabela de correlação do portal da prefeitura (em Goiânia: ISS.net → Downloads). Ex.: 01.05.01 em Goiânia = **105**.",
        "⚠️ O código municipal não é o nacional com outros números — se estiver errado, a prefeitura recusa a nota dizendo que o código \"não existe ou não é administrado pelo município\".",
        "Informe o **NBS padrão** (Nomenclatura Brasileira de Serviços). Ele é **obrigatório** em toda nota de serviço — sem ele o sistema não deixa assinar.",
        "Informe a **Alíquota ISS** padrão — a que o seu contador indicar para o seu serviço e município.",
        "Se a empresa é do Simples Nacional, informe o **% Tot. Tributos SN padrão** (a alíquota efetiva do Simples; ex.: 6% na primeira faixa do Anexo III) e o **Regime de Apuração pelo SN**. Sem o percentual a prefeitura recusa a nota.",
        "Em **Preencher IBS/CBS na NFS-e?**, escolha a resposta padrão. Empresas do Simples Nacional e MEI podem deixar **Não** até 01/01/2027.",
        "💡 Se escolheu **Sim**, use em **Cód. Indicador Operação IBS/CBS padrão** o código que combina com o seu serviço. Para licenciamento de software (01.05) é **100501**; se o código não combinar, a prefeitura recusa dizendo que os códigos \"precisam estar correlacionados\".",
        "Defina a **Série da DPS** (padrão: 1 — verifique com a prefeitura se há exigência específica).",
        "💡 Se você já emitia NFS-e por outro sistema, preencha **Número inicial da DPS** com o próximo número a ser usado (ex: se a última foi a 352, informe 353). Esse número é próprio da sua empresa/CNPJ — não tem relação com o número de DPS de notas de outras empresas.",
        "⚠️ É preciso ter o **certificado digital A1** da empresa cadastrado e o município aderente ao Padrão Nacional NFS-e (nfse.gov.br).",
        "✅ Com esses dados preenchidos, toda nota nova já vem com esses valores — você só confere e emite."
      ]
    },
    {
      "id": "nfse-reforma-tributaria-ibs-cbs-nbs",
      "categoria": "nfse",
      "titulo": "Como funcionam os campos de IBS/CBS e o código NBS na nota de serviço (NFS-e)?",
      "tags": [
        "reforma tributária",
        "ibs",
        "cbs",
        "nbs",
        "nomenclatura brasileira de serviços",
        "imposto seletivo",
        "preencher ibs cbs",
        "sim ou não",
        "não informar ibs",
        "mei",
        "simples nacional"
      ],
      "passos": [
        "Acesse o menu **Serviços › Notas fiscais de serviço** e abra a nota (ou clique em **Nova NFS-e**).",
        "Na nota de serviço existe a pergunta **Preencher as informações IBS/CBS?** — a mesma do emissor nacional do governo.",
        "Com **Não**, a nota sai sem nenhuma informação de IBS/CBS. Para empresas do Simples Nacional e MEI isso é permitido até 01/01/2027.",
        "Com **Sim**, a nota leva os códigos de IBS/CBS (Indicador da Operação, CST e Classificação). Os valores são calculados pelo governo — você só escolhe os códigos.",
        "💡 Para não ter que escolher em toda nota, defina a resposta padrão em **Configurações › Minha Empresa**, seção **Configuração de NF-e e Preços**, campo **Preencher IBS/CBS na NFS-e?**.",
        "⚠️ Com **Sim**, os códigos precisam combinar com o serviço — senão a prefeitura recusa dizendo que os códigos \"precisam estar correlacionados\". Na dúvida, confirme com o seu contador.",
        "💡 Com **Não**, só o IBS/CBS sai da nota: o **ISS**, o **NBS** e o **percentual aproximado dos tributos** continuam sendo informados normalmente.",
        "O campo **NBS (Nomenclatura Brasileira de Serviços)** é **obrigatório** em toda nota, com **Sim** ou com **Não** no IBS/CBS. Use a busca no campo para encontrar o código certo entre as mais de 800 opções, digitando parte da descrição do serviço.",
        "💡 Não é preciso decorar nem saber de cor o código NBS — comece a digitar e o sistema mostra as opções que combinam.",
        "⚠️ Esses campos só valem pra municípios já aderentes ao Padrão Nacional NFS-e (nfse.gov.br) — em município fora do padrão nacional, a nota continua no formato tradicional (sem IBS/CBS/NBS)."
      ]
    },
    {
      "id": "nfse-nota-recusada-prefeitura",
      "categoria": "nfse",
      "titulo": "O que fazer quando a prefeitura recusa a nota de serviço?",
      "tags": [
        "nfse",
        "rejeitada",
        "recusada",
        "erro",
        "prefeitura",
        "sefin",
        "código municipal",
        "percentual tributos",
        "correlacionados",
        "simples nacional",
        "nbs"
      ],
      "passos": [
        "Abra a nota em **Serviços → Notas fiscais de serviço**. Nota recusada fica com status **Rejeitada**, e o motivo dado pela prefeitura aparece em vermelho no topo da tela.",
        "Clique em **Editar**, corrija o que o motivo indica e clique em **Salvar NFS-e**. Depois clique em **Assinar DPS** e **Enviar ao SEFIN** de novo.",
        "**\"Código de tributação não existe ou não é administrado pelo município\"**: o **Código Tributação Municipal** está errado. Ele vem da tabela de correlação da prefeitura e não é o código nacional com outros números (ex.: 01.05.01 em Goiânia = 105).",
        "**\"Para ME/EPP é preciso informar o valor ou percentual dos tributos\"**: falta o **% Tot. Tributos SN**. Preencha na nota e também em **Configurações › Minha Empresa** para as próximas.",
        "**\"Códigos precisam estar correlacionados\"**: o **Indicador da Operação** do IBS/CBS não combina com o serviço e o NBS. Peça o código certo ao contador ou, se a empresa é do Simples, marque **Não** em **Preencher as informações IBS/CBS?**.",
        "**\"Situação perante o Simples Nacional não confere\"**: o regime tributário da empresa em **Configurações › Minha Empresa** está diferente do cadastro na Receita. Confira com o contador.",
        "**\"Série da DPS inválida\"**: a prefeitura só aceita algumas séries. Confirme com a prefeitura ou com o contador qual série usar e ajuste em **Configurações › Minha Empresa**.",
        "⚠️ Antes de enviar, o próprio sistema já avisa quando falta o **NBS**, o **percentual dos tributos** do Simples ou a **Situação Tributária do PIS/COFINS** com valores retidos — assim a nota nem chega a ser recusada.",
        "💡 **\"DPS já existe\"** ou envio que caiu sem resposta: a nota pode já ter sido autorizada. Clique em **Consultar status** (ou em emitir de novo): o sistema procura a nota na prefeitura e no sistema nacional e, se achar, ela fica **Autorizada** sozinha, sem gerar uma segunda nota.",
        "✅ Depois de corrigir a configuração da empresa, as próximas notas já saem certas."
      ]
    },
    {
      "id": "nfse-reenviar-email-visualizar",
      "categoria": "nfse",
      "titulo": "Como reenviar a nota de serviço por e-mail ou ver o PDF?",
      "tags": [
        "nfse",
        "reenviar e-mail",
        "enviar nota",
        "danfse",
        "pdf",
        "visualizar nota",
        "xml",
        "opções"
      ],
      "passos": [
        "Acesse o menu **Serviços › Notas fiscais de serviço**.",
        "Em **Serviços → Notas fiscais de serviço**, use as setas do mês para escolher o período e a pesquisa para achar a nota pelo cliente, pelo número ou pela OS.",
        "💡 A coluna **Nº NFS-e** mostra o número real da nota dado pela prefeitura. A coluna **Origem** diz se a nota veio de uma OS ou se é **Avulsa**. Nota que ainda não foi autorizada aparece como **rascunho** em qualquer mês.",
        "Clique em **Opções** na linha da nota.",
        "**Visualizar PDF** abre o DANFSe (o documento da nota) numa aba nova, pronto para imprimir.",
        "**Enviar e-mail** manda o DANFSe e o arquivo XML da nota para os e-mails cadastrados do cliente. Só aparece em nota **Autorizada**.",
        "💡 O e-mail já vai sozinho quando a nota é autorizada. Use **Enviar e-mail** quando o cliente pedir de novo ou quando você corrigir o e-mail no cadastro dele.",
        "⚠️ Se o cliente não tiver e-mail cadastrado, o sistema avisa. Cadastre o e-mail na ficha do cliente e envie de novo.",
        "✅ Uma mensagem confirma para quais endereços o e-mail foi enviado. A sua empresa recebe uma cópia."
      ]
    },
    {
      "id": "nfse-cancelar-descartar",
      "categoria": "nfse",
      "titulo": "Como cancelar ou excluir uma nota de serviço?",
      "tags": [
        "nfse",
        "cancelar nfs-e",
        "descartar",
        "rascunho",
        "nota rejeitada",
        "motivo cancelamento",
        "erro na emissão",
        "serviço não prestado",
        "estornar nota de serviço"
      ],
      "passos": [
        "Abra a NFS-e em **Serviços → Notas fiscais de serviço** e clique nela para ver os detalhes — ou, na listagem, clique em **Opções** na linha da nota e escolha **Cancelar no SEFIN** (abre a nota já com o formulário de cancelamento).",
        "**Excluir** (nota que nunca foi autorizada: rascunho, DPS assinada ainda não enviada, rejeitada, ou cancelada só no sistema): no menu **Opções** da listagem ou no detalhe, clique em **Excluir**. A NFS-e é removida e a OS/Venda de origem fica livre para gerar uma nova.",
        "**Cancelar** (nota já autorizada): clique em **Cancelar no SEFIN**, escolha o **Motivo do cancelamento** (Erro na emissão, Serviço não prestado ou Outros) e escreva a justificativa.",
        "⚠️ Para nota autorizada, a justificativa precisa ter no mínimo **15 caracteres** — o contador da linha mostra quanto falta.",
        "💡 Cancele no **mesmo mês da competência** sempre que possível: assim a nota não entra na apuração do ISS e não gera imposto. Cancelamento fora do prazo da prefeitura pode não ser aceito pelo webservice.",
        "⚠️ Nota autorizada nunca pode ser excluída, só cancelada — ela já existe na prefeitura.",
        "✅ Depois de cancelada, a NFS-e fica com status **Cancelada** e deixa de valer; a OS/Venda pode receber uma nova emissão.",
        "✅ O cliente recebe automaticamente um e-mail avisando do cancelamento, com o motivo e o PDF da nota marcado como CANCELADA (vai para os e-mails cadastrados no cliente, com cópia para o e-mail da empresa)."
      ]
    },
    {
      "id": "nfe-emitir",
      "categoria": "nfe",
      "titulo": "Como emitir uma nota fiscal para uma venda?",
      "tags": [
        "nota fiscal",
        "emitir",
        "nfe",
        "venda",
        "sefaz"
      ],
      "passos": [
        "Acesse o menu **Vendas › Orçamentos e vendas** e abra a venda desejada.",
        "Clique no botão **Emitir NF-e** (ou **Nota Fiscal**).",
        "O sistema preenche os dados automaticamente com base na venda.",
        "Revise os dados da nota: destinatário, itens, NCM, CFOP e forma de pagamento.",
        "Verifique se há algum **alerta** nos itens (ponto vermelho no botão Ações de cada item) — se houver, ajuste o NCM ou os impostos.",
        "Clique em **Transmitir ao SEFAZ**.",
        "Aguarde a resposta. Se autorizada ✅, a nota fica disponível para download do DANFE (PDF) e XML.",
        "💡 Se a nota for **rejeitada**, o motivo será exibido em detalhes. Corrija o que foi apontado e transmita novamente.",
        "⚠️ Se aparecer o aviso de que **a conta não foi criada no Financeiro**, a nota vale normalmente. Cadastre o cliente em **Cadastros › Clientes** e lance a conta em **Financeiro › Todos os títulos**, no botão **Lançar Receita**."
      ]
    },
    {
      "id": "nfe-prazo",
      "categoria": "nfe",
      "titulo": "Como emitir uma nota fiscal com pagamento a prazo?",
      "tags": [
        "nota fiscal",
        "prazo",
        "parcelas",
        "vencimento",
        "boleto"
      ],
      "passos": [
        "Acesse o menu **Fiscal › Notas fiscais de produto** e abra a nota (ou emita a partir da venda).",
        "Ao abrir a tela de emissão da NF-e, localize a seção **Dados sobre a Nota Fiscal**.",
        "No campo **Forma de pagamento**, selecione a opção correta (Dinheiro, PIX, Boleto, etc.).",
        "No campo **Condição de pagamento**, selecione **A prazo**.",
        "Um campo de **Data de vencimento** aparecerá automaticamente — informe a data combinada com o cliente.",
        "Transmita normalmente.",
        "⚠️ O boleto em si deve ser emitido diretamente pelo seu banco ou aplicativo bancário — o sistema registra a condição de pagamento na nota fiscal, mas não emite o boleto automaticamente."
      ]
    },
    {
      "id": "nfe-remessa-conserto",
      "categoria": "nfe",
      "titulo": "Como emitir uma nota fiscal de envio para conserto ou reparo?",
      "tags": [
        "nota fiscal",
        "remessa",
        "conserto",
        "reparo",
        "assistência técnica",
        "cfop 5915",
        "cfop 6915",
        "retorno de conserto"
      ],
      "passos": [
        "Acesse o menu **Fiscal › Notas fiscais de produto** e clique em **Nova NF-e**.",
        "Na seção **Em branco**, escolha **Remessa para conserto**.",
        "Preencha o destinatário (oficina, fabricante ou assistência técnica) e os itens que serão enviados.",
        "Confira se o **CFOP** dos itens está como **5915** (dentro do estado) ou **6915** (para outro estado) — o sistema já sugere essas opções no campo CFOP.",
        "Clique em **Transmitir ao SEFAZ** para autorizar a nota.",
        "💡 Quando o equipamento ou peça retornar do conserto, abra a NF-e de remessa emitida, vá em **Nova NF-e → Retorno de remessa** e selecione essa nota — o sistema gera automaticamente a NF de retorno com o CFOP correto (1915/2915)."
      ]
    },
    {
      "id": "nfe-cancelar",
      "categoria": "nfe",
      "titulo": "Como cancelar uma nota fiscal já autorizada?",
      "tags": [
        "cancelar",
        "nota fiscal",
        "sefaz",
        "cancelamento"
      ],
      "passos": [
        "Acesse o menu **Fiscal › Notas fiscais de produto**.",
        "Encontre a nota e clique nela para abrir os detalhes.",
        "No menu **Ações**, selecione **Cancelar NF-e**.",
        "Informe a justificativa do cancelamento (mínimo 15 caracteres).",
        "Confirme. O sistema envia o pedido de cancelamento ao SEFAZ.",
        "⚠️ O cancelamento só é possível dentro do prazo permitido pelo estado (geralmente até 24 horas após a autorização no estado de GO).",
        "⚠️ Após o cancelamento, o estoque dos itens é afetado conforme o tipo de nota.",
        "✅ Nota emitida sem venda: a conta dela no Financeiro é cancelada junto. Se a conta já foi recebida ou tem boleto em aberto, ela continua e o sistema avisa.",
        "💡 Nota de uma venda: a conta continua, porque a venda ainda vale. A próxima nota dessa venda usa a mesma conta.",
        "⚠️ Se o SEFAZ recusar o cancelamento, o sistema oferece **cancelar apenas no sistema**. Antes ele consulta a nota no SEFAZ: só cancela se a nota não existir lá, se já estiver cancelada lá ou se for de homologação (teste). Nota que vale no SEFAZ não pode ser cancelada só no sistema; fora do prazo, fale com o contador."
      ]
    },
    {
      "id": "nfe-rejeitada",
      "categoria": "nfe",
      "titulo": "Por que minha nota foi recusada pelo governo?",
      "tags": [
        "rejeição",
        "recusada",
        "erro",
        "sefaz",
        "nota",
        "motivo",
        "schema",
        "225",
        "falha no schema",
        "caracteres",
        "endereço grande"
      ],
      "passos": [
        "Acesse o menu **Fiscal › Notas fiscais de produto** e abra a nota rejeitada.",
        "Quando uma nota é rejeitada, o motivo aparece em **destaque vermelho** na tela de emissão.",
        "Leia com atenção a mensagem de rejeição — ela indica exatamente o que precisa ser corrigido.",
        "**Problemas mais comuns:**",
        "  - NCM inválido ou com menos de 8 dígitos → corrija o NCM do produto.",
        "  - Endereço do cliente incompleto → complete os dados do cliente.",
        "  - Nota com data de vencimento ausente em pagamento a prazo → informe a data de vencimento.",
        "  - CFOP incorreto para o tipo de operação → verifique o CFOP na seção de itens.",
        "  - Erro nos impostos (ICMS, PIS, COFINS) → verifique as regras de NCM em Configurações.",
        "  - \"Falha no schema\" → o sistema mostra logo depois qual campo está fora do padrão (ex.: **Logradouro** do cliente com mais de 60 letras, **Bairro** vazio, **CEP** incompleto). Corrija no cadastro e na nota.",
        "💡 Endereço de fazenda: use o **Logradouro** só para o nome da fazenda e a estrada (ex.: Fazenda Bela Vista - Vicinal 3 km 45), **S/N** no número e **Zona Rural** no bairro.",
        "Após corrigir, clique em **Transmitir ao SEFAZ** novamente.",
        "💡 A nota pode ser transmitida quantas vezes forem necessárias enquanto estiver rejeitada."
      ]
    },
    {
      "id": "nfe-recusa-cliente",
      "categoria": "nfe",
      "titulo": "O cliente recusou a nota fiscal — e agora?",
      "tags": [
        "recusa",
        "recusada",
        "manifestação do destinatário",
        "desconhecimento",
        "operação não realizada",
        "cliente recusou",
        "reemitir",
        "aviso vermelho",
        "marcar como resolvida",
        "e-mail de recusa"
      ],
      "passos": [
        "A empresa recebe um **e-mail**, no endereço do cadastro dela, e aparece um **aviso vermelho no topo das telas** para quem acessa Notas Fiscais. Clique em **Ver a nota**, ou acesse o menu **Vendas › Notas recusadas**.",
        "Isso é diferente da nota rejeitada pelo SEFAZ: aqui a nota já foi **autorizada**, mas o cliente, no sistema dele, registrou que recusou ou desconhece a operação.",
        "A tela da nota mostra o **motivo** informado pelo cliente e quanto ainda está aberto na conta a receber.",
        "⚠️ Uma nota autorizada não pode ser alterada — mesmo com a recusa do cliente, a solução é sempre emitir uma **nova** NF-e corrigindo o que ele apontou.",
        "Se a nota veio de uma venda do sistema, o aviso mostra o botão **Reemitir NF-e**: ele cria a nova nota já usando a mesma venda, pronta para revisar e emitir.",
        "✅ Como é apenas correção do procedimento (a mercadoria não é uma venda nova), o **Reemitir NF-e** reaproveita o título financeiro já existente — não gera cobrança duplicada no contas a receber.",
        "⚠️ A recusa não cancela a nota nem a conta a receber. Confira com o contador se a nota antiga deve ser cancelada ou se precisa de uma nota de retorno.",
        "O aviso some sozinho quando a venda ganha uma nota nova autorizada ou quando a nota recusada é cancelada. Só abrir a nota não tira o aviso.",
        "Resolveu de outro jeito? Na tela da nota, clique em **Marcar como resolvida** e conte o que foi feito. Fica guardado com o seu nome e a data.",
        "💡 O sistema procura recusas na SEFAZ a cada 1 hora, mais ou menos. Dá para tentar na hora em **Ações › Consultar status no SEFAZ**, mas em alguns estados, como Goiás, essa consulta não traz a resposta do cliente: espere a busca automática."
      ]
    },
    {
      "id": "nfe-devolucao",
      "categoria": "nfe",
      "titulo": "Como fazer uma nota de devolução de mercadoria?",
      "tags": [
        "devolução",
        "retorno",
        "nota fiscal",
        "mercadoria devolvida"
      ],
      "passos": [
        "Acesse o menu **Fiscal › Notas fiscais de produto** e abra a nota original que será devolvida.",
        "No menu **Ações**, selecione **Derivar → Devolução de Venda** (ou Devolução de Compra, conforme o caso).",
        "O sistema cria uma nova nota com os dados copiados e os CFOPs ajustados automaticamente.",
        "Revise os itens e quantidades devolvidas.",
        "Transmita ao SEFAZ normalmente.",
        "✅ O estoque se ajusta sozinho quando a nota é autorizada: **devolução de venda** repõe o estoque (mercadoria voltou); **devolução de compra** dá baixa (mercadoria saiu de volta pro fornecedor)."
      ]
    },
    {
      "id": "nfe-devolucao-compra",
      "categoria": "nfe",
      "titulo": "Como devolver mercadoria para um fornecedor (devolução de compra)?",
      "tags": [
        "devolução de compra",
        "devolver para fornecedor",
        "garantia",
        "troca",
        "simples remessa",
        "estoque",
        "CFOP 6202",
        "CFOP 5202",
        "nota externa",
        "abater conta a pagar",
        "abatimento",
        "desconto do fornecedor"
      ],
      "passos": [
        "Acesse o menu **Compras › Notas de compra** e abra a compra da mercadoria que vai voltar.",
        "**Se a nota de compra está no sistema:** abra a **Compra** correspondente (menu Compras) e clique em **Gerar devolução**.",
        "💡 Também dá para começar por **Notas Fiscais → Nova → NF-e de Devolução de Compra**: busque o fornecedor, o número ou a chave e clique em **Devolver** na compra.",
        "✅ O **ICMS**, o **IPI** e o **CFOP** de cada item já vêm preenchidos com os valores da nota do fornecedor, proporcionais à quantidade que você devolver. Se a compra ainda estiver pendente em Compras, confirme a entrada antes.",
        "**Se a compra foi feita fora do sistema** (outro ERP, ou antes da migração): vá em **Notas Fiscais → Nova → NF-e de Devolução de Compra (nota externa)** e informe o fornecedor, a chave da nota de compra referenciada e os itens com os valores de imposto.",
        "Confira os **itens e as quantidades** que estão voltando para o fornecedor.",
        "⚠️ Deixe o campo **CFOP em branco** quando não tiver certeza — o sistema escolhe sozinho pelo estado do fornecedor: **5202** (dentro de GO) ou **6202** (outro estado). Preencher um CFOP errado (ex: 5102) faz a SEFAZ rejeitar.",
        "A forma de pagamento fica automaticamente como **Sem Pagamento** — é o correto para devolução.",
        "Gere o XML, assine e transmita à SEFAZ, igual a qualquer NF-e.",
        "✅ Quando a nota é autorizada, o sistema **dá baixa automática no estoque** dos itens devolvidos — não precisa mais fazer ajuste manual.",
        "✅ Ao autorizar, o valor devolvido **sai sozinho da conta a pagar** da compra: o sistema abate na parcela em aberto mais próxima (aparece \"−R$ … devolução\" na parcela). Se a devolução cobrir tudo que faltava pagar, a parcela fica quitada como **Devolução de compra**.",
        "💡 O sistema reconhece a devolução por qualquer um destes sinais: finalidade **Devolução**, natureza da operação com a palavra **devolução** ou CFOP de devolução (**5202**, **6202**, **5411**, **6411**...). A compra devolvida é a da nota referenciada.",
        "💡 Se a compra já estava paga, o valor devolvido fica como crédito com o fornecedor e só desconta o custo no **Resultado do negócio** das vendas ligadas a essa compra.",
        "💡 **Troca de garantia:** quando o cliente manda uma peça com defeito por Simples Remessa, registre essa remessa como uma **Compra** (com o cliente no lugar do fornecedor). Depois use **Gerar devolução** nessa Compra para emitir a saída da peça nova de volta ao cliente — isso fecha o ciclo e acerta o estoque das duas pontas."
      ]
    },
    {
      "id": "nfe-nao-entregue",
      "categoria": "nfe",
      "titulo": "A mercadoria não foi entregue ao cliente. Como registrar o retorno?",
      "tags": [
        "não entregue",
        "retorno",
        "mercadoria",
        "recusa",
        "cliente recusou"
      ],
      "passos": [
        "Acesse o menu **Fiscal › Notas fiscais de produto** e abra a nota da venda que não foi entregue.",
        "No menu **Ações**, selecione **Derivar → Retorno de Mercadoria Não Entregue**.",
        "O sistema cria uma nova nota de entrada (retorno) com os itens copiados.",
        "Transmita ao SEFAZ.",
        "✅ Com a nota autorizada, o estoque é reposto e o processo fiscal fica regularizado.",
        "⚠️ Se o cancelamento da nota original não foi possível (prazo expirado), o fiscal do cliente pode registrar a recusa no SEFAZ. Após isso, emita esta nota de retorno."
      ]
    },
    {
      "id": "nfe-reenviar-cancelamento",
      "categoria": "nfe",
      "titulo": "Cancelei a nota aqui no sistema mas o SEFAZ ainda mostra como ativa. O que fazer?",
      "tags": [
        "cancelamento",
        "sefaz",
        "ativo",
        "reenviar",
        "duas notas"
      ],
      "passos": [
        "Acesse o menu **Fiscal › Notas fiscais de produto** e abra a nota cancelada.",
        "Isso pode acontecer quando a comunicação com o SEFAZ falhou no momento do cancelamento.",
        "Acesse **Notas Fiscais** e abra a nota em questão (que aparece como Cancelada aqui no sistema).",
        "No menu **Ações**, selecione **Reenviar cancelamento ao SEFAZ**.",
        "Informe a justificativa novamente e confirme.",
        "⚠️ O reenvio só funciona dentro do prazo de cancelamento do seu estado.",
        "Se o prazo já expirou, solicite ao fiscal do cliente que registre a recusa no SEFAZ e depois emita uma nota de **Retorno de Mercadoria Não Entregue** (veja o artigo correspondente)."
      ]
    },
    {
      "id": "nfe-danfe",
      "categoria": "nfe",
      "titulo": "Como baixar ou imprimir o PDF de uma nota fiscal?",
      "tags": [
        "danfe",
        "pdf",
        "imprimir",
        "baixar",
        "nota fiscal",
        "IBS",
        "CBS",
        "reforma tributária"
      ],
      "passos": [
        "Acesse o menu **Fiscal › Notas fiscais de produto** e encontre a nota desejada.",
        "Clique na nota para abrir os detalhes.",
        "Clique em **Baixar DANFE** para fazer o download do PDF.",
        "O arquivo pode ser impresso ou enviado por e-mail diretamente para o cliente.",
        "💡 Você também pode baixar o arquivo XML para envio ao contador — clique em **Baixar XML**.",
        "💡 Quando a nota tem **IBS/CBS** (Regime Normal desde agosto/2026; Simples Nacional a partir de janeiro/2027), cada item aparece em 4 linhas com ICMS, IBS/CBS, IS e IPI, e entra o quadro **Total do IBS / CBS / IS**. Por isso cabem menos itens por página."
      ]
    },
    {
      "id": "nfe-ncm",
      "categoria": "nfe",
      "titulo": "Como configurar os impostos de uma mercadoria (NCM)?",
      "tags": [
        "ncm",
        "imposto",
        "icms",
        "pis",
        "cofins",
        "cfop",
        "tributação"
      ],
      "passos": [
        "Acesse o menu **Fiscal › Regras de NCM**. Também dá para abrir pelo menu da sua foto, no canto superior direito.",
        "Clique em **Nova Regra**.",
        "Informe o **NCM** (código de 8 dígitos da mercadoria).",
        "Informe a **UF de Origem** e **UF de Destino** (ou deixe em branco para aplicar a todos os estados).",
        "Preencha o **CFOP Padrão**, as alíquotas de ICMS, PIS e COFINS e o CST.",
        "Clique em **Salvar**.",
        "✅ A partir daí, toda nota fiscal que usar esse NCM terá os impostos preenchidos automaticamente."
      ]
    },
    {
      "id": "nfe-numero-errado",
      "categoria": "nfe",
      "titulo": "O número da nota saiu incorreto. Como corrigir?",
      "tags": [
        "número",
        "nota fiscal",
        "contador",
        "sequência",
        "correção"
      ],
      "passos": [
        "Abra **Configurações** › **Minha Empresa**.",
        "Localize o campo **Próximo Número da NF-e** na seção Configurações Fiscais.",
        "Corrija o número para o valor correto (o próximo número a ser emitido).",
        "Salve as alterações.",
        "⚠️ Só altere esse campo se houver uma divergência real — modificar incorretamente pode gerar notas com numeração duplicada.",
        "💡 Em caso de dúvida, consulte seu contador antes de alterar."
      ]
    },
    {
      "id": "nfe-rastro-anvisa",
      "categoria": "nfe",
      "titulo": "Como a nota fiscal inclui o lote do produto para ANVISA?",
      "tags": [
        "rastro",
        "lote",
        "anvisa",
        "rastreabilidade",
        "data fabricação",
        "validade",
        "nf-e"
      ],
      "passos": [
        "Acesse o menu **Estoque › Controle de lotes** para conferir os lotes que vão na nota.",
        "Produtos com rastreabilidade de lote (materiais odontológicos e médicos) levam na NF-e o lote, a quantidade de cada lote, a data de fabricação e a validade.",
        "O preenchimento é automático: os lotes escolhidos na **Separação de Pedidos** vão para a NF-e gerada da venda. Se o item saiu de dois lotes, a nota leva os dois.",
        "Para isso, o lote precisa ter **Data de Fabricação** e **Data de Validade** em **Estoque → Controle de Lotes**.",
        "⚠️ Se faltar a data de fabricação ou de validade, a conferência antes do envio bloqueia a nota e mostra qual item e qual lote precisam de correção.",
        "Na tela **Detalhe da NF-e**, a coluna **Lote** mostra o lote de cada item da nota.",
        "💡 Para corrigir um lote: **Estoque → Controle de Lotes**, clique em editar ao lado do lote e preencha a data que falta."
      ]
    },
    {
      "id": "cte-confirmar-frete",
      "categoria": "nfe",
      "titulo": "Como confirmar se um frete (CT-e) é meu e gerar a conta a pagar?",
      "tags": [
        "cte",
        "frete",
        "confirmar",
        "é nosso",
        "não é nosso",
        "tomador",
        "aguardando confirmação",
        "conta a pagar",
        "transportadora"
      ],
      "passos": [
        "Acesse **Fiscal → Fretes recebidos (CT-e)**. A lista mostra só os CT-es do mês escolhido nas setas ao lado do mês.",
        "No filtro de pagamento, escolha **Aguardando confirmação** para ver só os fretes que ainda precisam da sua revisão naquele mês.",
        "Clique no CT-e para abrir os detalhes e, em **Vínculo & pagamento**, clique em **Confirmar (é nosso)** para gerar a conta a pagar da transportadora, ou em **Não é nosso** quando o frete foi pago por outra empresa.",
        "💡 Passe o mouse sobre **Confirmar (é nosso)** para ver quem está como tomador (quem paga o frete) no CT-e.",
        "⚠️ A conta a pagar só é criada depois que você confirma. Fretes de outros meses aparecem quando você troca o mês nas setas.",
        "💡 Fretes pagos por outra empresa (o cliente ou o fornecedor é quem paga) ficam fora da lista e dos totais. Para conferir esses, escolha **Não é nosso** no filtro de pagamento."
      ]
    },
    {
      "id": "cte-vincular-manualmente",
      "categoria": "nfe",
      "titulo": "O que fazer quando o CT-e não é vinculado automaticamente a uma venda ou nota fiscal?",
      "tags": [
        "cte",
        "conhecimento de transporte",
        "frete",
        "sem venda",
        "não identificado",
        "vincular",
        "transportadora"
      ],
      "passos": [
        "Acesse o menu **Compras › Fretes recebidos (CT-e)**.",
        "O sistema baixa os CT-es da transportadora automaticamente e tenta identificar a venda ou nota fiscal correspondente comparando a chave de acesso da NF-e transportada.",
        "Quando a venda já foi feita mas a **NF-e ainda não foi emitida** (ou o CT-e chegou antes da nota), o sistema não consegue achar essa chave e o CT-e fica marcado como **Sem NF-e**.",
        "Acesse **Fiscal → Fretes recebidos (CT-e)**, abra o CT-e em questão e role até a seção **Vincular manualmente**.",
        "Escolha se quer buscar por **Venda** ou por **Nota Fiscal**, digite o número ou o nome do cliente/destinatário e clique no resultado desejado.",
        "✅ Ao vincular, o sistema cria automaticamente a despesa de frete e o título financeiro (a pagar para a transportadora), do mesmo jeito que faz na vinculação automática.",
        "💡 Se a nota fiscal ainda não existir, vincule direto pela Venda — quando a NF-e for emitida depois, o vínculo já vai estar registrado."
      ]
    },
    {
      "id": "cte-frete-varias-vendas",
      "categoria": "nfe",
      "titulo": "Como ligar um mesmo frete a mais de uma venda?",
      "tags": [
        "cte",
        "frete",
        "duas vendas",
        "várias vendas",
        "buscar pela nota",
        "número da nf",
        "dividir frete",
        "rateio",
        "custo do frete",
        "contas a receber",
        "conta a pagar",
        "transportadora"
      ],
      "passos": [
        "Acesse **Fiscal → Fretes recebidos (CT-e)** e abra o frete.",
        "Se ainda não tiver venda, vincule a primeira em **Vincular manualmente**.",
        "No quadro da venda, em **Vendas atendidas por este frete**, clique em **+ adicionar venda** e escolha as outras vendas que foram no mesmo frete — dá para buscar pelo número da venda, pelo nome do cliente ou pelo **número da NF-e**. Para tirar uma venda, clique no **x** dela.",
        "✅ Você não precisa informar valores: o sistema divide o frete entre as vendas pelo valor de cada uma e liga a conta a pagar do frete às contas a receber dessas vendas no Financeiro.",
        "💡 No **Resultado do negócio** (Financeiro) e na tela de cada venda aparece só a parte do frete daquela venda.",
        "💡 Ligar contas a pagar e a receber sem frete (ex.: uma compra feita para uma venda) continua em **Financeiro → Ações → Vincular conta a pagar**."
      ]
    },
    {
      "id": "cte-pagamento-retroativo",
      "categoria": "nfe",
      "titulo": "Como registrar o pagamento de um frete com a data em que realmente foi pago?",
      "tags": [
        "cte",
        "frete",
        "pagamento",
        "data retroativa",
        "data antiga",
        "baixa",
        "pagar frete",
        "transportadora"
      ],
      "passos": [
        "Acesse **Fiscal → Fretes recebidos (CT-e)** e abra o frete.",
        "Em **Vínculo & pagamento**, clique em **Registrar pagamento**.",
        "Informe a **Data do pagamento** (pode ser uma data passada) e o **Valor pago** e clique em **Confirmar**.",
        "✅ Se o frete ainda não estava confirmado, o sistema confirma na hora e cria a conta a pagar já quitada na data informada.",
        "⚠️ Fretes marcados como **Não é nosso** não têm conta a pagar e não aceitam pagamento."
      ]
    },
    {
      "id": "estoque-inventario",
      "categoria": "produtos",
      "titulo": "Como fazer um inventário e corrigir o estoque?",
      "tags": [
        "inventário",
        "estoque",
        "contagem",
        "ajuste",
        "saldo"
      ],
      "passos": [
        "No menu, acesse **Estoque → Inventário / Ajuste**.",
        "A tela exibe todos os produtos com o saldo atual no sistema.",
        "Para cada produto que deseja ajustar, informe a **quantidade real contada**.",
        "O sistema calcula automaticamente a diferença (positiva ou negativa).",
        "Confirme o ajuste ao final.",
        "✅ Os saldos são atualizados imediatamente.",
        "💡 Pode vender com o inventário aberto: o que for vendido depois da contagem é descontado normalmente.",
        "⚠️ Digite a contagem logo depois de contar. Se o produto for vendido entre contar e digitar, conte de novo.",
        "⚠️ Excluir um inventário exige a permissão de **excluir**. O administrador libera em **Configurações › Permissões**.",
        "💡 Recomenda-se fazer inventário periodicamente para manter o estoque em dia."
      ]
    },
    {
      "id": "estoque-locais",
      "categoria": "produtos",
      "titulo": "Como cadastrar locais físicos no armazém?",
      "tags": [
        "local",
        "endereço",
        "armazém",
        "rua",
        "prateleira",
        "wms",
        "localização"
      ],
      "passos": [
        "No menu, acesse **Estoque → Locais de estoque**.",
        "Clique em **Novo Local** para cadastrar um endereço físico.",
        "Preencha o **Código** do local (ex: A-02-03-1). Ele será usado para identificar o local nos lotes.",
        "Opcionalmente, informe **Rua**, **Coluna**, **Prateleira** e **Andar** para localização detalhada.",
        "Adicione uma **Descrição** para facilitar a identificação (ex: Câmara fria, Área de fraturados).",
        "Clique em **Salvar** para confirmar.",
        "💡 Para inativar um local, use o botão vermelho na linha do cadastro.",
        "⚠️ Locais inativos não aparecem para seleção ao registrar novos lotes."
      ]
    },
    {
      "id": "estoque-separacao",
      "categoria": "produtos",
      "titulo": "Como separar um pedido e registrar os lotes usados?",
      "tags": [
        "separação",
        "picking",
        "fefo",
        "lote",
        "armazém",
        "anvisa",
        "fila",
        "leitor",
        "código de barras",
        "bipar",
        "dois lotes",
        "dividir lote"
      ],
      "passos": [
        "No menu, acesse **Estoque → Separação de Pedidos**.",
        "A tela exibe a fila com todos os pedidos aguardando separação.",
        "Clique em **Iniciar** para assumir a separação de um pedido (status muda para 'Em Separação').",
        "Na tela do pedido, o sistema já preenche os lotes de cada produto começando pelo que vence primeiro, com a quantidade de cada lote e o **local** (rua, coluna, prateleira) onde buscar.",
        "Se o lote que vence primeiro não tem a quantidade toda, o item já vem dividido em dois ou mais lotes — por exemplo, 6 de um lote e 4 do seguinte.",
        "Para conferir com o leitor, bipe ou digite o número do lote no campo **Bipe ou digite o número do lote**: o lote aparece como **conferido**. Se bipar outro lote do mesmo produto, ele entra no lugar do sugerido.",
        "Você pode trocar o lote no campo de seleção, mudar a quantidade, usar **Adicionar lote** ou remover um lote pela lixeira.",
        "Ao terminar, clique em **Concluir Separação**.",
        "⚠️ Produto marcado com **Controle de lote** só sai com a quantidade toda distribuída em lotes. Lote vencido não aparece e não pode sair.",
        "✅ Ao concluir, o saldo de cada lote é baixado e fica registrado no extrato do lote para qual cliente ele saiu.",
        "💡 Se a venda for excluída, voltar para orçamento ou tiver os itens alterados depois de separada, o saldo volta para os lotes e o pedido volta para a fila.",
        "💡 Este fluxo é exclusivo para empresas com o Módulo ANVISA ativo (código AFE preenchido)."
      ]
    },
    {
      "id": "estoque-lotes",
      "categoria": "produtos",
      "titulo": "Como controlar lotes e datas de validade?",
      "tags": [
        "lote",
        "validade",
        "vencimento",
        "fefo",
        "rastreabilidade",
        "anvisa",
        "fabricação",
        "extrato",
        "recolhimento",
        "recall",
        "conferência",
        "para quem vendi"
      ],
      "passos": [
        "No menu, acesse **Estoque → Controle de Lotes**.",
        "A aba **Por Produto** já abre com todos os lotes que têm saldo. Para ver só um produto, busque pelo nome ou código.",
        "O badge colorido indica a situação: 🟢 verde (OK), 🟡 amarelo (próximo do vencimento), 🔴 vermelho (vencido).",
        "Os lotes entram sozinhos quando você importa a NF-e de compra e o fornecedor informou o lote na nota. Para estoque antigo, clique em **Novo Lote** e preencha número, validade, quantidade e NF de entrada.",
        "Clique no ícone de **extrato** ao lado do lote para ver de qual fornecedor ele veio e para quais clientes saiu, com data, documento e saldo — é o que você precisa num recolhimento da ANVISA.",
        "A aba **Alertas de Vencimento** lista os lotes de todos os produtos que estão perto de vencer ou já venceram.",
        "💡 Clique no ícone de etiqueta (🏷️) num lote vencendo para criar rapidamente uma promoção para o produto.",
        "A aba **Conferência com o estoque** compara o estoque de cada produto com a soma dos lotes. O que já foi vendido e ainda espera separação entra na conta.",
        "✅ Toda segunda-feira de manhã, administrador, gerente, estoque e comprador recebem por e-mail a lista de lotes vencendo.",
        "⚠️ O prazo de alerta (padrão 90 dias) pode ser configurado nas informações da empresa."
      ]
    },
    {
      "id": "estoque-promocoes",
      "categoria": "produtos",
      "titulo": "Como criar promoções e descontos especiais?",
      "tags": [
        "promoção",
        "desconto",
        "oferta",
        "preço especial",
        "vencimento",
        "vigência"
      ],
      "passos": [
        "No menu, acesse **Estoque → Promoções**.",
        "Clique em **Nova Promoção** para criar uma promoção.",
        "Selecione o **Produto** que receberá o desconto.",
        "Informe o **Desconto (%)** — por exemplo, 15 para 15% de desconto.",
        "Preencha o **Motivo** com uma descrição livre (ex: 'Vencimento próximo', 'Promoção de aniversário', 'Queima de estoque').",
        "Defina o período de vigência com **Início** e **Fim da Vigência**.",
        "✅ A promoção ficará **Ativa** automaticamente durante o período definido e **Expirada** após o término.",
        "💡 Marque **Enquanto durar o estoque** para a promoção parar assim que o saldo acabar, mesmo antes da data final. Se o estoque voltar dentro do período, ela volta a valer.",
        "💡 Para criar uma promoção rapidamente para um produto com lote vencendo, acesse **Estoque → Controle de Lotes**, aba **Alertas de Vencimento**, e clique no ícone de etiqueta ao lado do lote.",
        "⚠️ Apenas Gerente, Administrador e Super Admin podem criar ou editar promoções. Vendedores têm acesso somente de leitura."
      ]
    },
    {
      "id": "vendas-grupos-clientes",
      "categoria": "vendas",
      "titulo": "Como agrupar clientes para faturamento em conjunto?",
      "tags": [
        "grupo de clientes",
        "faturamento periódico",
        "consolidar notas",
        "múltiplos cnpj",
        "dentista",
        "clínica"
      ],
      "passos": [
        "No menu, acesse **Vendas → Grupos de Clientes**.",
        "Clique em **Novo Grupo** e informe um **Nome** para identificar o grupo (ex: 'Dr. Silva — Clínicas').",
        "No campo de busca, procure os clientes pelo nome e clique em **Adicionar** para incluir cada um.",
        "Marque o **interruptor Principal** do membro que será o **destinatário da NF-e** (obrigatório ter exatamente um).",
        "✅ Clique em **Salvar**. O grupo ficará disponível no Faturamento Periódico.",
        "⚠️ O membro marcado como principal precisa ter endereço completo cadastrado para emissão da NF-e.",
        "💡 Use grupos quando um mesmo cliente realiza compras com vários CNPJs diferentes e quer receber uma única nota consolidada."
      ]
    },
    {
      "id": "vendas-faturamento-periodico",
      "categoria": "vendas",
      "titulo": "Como faturar as vendas do mês de um cliente em uma única nota?",
      "tags": [
        "faturar o mês",
        "faturamento mensal",
        "faturamento periódico",
        "nota consolidada",
        "nota única",
        "fim do mês",
        "grupo de clientes",
        "nfe agrupada",
        "clínica",
        "convênio"
      ],
      "passos": [
        "No menu, acesse **Vendas → Faturar o Mês**.",
        "Em **Clientes que faturam no fim do mês**, adicione o cliente. A partir daí, as vendas dele não geram conta a receber na hora: a cobrança sai só na nota do mês.",
        "Escolha o **mês**. A tela mostra um cartão para cada cliente (ou grupo de clientes) com as vendas do período e o total.",
        "Marque as vendas que entram e clique em **Gerar NF-e do mês**. O sistema abre a nota criada, com todos os itens e lotes das vendas.",
        "✅ Revise e transmita a nota normalmente. Quando ela for autorizada, é criada uma única conta a receber com o valor total.",
        "💡 Para juntar várias unidades do mesmo cliente (filiais, consultórios), crie um **Grupo de Clientes**. A nota sai no nome do membro **Principal** do grupo.",
        "⚠️ Venda que ainda está aguardando separação aparece desmarcada e não entra na nota até ser separada.",
        "⚠️ Venda que já gerou conta a receber própria (feita antes de o cliente ser marcado) também não entra: fature essa pela própria venda, para não cobrar duas vezes."
      ]
    },
    {
      "id": "importacao-dados",
      "categoria": "importacao",
      "titulo": "Como importar dados de outro sistema para o ERP?",
      "tags": [
        "importar",
        "migração",
        "outro sistema",
        "planilha",
        "conta azul"
      ],
      "passos": [
        "Abra **Configurações** › **Importar Dados**.",
        "Selecione o tipo de dado a importar: produtos, clientes, notas fiscais, etc.",
        "Faça o upload do arquivo (planilha Excel ou XML, conforme o tipo).",
        "O sistema valida os dados e exibe um resumo antes de importar.",
        "Confirme a importação.",
        "💡 Para importar histórico de NF-e do Conta Azul, use **Configurações › Importar Dados**."
      ]
    },
    {
      "id": "importacao-lista-cliente",
      "categoria": "importacao",
      "titulo": "Como importar a lista de peças que o cliente enviou?",
      "tags": [
        "importar",
        "lista",
        "cliente",
        "peças",
        "orçamento",
        "pedido"
      ],
      "passos": [
        "No menu, acesse **Ferramentas → Importar Lista do Cliente**.",
        "Faça o upload do arquivo enviado pelo cliente (PDF ou Excel).",
        "O sistema tenta identificar os produtos automaticamente pelo código.",
        "Revise os itens identificados e corrija os que não foram encontrados.",
        "Confirme. Os itens são convertidos em um orçamento ou pedido automaticamente.",
        "💡 O sistema é compatível com listas de alguns fornecedores específicos como Tem TratorPeças."
      ]
    },
    {
      "id": "relatorios-abrir",
      "categoria": "relatorios",
      "titulo": "Como acessar e abrir um relatório?",
      "tags": [
        "relatório",
        "relatorios",
        "vendas",
        "financeiro",
        "estoque",
        "dre",
        "favorito"
      ],
      "passos": [
        "Acesse o menu **Relatórios**.",
        "A primeira aba é a **Visão Geral**: um painel com gráficos resumidos de faturamento, DRE, orçamentos e top clientes.",
        "Na aba **Todos os relatórios**, os relatórios estão organizados em categorias: DRE, Fluxo de Caixa, Análise Financeira, Vendas, Compras e Estoque.",
        "Expanda a categoria desejada clicando sobre ela.",
        "Clique em **Abrir relatório** ao lado do item desejado.",
        "💡 Relatórios marcados como **Em breve** ainda estão em desenvolvimento.",
        "✅ Use a **estrela** para salvar relatórios favoritos na aba Favoritos."
      ]
    },
    {
      "id": "relatorios-baixar-pdf",
      "categoria": "relatorios",
      "titulo": "Como baixar um relatório em PDF?",
      "tags": [
        "pdf",
        "baixar",
        "imprimir",
        "exportar",
        "salvar relatório",
        "enviar para contador",
        "download"
      ],
      "passos": [
        "Acesse o menu **Relatórios**.",
        "Abra o relatório em **Relatórios** e ajuste os filtros (período, ano, busca, status) do jeito que quer ver.",
        "Clique em **Baixar PDF**, ao lado do botão **Atualizar** (ou do seletor de ano).",
        "✅ O PDF sai com o logo e o nome da empresa, os filtros usados, os totais e a tabela — exatamente o que está na tela.",
        "💡 Nos relatórios com gráfico, o PDF traz a tabela com os números de cada mês."
      ]
    },
    {
      "id": "relatorios-historico-conta-azul",
      "categoria": "relatorios",
      "titulo": "Os relatórios mostram as vendas e compras que fiz na Conta Azul?",
      "tags": [
        "conta azul",
        "histórico",
        "notas antigas",
        "importadas",
        "vendas antigas",
        "compras antigas",
        "faturamento antigo"
      ],
      "passos": [
        "Acesse o menu **Relatórios**.",
        "Sim. As notas importadas da Conta Azul entram nos relatórios de vendas (por mês, por cliente, relação detalhada), de compras (por mês, relação, produtos por fornecedor), na Curva ABC, no Giro de estoque, no DRE e no Painel.",
        "✅ Só entram notas de venda e de compra. Devoluções, remessas e retornos ficam de fora.",
        "✅ Uma nota que existe na Conta Azul e também no ERP conta uma vez só.",
        "💡 Na **Relação detalhada das vendas**, essas vendas aparecem com pagamento **Conta Azul (histórico)**. Na **Relação detalhada das compras**, a nota aparece como **NF ... · Conta Azul**.",
        "⚠️ **Margem por mês**, **Produtos vendidos com custo e margem** e **Lucratividade por venda** mostram só as vendas do ERP, porque o custo da época das vendas antigas não foi importado."
      ]
    },
    {
      "id": "relatorios-dre",
      "categoria": "relatorios",
      "titulo": "O que mostra o Resultado (DRE) e como ler?",
      "tags": [
        "dre",
        "resultado",
        "lucro",
        "prejuízo",
        "receita",
        "custo",
        "cmv",
        "despesa",
        "margem",
        "imposto",
        "investimento",
        "quanto sobrou",
        "demonstrativo"
      ],
      "passos": [
        "Acesse **Financeiro › Resultado (DRE)**. Escolha **Últimos meses** (6, 12, 24 ou 36) ou **Por ano**.",
        "**Receita bruta**: vendas do sistema (sem as canceladas, remessas, comodato e bonificação), notas importadas da Conta Azul, notas emitidas sem venda, fretes (CT-e), contratos e receitas lançadas com categoria.",
        "**Impostos sobre vendas e devoluções**: DAS, ICMS, ISS, PIS e COFINS lançados no Financeiro, mais os descontos dados no recebimento.",
        "**Custo das mercadorias vendidas**: o custo de cada produto no dia da venda vezes a quantidade (vendas antigas usam o custo médio de hoje). Compra que ficou no estoque não entra aqui.",
        "**Despesas**: as contas a pagar, separadas em Pessoal, Estrutura, Administrativas, Vendas e marketing, Taxas, Veículos e Outras.",
        "**Juros e rendimentos**: juros e multas pagos por atraso, juros recebidos de clientes e descontos ganhos de fornecedores.",
        "**Lucro líquido** é o que a empresa ganhou no período.",
        "Abaixo do lucro aparece **para onde foi o dinheiro**: investimentos (máquinas, veículos, computadores, reformas), retiradas dos sócios e empréstimos. Eles não mudam o lucro, mas mostram quanto sobrou de fato.",
        "💡 Clique num grupo (ex.: **Pessoal**) para ver as categorias dele, e num valor para ver os lançamentos que formam aquele número.",
        "⚠️ Se aparecer o aviso de contas **sem categoria**, clique em **Classificar** e escolha a categoria de cada uma. Sem isso, o DRE fica incompleto.",
        "⚠️ Se aparecer o aviso de **itens vendidos sem custo**, cadastre o custo nesses produtos. Sem custo, o lucro aparece maior do que é.",
        "✅ Cada conta entra no mês de referência (data de emissão). Juros, multas e descontos entram no mês do pagamento."
      ]
    },
    {
      "id": "relatorios-inadimplentes",
      "categoria": "relatorios",
      "titulo": "Como ver os clientes com parcelas em atraso?",
      "tags": [
        "inadimplente",
        "atraso",
        "cobrança",
        "parcela",
        "receber",
        "vencido"
      ],
      "passos": [
        "Acesse o menu **Relatórios** e expanda a categoria **Análise Financeira**.",
        "Clique em **Análise de inadimplentes**.",
        "O relatório lista todas as parcelas vencidas ainda em aberto ou pagas só em parte (pelo valor que falta receber), com o número de dias de atraso.",
        "O painel **Maiores inadimplentes** mostra os 5 clientes com maior valor em atraso.",
        "Use a barra de pesquisa para filtrar por nome do cliente ou número do documento.",
        "💡 Parcelas com mais de 60 dias são destacadas em vermelho escuro."
      ]
    },
    {
      "id": "relatorios-curva-abc",
      "categoria": "relatorios",
      "titulo": "O que é a Curva ABC de produtos?",
      "tags": [
        "curva abc",
        "abc",
        "produto",
        "ranking",
        "faturamento",
        "estoque"
      ],
      "passos": [
        "Acesse o menu **Relatórios**.",
        "A **Curva ABC** classifica os produtos pela sua contribuição no faturamento total.",
        "**Curva A** (verde): produtos que representam ~70% do faturamento. São os mais estratégicos.",
        "**Curva B** (azul): produtos que representam ~20% do faturamento.",
        "**Curva C** (cinza): produtos com menor impacto, representam ~10%.",
        "Use o relatório para focar estoque e negociação nos produtos da Curva A.",
        "⚠️ O cálculo considera apenas produtos que tiveram vendas no ano selecionado."
      ]
    },
    {
      "id": "relatorios-estoque",
      "categoria": "relatorios",
      "titulo": "Como ver a posição atual do meu estoque?",
      "tags": [
        "estoque",
        "posição",
        "saldo",
        "abaixo mínimo",
        "valor",
        "produto"
      ],
      "passos": [
        "Acesse o menu **Relatórios** e expanda a categoria **Estoque**.",
        "Clique em **Posição de estoque**.",
        "A tabela exibe todos os produtos ativos com: quantidade disponível, custo unitário, preço de venda e valor total em estoque.",
        "Produtos **abaixo do mínimo** são sinalizados em amarelo.",
        "Produtos **sem estoque** são sinalizados em vermelho.",
        "Use o filtro **Abaixo do mínimo** para ver apenas os itens que precisam ser repostos.",
        "💡 O valor do estoque é calculado com base no **custo cadastrado** de cada produto."
      ]
    },
    {
      "id": "relatorios-fluxo",
      "categoria": "relatorios",
      "titulo": "Como ver o fluxo de caixa da empresa?",
      "tags": [
        "fluxo de caixa",
        "entradas",
        "saídas",
        "saldo",
        "mensal",
        "diário",
        "previsão"
      ],
      "passos": [
        "Acesse o menu **Relatórios** e expanda a categoria **Fluxo de Caixa**.",
        "Escolha **Fluxo de caixa mensal** para ver entradas e saídas mês a mês ao longo do ano.",
        "Escolha **Fluxo de caixa diário** para ver movimentações dia a dia em um período específico.",
        "Os valores são baseados nas **datas de vencimento** dos títulos financeiros (contas a receber e a pagar).",
        "💡 O fluxo diário mostra o **saldo acumulado** ao final de cada dia com movimento.",
        "⚠️ Títulos sem data de vencimento definida não aparecem no fluxo.",
        "✅ Contas canceladas não entram no fluxo de caixa."
      ]
    },
    {
      "id": "relatorios-dre-analitico",
      "categoria": "relatorios",
      "titulo": "Como comparar o resultado de dois anos?",
      "tags": [
        "DRE",
        "analítico",
        "comparação",
        "horizontal",
        "vertical",
        "variação",
        "resultado"
      ],
      "passos": [
        "Acesse o menu **Relatórios** e expanda a categoria **DRE – Resultado do Exercício**.",
        "Clique em **DRE com análise vertical e horizontal**.",
        "Selecione o **Ano base** (período principal) e o **Comparar com** (ano anterior ou outro ano).",
        "A coluna **Var. Receita** mostra o crescimento percentual da receita entre os dois anos.",
        "A coluna **% CMV** mostra o custo da mercadoria como percentual da receita (análise vertical).",
        "💡 Variações em verde indicam melhora; em vermelho indicam piora no período."
      ]
    },
    {
      "id": "relatorios-contas",
      "categoria": "relatorios",
      "titulo": "Como ver todas as contas a receber e pagar juntas?",
      "tags": [
        "contas",
        "receber",
        "pagar",
        "títulos",
        "vencimento",
        "consolidado"
      ],
      "passos": [
        "Acesse o menu **Relatórios** e expanda a categoria **Análise Financeira**.",
        "Clique em **Relação de contas a receber / pagar**.",
        "Defina o período pelo **Data início** e **Data fim** e clique em **Atualizar**.",
        "Use os botões **Todos / A Receber / A Pagar** para filtrar por tipo.",
        "O campo de busca localiza títulos por nome da pessoa ou número do documento.",
        "💡 O **Saldo Previsto** mostra a diferença entre recebimentos e pagamentos do período.",
        "✅ Contas canceladas ficam fora da lista e dos totais. Para vê-las, use o filtro **Status → Cancelado** em Recebimentos ou Pagamentos."
      ]
    },
    {
      "id": "relatorios-margem",
      "categoria": "relatorios",
      "titulo": "Como calcular a margem de lucro das vendas?",
      "tags": [
        "margem",
        "lucro bruto",
        "CMV",
        "custo",
        "receita",
        "rentabilidade"
      ],
      "passos": [
        "Acesse o menu **Relatórios** e expanda a categoria **Vendas**.",
        "Clique em **Gráfico de lucro bruto e margem por mês**.",
        "Selecione o ano desejado com as setas.",
        "O CMV é calculado como: **custo cadastrado do produto × quantidade vendida**.",
        "A **margem bruta** é: (receita − CMV) ÷ receita × 100.",
        "⚠️ Para resultados precisos, certifique-se de que o **valor de custo** está preenchido em cada produto."
      ]
    },
    {
      "id": "relatorios-giro",
      "categoria": "relatorios",
      "titulo": "Como saber quais produtos têm maior rotatividade?",
      "tags": [
        "giro",
        "rotatividade",
        "estoque",
        "movimentação",
        "lento",
        "alto giro"
      ],
      "passos": [
        "Acesse o menu **Relatórios** e expanda a categoria **Estoque**.",
        "Clique em **Giro de estoque**.",
        "O índice de giro é calculado como: **quantidade vendida ÷ estoque atual**.",
        "Produtos com giro **≥ 2×** são classificados como **Alto** (boa rotatividade).",
        "Produtos com giro **1–2×** são **Médio**, e abaixo de **1×** são **Baixo**.",
        "Produtos com estoque mas **sem nenhuma venda** aparecem com giro zero.",
        "💡 Use esse relatório para identificar produtos que estão parados e podem precisar de promoção ou descontinuação."
      ]
    },
    {
      "id": "relatorios-visao-geral",
      "categoria": "relatorios",
      "titulo": "O que mostra a aba Visão Geral dos relatórios?",
      "tags": [
        "visão geral",
        "dashboard",
        "gráficos",
        "faturamento",
        "DRE",
        "orçamentos",
        "clientes",
        "resumo"
      ],
      "passos": [
        "Acesse o menu **Relatórios**. A primeira aba que abre é a **Visão Geral**.",
        "O painel exibe 5 indicadores no topo: **Faturamento** e **Lucro Líquido** (últimos 12 meses), **Inadimplência** (valor em atraso), **Orçamentos em aberto** e **Ticket médio**.",
        "O gráfico de **Faturamento mensal** mostra as barras dos últimos 12 meses.",
        "O gráfico de **Situação dos Orçamentos** (donut) exibe a proporção entre abertos, aprovados, perdidos e expirados.",
        "O gráfico de **DRE — Receita vs Lucro** compara as linhas de receita e lucro líquido mês a mês.",
        "O painel de **Top 5 Clientes** mostra as barras horizontais dos clientes com maior faturamento no período.",
        "💡 Clique em qualquer gráfico para ir direto ao relatório detalhado correspondente."
      ]
    },
    {
      "id": "relatorios-vendas-rolling",
      "categoria": "relatorios",
      "titulo": "Como ver o faturamento dos últimos meses sem fixar um ano?",
      "tags": [
        "vendas por mês",
        "janela deslizante",
        "rolling",
        "12 meses",
        "período",
        "faturamento",
        "total"
      ],
      "passos": [
        "Acesse o menu **Relatórios**, expanda a categoria **Vendas** e clique em **Total de vendas por mês**.",
        "Por padrão o relatório abre no modo **Janela deslizante**: exibe os últimos N meses a partir de hoje, independente do ano.",
        "Use o seletor **12 / 24 / 36 / 48 / 60 meses** para ampliar ou reduzir a janela.",
        "O período exibido aparece no cabeçalho (ex: **Jan/25 – Jun/26**).",
        "Para ver um ano específico, clique em **Por ano** e use as setas para navegar entre os anos.",
        "💡 O modo **Janela deslizante** é ideal para acompanhar tendências de crescimento sem se prender ao início do ano fiscal."
      ]
    },
    {
      "id": "dashboard-orcamentos-topitens",
      "categoria": "relatorios",
      "titulo": "Como usar os gráficos de orçamentos e top itens no painel inicial?",
      "tags": [
        "painel",
        "dashboard",
        "orçamentos",
        "top itens",
        "donut",
        "mensal",
        "anual",
        "mais vendido"
      ],
      "passos": [
        "Acesse o menu **Dashboard**.",
        "No **Painel inicial**, a segunda linha exibe quatro cards com gráficos em formato donut.",
        "O card **Top Itens — 12 meses** mostra os 5 produtos mais vendidos em quantidade nos últimos 12 meses. Passe o mouse sobre o ponto colorido na legenda para ver o código do produto. Clique em um segmento do donut para ver nome, quantidade e código no centro.",
        "O card **Orçamentos** exibe a distribuição de status (Abertos, Aprovados, Perdidos, Expirados).",
        "Use os botões **Mês / Ano** no card de Orçamentos para alternar entre visão mensal e visão anual.",
        "No modo **Mês**, use as setas **‹ ›** para navegar entre os meses e ver a distribuição de cada período.",
        "No modo **Ano**, as setas navegam entre os anos.",
        "💡 Os dados do Top Itens são atualizados automaticamente a cada acesso ao painel — nenhuma ação é necessária."
      ]
    },
    {
      "id": "transportadoras-nova",
      "categoria": "fornecedores",
      "titulo": "Como cadastrar uma transportadora?",
      "tags": [
        "transportadora",
        "frete",
        "entrega",
        "carrier",
        "logística",
        "CNPJ transportadora"
      ],
      "passos": [
        "No menu, acesse **Fornecedores → Transportadoras** (ou busque por 'Transportadoras' no menu).",
        "Clique em **Nova Transportadora**.",
        "Preencha o **CNPJ** da transportadora — o sistema tentará buscar os dados automaticamente pela Receita Federal.",
        "Informe a **Razão Social**, **Nome Fantasia**, **IE** (Inscrição Estadual) e **Endereço**.",
        "Adicione os dados de **Contato**: nome, telefone e e-mail.",
        "✅ Clique em **Salvar**.",
        "💡 Após cadastrada, a transportadora ficará disponível para seleção na emissão de notas fiscais (campo **Transportador** na NF-e)."
      ]
    },
    {
      "id": "financeiro-boleto-cora",
      "categoria": "financeiro",
      "titulo": "Como ligar a conta do banco Cora para emitir boletos?",
      "tags": [
        "cora",
        "banco cora",
        "boleto",
        "pix",
        "integração",
        "certificado",
        "pem",
        "key",
        "client id",
        "conta pj",
        "cobrança"
      ],
      "passos": [
        "No app ou site do Cora, vá em **Conta → Integrações via APIs** e escolha **Integração Direta**. Anote o **Client ID** e baixe os dois arquivos: o **certificado (.pem)** e a **chave privada (.key)**.",
        "No sistema, abra **Configurações › Minha Empresa → Contas bancárias** e edite (ou cadastre) a conta do Cora.",
        "Em **Provedor de cobrança**, escolha **Cora**. Preencha o **Client ID** e envie o **certificado (.pem)** e a **chave privada (.key)** nos botões **Selecionar arquivo**.",
        "Deixe o ambiente em **Produção** e salve.",
        "💡 Ao escolher o **Provedor de cobrança** (Cora, Banco Inter, Sicoob ou Asaas) aparece o link **Passo a passo (PDF)** com o que fazer no banco e em cada campo da tela.",
        "✅ Pronto: os boletos dessa conta saem pelo Cora com QR Code Pix junto — o cliente paga por boleto ou por Pix, e a baixa entra sozinha na sincronização.",
        "⚠️ O Cora só emite boleto a partir de R$ 5,00. O certificado e a chave de teste não funcionam em produção (e vice-versa)."
      ]
    },
    {
      "id": "financeiro-boleto",
      "categoria": "financeiro",
      "titulo": "Como emitir e acompanhar boletos bancários?",
      "tags": [
        "boleto",
        "cobrança",
        "banco",
        "Inter",
        "Asaas",
        "Sicoob",
        "Cora",
        "emitir boleto",
        "segunda via",
        "vencimento boleto",
        "boleto na venda",
        "boleto sem nota",
        "boleto da nota",
        "gerar cobrança",
        "ver boleto",
        "boleto pago",
        "botão sumiu"
      ],
      "passos": [
        "No menu, acesse **Financeiro → Boletos emitidos**.",
        "Os boletos são gerados automaticamente ao faturar uma venda com condição a prazo — se a conta bancária estiver configurada para emissão de boletos.",
        "Para emitir um boleto avulso, clique em **Novo Boleto**, selecione o **Título** (conta a receber) e confirme.",
        "💡 Dá para emitir o boleto sem passar pelo Financeiro: na tela da **venda** (de produto ou de serviço), clique em **Emitir Boleto** na parcela. Na **NF-e**, use **Ações › Gerar cobrança (boleto)** na parcela. Na **NFS-e**, use **Emitir Boleto** em **Contas a receber**. Serve também para o cliente que não quer nota.",
        "💡 No Financeiro, a lista abre no mês atual. Se a parcela vence em outro mês, troque o período (ou escolha **Todos**) para encontrá-la.",
        "⚠️ Se a parcela já tem um boleto **em aberto**, o botão vira **Ver boleto**: ali você baixa o PDF, copia a linha digitável ou cancela. Só depois de cancelar aparece a opção de emitir outro.",
        "⚠️ Se a parcela já tem um boleto **pago**, não é possível emitir outro. O botão mostra **Boleto pago**, só para baixar o PDF.",
        "💡 O sistema suporta emissão via **Banco Inter**, **Asaas** ou **Sicoob** (API). Configure o **Provedor** e as credenciais na conta bancária em **Configurações → Minha Empresa → Contas Bancárias**.",
        "Para baixar o PDF do boleto, clique no ícone de download na linha do boleto desejado.",
        "⚠️ Boletos emitidos têm validade. Para emitir uma segunda via com nova data, primeiro cancele o boleto vencido no **X** e depois emita outro. O sistema não deixa a mesma parcela ter dois boletos valendo.",
        "⚠️ Se aparecer em vermelho que **o cliente pode ter pago duas vezes**, o boleto foi pago e a parcela já estava recebida. Confira o extrato do banco e combine a devolução ou um crédito com o cliente.",
        "💡 Boleto com **erro** mostra o motivo que o banco informou. Corrija o dado e emita de novo.",
        "✅ Para boletos emitidos via **Asaas**, a baixa é automática: assim que o cliente paga, o sistema recebe a confirmação direto do banco/emissor e já marca a parcela como paga no Financeiro — sem precisar conferir e dar baixa manualmente.",
        "✅ Nos boletos do **Banco Inter**, o sistema confere o banco sozinho a cada 2 horas: o boleto que o cliente pagou recebe a baixa automática, com a **data em que o cliente pagou** e o **valor que o banco recebeu** (com multa e juros, se houver). Para não esperar, clique em **Atualizar** na tela de boletos.",
        "💡 Ao registrar o recebimento de uma parcela que tem boleto, a **Forma de pagamento** já vem como **Boleto Bancário**. Se o cliente pagou de outro jeito, troque a forma.",
        "⚠️ O cliente pagou de outro jeito (PIX, dinheiro)? Clique no **X** para cancelar o boleto no banco e só depois informe o recebimento. Se ele pagou o próprio boleto, informe o recebimento com a forma **Boleto Bancário**.",
        "💡 Boleto vencido também pode ser cancelado.",
        "⚠️ Boletos emitidos direto no site ou no aplicativo do banco, fora do sistema, não estão ligados a um título: dê baixa neles manualmente em **Financeiro → A receber**."
      ]
    },
    {
      "id": "financeiro-regua-cobranca",
      "categoria": "financeiro",
      "titulo": "Como funciona a cobrança automática de boletos vencidos?",
      "tags": [
        "régua de cobrança",
        "cobrança",
        "boleto vencido",
        "lembrete",
        "aviso",
        "inadimplência",
        "negativar",
        "Serasa",
        "protesto",
        "cartório"
      ],
      "passos": [
        "Acesse o menu **Financeiro › Régua de cobrança**.",
        "Em **Configurações → Minha Empresa → Contas Bancárias**, abra a conta que emite os boletos e ative a **Régua de Cobrança**.",
        "Defina os prazos, em dias de atraso: **Lembrete** (e-mail amigável), **Aviso** (e-mail mais firme) e **Negativação** (quando o boleto fica disponível para escalonar).",
        "💡 O lembrete e o aviso são enviados por e-mail **automaticamente** para o cliente, uma vez por dia, sem precisar de nenhuma ação sua.",
        "Passado o prazo de negativação, o boleto aparece em **Financeiro → Régua de Cobrança**.",
        "Nessa tela, para cada boleto você escolhe: **Negativar (Serasa)** — registra a dívida nos órgãos de proteção ao crédito — ou **Protestar** — envia o título a protesto em cartório.",
        "⚠️ Negativar e protestar têm custo e consequência real para o cliente, por isso **nunca são automáticos** — sempre exigem a sua confirmação nesta tela.",
        "Se o cliente pagar ou negociar antes, use o **X** para tirar o boleto da fila.",
        "💡 Parcela já recebida ou cancelada no Financeiro sai da cobrança sozinha.",
        "⚠️ Cliente sem e-mail no cadastro não recebe o lembrete nem o aviso. Preencha o e-mail em **Cadastros › Clientes**: o sistema tenta de novo no dia seguinte.",
        "💡 Se a negativação ou o protesto for recusado, o motivo aparece na linha do boleto, que continua na fila.",
        "✅ Negativação e protesto são feitos pelo provedor Asaas — a conta bancária precisa estar com o provedor **Asaas** configurado (o Banco Inter não oferece esse serviço por integração)."
      ]
    },
    {
      "id": "financeiro-consulta-serasa",
      "categoria": "financeiro",
      "titulo": "Como consultar o Serasa de um cliente?",
      "tags": [
        "Serasa",
        "consulta",
        "crédito",
        "score",
        "análise de crédito",
        "restrição",
        "relatório",
        "cliente"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Clientes** e abra o cliente.",
        "Abra o cadastro do cliente e clique em **Histórico do Cliente**.",
        "Na seção **Consulta Serasa**, clique em **Consultar Serasa**.",
        "⚠️ Cada consulta tem um custo cobrado pelo Asaas — por isso é uma ação manual, feita só quando você decide.",
        "O relatório fica salvo no histórico do cliente; use **Baixar relatório** para ver o PDF completo a qualquer momento.",
        "✅ A consulta usa a conta bancária com provedor **Asaas** configurado. Quem pode consultar são os perfis que gerenciam crédito (Administrador e Financeiro)."
      ]
    },
    {
      "id": "produtos-kit",
      "categoria": "produtos",
      "titulo": "Como criar um kit de produtos?",
      "tags": [
        "kit",
        "composição",
        "produto composto",
        "bundle",
        "conjunto",
        "kit dentro de kit"
      ],
      "passos": [
        "No menu, acesse **Estoque → Produtos**.",
        "Clique em **Novo Produto** ou abra um produto existente para editar.",
        "No campo **Formato**, selecione **Kit**.",
        "✅ Uma seção de composição aparecerá abaixo do formulário.",
        "Clique em **Adicionar item ao kit** e busque o produto componente pelo nome ou código.",
        "Informe a **Quantidade** de cada componente dentro do kit.",
        "💡 Kits podem conter outros kits — o sistema suporta composição hierárquica.",
        "⚠️ O kit não tem estoque próprio — ao vender um kit, o sistema deduz o estoque de cada componente individualmente.",
        "✅ Salve o produto. Ao incluir o kit em um orçamento, os componentes são listados automaticamente."
      ]
    },
    {
      "id": "produtos-conversao-cx",
      "categoria": "produtos",
      "titulo": "Como configurar a conversão de caixa em unidades (CX → UN)?",
      "tags": [
        "caixa",
        "unidade",
        "conversão",
        "cx",
        "fator conversão",
        "embalagem",
        "unidades por caixa"
      ],
      "passos": [
        "No menu, acesse **Estoque → Produtos** e abra o produto desejado para editar.",
        "No campo **Unidade**, selecione **CX** (ou a unidade de embalagem usada pelo fornecedor).",
        "No campo **Unidades por embalagem (CX→UN)**, informe quantas unidades existem em cada caixa. Ex: 1 CX = 100 UN → informe **100**.",
        "💡 O campo **Qtd/CX** aceita número com vírgula para produtos vendidos em peso ou volume. Ex: 1 balde = 3,6 LT → informe **3,6**.",
        "✅ Salve o produto.",
        "💡 Na próxima importação de NF de compra desse produto, o sistema detectará automaticamente a conversão e mostrará o badge **📦 X CX → Y UN** para confirmação.",
        "⚠️ Se deixar o valor em **1**, nenhuma conversão será aplicada — o estoque será lançado na mesma unidade da NF."
      ]
    },
    {
      "id": "compras-cx-unidades",
      "categoria": "compras",
      "titulo": "Como o sistema converte caixas em unidades ao importar uma NF?",
      "tags": [
        "caixa",
        "cx",
        "conversão",
        "unidades",
        "importação nf",
        "xml caixa",
        "estoque unidades"
      ],
      "passos": [
        "Acesse o menu **Compras › Importar XML**.",
        "Ao importar o XML de uma NF de compra, o sistema lê a **unidade comercial** (campo uCom) de cada item.",
        "Se a unidade for CX, CXA, PCT, FD ou similar, e o produto tiver **Unidades por embalagem** configurado (maior que 1), o sistema calcula automaticamente: **quantidade em estoque = qtd. de caixas × unidades por caixa**.",
        "Na tela de revisão da importação, cada item com conversão detectada exibe um badge azul: **📦 10 CX → 1.000 UN**.",
        "Clique no badge para **ativar ou desativar** a conversão por item.",
        "💡 O fator de conversão também é detectado automaticamente do próprio XML da NF (campo qTrib ÷ qCom). Se diferente do cadastrado no produto, o valor do XML prevalece.",
        "⚠️ O valor unitário é ajustado automaticamente: se 1 CX custa R$ 100 e tem 100 UN, o custo unitário fica R$ 1,00 por UN no estoque.",
        "✅ Ao confirmar a importação, o estoque é lançado já em unidades convertidas."
      ]
    },
    {
      "id": "importacao-cotacao-fornecedor",
      "categoria": "importacao",
      "titulo": "Como importar uma cotação enviada por um fornecedor?",
      "tags": [
        "cotação",
        "fornecedor",
        "lista de preços",
        "importar cotação",
        "planilha fornecedor",
        "preço fornecedor"
      ],
      "passos": [
        "No menu, acesse **Importação → Cotação de Fornecedor** (ou busque 'Importar Cotação').",
        "Clique em **Importar arquivo** e selecione o arquivo enviado pelo fornecedor (PDF de catálogo ou lista de preços).",
        "O sistema usará **OCR** para reconhecer os itens automaticamente.",
        "Revise os itens reconhecidos: código, descrição e preço. Corrija eventuais erros de leitura.",
        "Para cada item, o sistema tentará vincular ao produto cadastrado no seu estoque pelo código.",
        "💡 Itens não vinculados podem ser associados manualmente buscando pelo nome ou código interno.",
        "✅ Clique em **Confirmar** para salvar os preços atualizados nos produtos vinculados.",
        "⚠️ Se o mesmo código existir em mais de uma marca, o preço só muda no produto vinculado ou na marca informada na cotação."
      ]
    },
    {
      "id": "importacao-cotacao-lista-outro-fornecedor",
      "categoria": "importacao",
      "titulo": "Como pedir a mesma cotação para outro fornecedor?",
      "tags": [
        "cotação",
        "fornecedor",
        "comparar preço",
        "lista para cotar",
        "pedir cotação",
        "PDF",
        "Excel",
        "planilha",
        "Palmares",
        "Tratorpeças"
      ],
      "passos": [
        "Acesse o menu **Vendas › Cotação de fornecedor**.",
        "Importe a cotação do fornecedor em **Importar Cotação do Fornecedor** e avance até a tela de revisão dos itens.",
        "Confira a **quantidade** de cada item. Itens sem quantidade impedem a geração da lista.",
        "No rodapé, em **Lista para cotar em outro fornecedor**, clique em **PDF** ou **Excel**.",
        "✅ O arquivo traz só **Item**, **Qtde**, **Código** e **Descrição**, com os dados da sua empresa no cabeçalho. Os preços e marcas do fornecedor original não aparecem.",
        "💡 Se a mesma peça aparecer em mais de uma linha, ela entra uma vez só, com as quantidades somadas.",
        "Envie o arquivo para o outro fornecedor e, quando ele responder, importe a cotação dele para comparar."
      ]
    },
    {
      "id": "importacao-outros-sistemas",
      "categoria": "importacao",
      "titulo": "Como migrar dados de outro sistema de gestão para o ERP?",
      "tags": [
        "migração",
        "outro sistema",
        "erp anterior",
        "transferir dados",
        "importar sistema",
        "conta azul",
        "bling",
        "omie",
        "totvs"
      ],
      "passos": [
        "Acesse o menu **Configurações › Importar Dados** e escolha a origem dos dados.",
        "Exporte os dados do seu sistema atual: clientes, produtos e notas fiscais (consulte a documentação do sistema de origem).",
        "Na tela de migração, siga os passos guiados: importe na ordem **Clientes → Produtos → NF-e**.",
        "O sistema faz o de-para automático entre os campos do sistema de origem e o formato do ERP.",
        "⚠️ Revise os itens com alerta antes de confirmar — podem existir clientes duplicados ou produtos sem NCM.",
        "💡 A migração pode ser feita por etapas — não precisa fazer tudo de uma vez.",
        "✅ Após confirmar cada etapa, os dados ficam disponíveis no sistema imediatamente."
      ]
    },
    {
      "id": "importacao-planilha",
      "categoria": "importacao",
      "titulo": "Como importar dados por planilha?",
      "tags": [
        "planilha",
        "excel",
        "csv",
        "importar excel",
        "importar csv",
        "dados em massa"
      ],
      "passos": [
        "Abra **Configurações** › **Importar Dados** e escolha **Importar planilha de dados**.",
        "Escolha o tipo de dado a importar: **Produtos**, **Clientes** ou **Fornecedores**.",
        "Baixe o **modelo de planilha** clicando em **Baixar modelo CSV** — use-o para garantir o formato correto.",
        "Preencha a planilha com seus dados e salve em formato CSV (separado por vírgulas).",
        "Clique em **Selecionar arquivo** e escolha o CSV preenchido.",
        "O sistema fará a validação e mostrará um preview dos dados antes de confirmar.",
        "⚠️ Campos obrigatórios como CNPJ/CPF e nome devem estar preenchidos em todas as linhas.",
        "✅ Clique em **Confirmar importação** para salvar os dados."
      ]
    },
    {
      "id": "importacao-historico-nfe",
      "categoria": "importacao",
      "titulo": "Onde vejo as notas antigas que importei de outro sistema?",
      "tags": [
        "histórico nf-e",
        "historico",
        "notas antigas",
        "xml antigo",
        "outro sistema",
        "migração",
        "nf-e de compra",
        "nf-e de venda",
        "importar xml",
        "importar histórico"
      ],
      "passos": [
        "Acesse o menu **Configurações › Histórico NF-e**.",
        "As notas antigas entram por **Configurações** › **Importar Dados**, na opção **Importação a partir de XMLs de Notas Fiscais**.",
        "Para consultar, abra **Configurações** › **Histórico NF-e**.",
        "Escolha a aba **NF-e de Compra (Entrada)** ou **NF-e de Venda (Saída)**.",
        "Use **Buscar por parceiro...** para achar pelo nome do fornecedor ou do cliente. O total de notas e o valor somado aparecem acima da lista.",
        "Clique numa nota para ver os detalhes. No botão de três pontos da linha você também pode **Baixar PDF** da nota.",
        "💡 Essas notas servem de histórico (consulta, relatórios e preço de custo). Elas não são reenviadas à SEFAZ.",
        "⚠️ O botão de remover as NF-e de saída apaga **todas** as notas de venda importadas e não pode ser desfeito. Use só para reimportar os XMLs do zero."
      ]
    },
    {
      "id": "vendas-desconto",
      "categoria": "vendas",
      "titulo": "Como aplicar descontos em orçamentos e vendas?",
      "tags": [
        "desconto",
        "abatimento",
        "preço especial",
        "percentual",
        "valor desconto",
        "limite desconto"
      ],
      "passos": [
        "Acesse o menu **Vendas › Orçamentos e vendas** e abra o orçamento ou a venda.",
        "Ao criar ou editar um orçamento, role até a seção **Resumo Financeiro**.",
        "No campo **Desconto**, escolha o tipo: **Percentual** (ex: 10%) ou **Valor fixo** (ex: R$ 50,00).",
        "Informe o valor do desconto e pressione Enter — o total é recalculado automaticamente.",
        "⚠️ Cada perfil de usuário tem um **limite de desconto**, definido pelo administrador em **Configurações → Permissões** (se ninguém mudou: Vendedor 5%, Gerente/Financeiro 30%). O Administrador não tem limite.",
        "O limite vale para tudo junto: preço digitado no item, desconto do item e desconto geral, sempre comparados com o preço de tabela do produto.",
        "Se passar do limite, o sistema não salva e mostra qual item passou e qual é o valor mínimo permitido.",
        "💡 Descontos podem ser aplicados também **por item** — clique no ícone de etiqueta (🏷️) ao lado do item para definir o desconto individual.",
        "No orçamento de produto, o desconto do item em **R$** vale **por unidade**. Ex: 10 peças de R$ 100,00 com R$ 5,00 de desconto ficam em R$ 950,00.",
        "⚠️ No orçamento de produto, o item que já tem desconto próprio **não entra no desconto geral**. Se todos os itens já tiverem desconto, o desconto geral não é aplicado.",
        "No orçamento de serviço, o desconto geral continua valendo para todos os itens.",
        "✅ O desconto aplicado aparece no PDF do orçamento e na nota fiscal gerada."
      ]
    },
    {
      "id": "vendas-preco-promocional",
      "categoria": "vendas",
      "titulo": "Como funcionam os preços promocionais para o vendedor?",
      "tags": [
        "promoção",
        "preço promocional",
        "desconto produto",
        "badge promoção",
        "off",
        "vendedor promoção"
      ],
      "passos": [
        "Acesse o menu **Estoque › Promoções** para ver as promoções ativas.",
        "Quando um produto tem uma **promoção ativa** (criada em Estoque → Promoções), ele exibe automaticamente um badge **X% OFF** no orçamento.",
        "O preço promocional aparece como sugestão abaixo do campo de valor: clique nele para aplicar o preço com desconto.",
        "⚠️ Quando um item está em promoção, o campo de preço é **bloqueado** para Vendedores — o desconto já foi definido pelo gestor.",
        "Se você for **Gerente** e precisar alterar o preço de um item em promoção, clique no cadeado 🔒 e informe a senha do Administrador para autorizar a alteração.",
        "💡 O total do orçamento mostra a economia potencial caso todos os preços promocionais sejam aplicados.",
        "✅ O preço promocional é válido durante o período da promoção e visível para todos os usuários que acessam o orçamento."
      ]
    },
    {
      "id": "servicos-tecnico-cadastro",
      "categoria": "servicos",
      "titulo": "Como cadastrar um técnico?",
      "tags": [
        "técnico",
        "cadastro",
        "serviços",
        "manutenção",
        "campo",
        "usuário",
        "acesso",
        "login"
      ],
      "passos": [
        "No menu, acesse **Serviços → Técnicos** e clique em **Novo Técnico**.",
        "No campo **Pessoa**, digite o nome para buscar uma pessoa já cadastrada no sistema. O técnico deve ser uma pessoa cadastrada.",
        "💡 O número de registro do técnico é o ID da pessoa no sistema — use-o como referência nos documentos.",
        "Preencha a **Especialidade** (ex: Manutenção hidráulica, Eletricista).",
        "No campo **Usuário do sistema**, selecione o login que esse técnico usará para acessar o aplicativo. Sem esse vínculo, o técnico não consegue ver as OSs atribuídas a ele.",
        "⚠️ Só aparecem no campo usuário as contas com perfil **Técnico**. Se o usuário não aparecer, acesse **Configurações → Usuários**, edite o usuário e altere o perfil para **Técnico**.",
        "✅ Clique em **Salvar**. Após salvar, acesse **Veículos** para vincular um veículo ao técnico."
      ]
    },
    {
      "id": "servicos-tecnico-acesso",
      "categoria": "servicos",
      "titulo": "Por que o técnico não consegue ver as ordens de serviço no sistema?",
      "tags": [
        "técnico",
        "acesso",
        "login",
        "OS",
        "não aparece",
        "vazio",
        "usuário",
        "vincular",
        "perfil",
        "ROLE_EMPRESA_TECNICO"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Técnicos**.",
        "Para um técnico ver as OSs atribuídas a ele, são necessários **3 passos** — todos obrigatórios:",
        "**Passo 1 — Criar o usuário:** acesse **Configurações → Usuários**, clique em **Novo Usuário**, preencha nome e e-mail e selecione o perfil **Técnico**. Defina uma senha e salve.",
        "**Passo 2 — Cadastrar o técnico:** acesse **Serviços → Técnicos**, clique em **Novo Técnico** e preencha a Pessoa e a Especialidade. Salve.",
        "**Passo 3 — Vincular os dois:** ainda em Serviços → Técnicos, edite o técnico recém-criado. No campo **Usuário do sistema**, selecione o usuário criado no Passo 1. Salve.",
        "⚠️ Sem o Passo 3, o sistema não sabe qual login pertence a qual técnico — a tela de OSs aparecerá vazia mesmo que existam OSs abertas para ele.",
        "💡 Se o técnico já existia no cadastro mas não aparece as OSs, provavelmente falta apenas o Passo 3: edite o técnico e selecione o usuário.",
        "✅ Após o vínculo, o técnico precisa fazer logout e login novamente para que as OSs apareçam."
      ]
    },
    {
      "id": "servicos-admin-tecnico",
      "categoria": "servicos",
      "titulo": "O dono da empresa também é o técnico de campo — dá pra usar um usuário só?",
      "tags": [
        "técnico",
        "admin",
        "administrador",
        "dois usuários",
        "um usuário só",
        "único usuário",
        "iniciar atendimento",
        "concluir OS",
        "assinatura",
        "super admin"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Técnicos**.",
        "Sim. Quando o próprio administrador da empresa também atende as ordens de serviço em campo, não é mais necessário criar um segundo login só para isso.",
        "⚠️ Esse recurso precisa ser liberado pelo **Super Admin do sistema** — a empresa não consegue ativá-lo sozinha. Entre em contato pedindo para habilitar a opção **Admin também é o técnico**.",
        "Depois de liberado, cadastre normalmente o administrador como técnico: acesse **Serviços → Técnicos → Novo Técnico** e vincule a **Pessoa** correspondente a ele. Não é preciso preencher o campo **Usuário do sistema** nesse caso.",
        "Ao criar ou abrir uma OS, selecione esse técnico no campo **Técnico responsável**, normalmente.",
        "💡 Com o recurso ativo, o mesmo login do administrador passa a mostrar também os botões de execução em campo (Iniciar Atendimento, registrar períodos e trechos, Concluir OS com assinatura), além das telas administrativas de sempre.",
        "✅ Isso elimina a necessidade de alternar entre dois usuários (admin e técnico) para atender um cliente."
      ]
    },
    {
      "id": "servicos-veiculo-cadastro",
      "categoria": "servicos",
      "titulo": "Como cadastrar um veículo e suas manutenções periódicas?",
      "tags": [
        "veículo",
        "manutenção",
        "periódica",
        "odômetro",
        "fabricante",
        "manual"
      ],
      "passos": [
        "No menu, acesse **Serviços → Veículos** e clique em **Novo Veículo**.",
        "Selecione o **Técnico responsável** — cada veículo pertence a um único técnico.",
        "Preencha os dados: **Placa**, **Modelo**, **Marca**, **Combustível** e **Odômetro atual** (km).",
        "Clique na aba **Manutenções Periódicas** para cadastrar o plano de manutenção conforme o manual do fabricante.",
        "Para cada manutenção, selecione o **Tipo** (ex: Troca de óleo do motor), informe o intervalo em km e/ou dias, e a data e km da última execução.",
        "💡 O sistema calcula automaticamente o km e a data da próxima manutenção com base no intervalo e na última execução informada.",
        "⚠️ Se o veículo for utilitário, marque a opção **Utilitário** — isso diferencia os veículos de trabalho dos de passeio.",
        "✅ Clique em **Salvar** para concluir o cadastro."
      ]
    },
    {
      "id": "servicos-veiculo-lancamento-avulso",
      "categoria": "servicos",
      "titulo": "Como lançar km e abastecimento do veículo sem abrir uma OS?",
      "tags": [
        "km avulso",
        "abastecimento avulso",
        "combustível",
        "sem OS",
        "bancada",
        "odômetro",
        "fora de OS",
        "veículo"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Veículos**.",
        "💡 Use esse lançamento quando o técnico não tem uma Ordem de Serviço aberta (ex: dias em bancada) mas mesmo assim rodou pela cidade ou abasteceu o carro da empresa.",
        "Acesse **Serviços → Veículos** e abra o veículo desejado.",
        "Na aba **Km Rodado**, clique em **Novo lançamento de km** e preencha data, origem, destino e odômetro de saída/chegada.",
        "Na aba **Abastecimentos**, clique em **Novo abastecimento avulso** e preencha data, combustível, litros, preço por litro e o km do odômetro no momento do abastecimento.",
        "✅ O odômetro atual do veículo é atualizado automaticamente sempre que um km maior é informado.",
        "⚠️ Esses lançamentos são só para uso interno da empresa (o carro é da empresa) — não aparecem em nenhuma OS nem são cobrados de cliente.",
        "Lançamentos feitos dentro de uma OS continuam aparecendo na mesma lista, marcados como **OS** em vez de **Avulso**; só os avulsos podem ser editados ou excluídos por ali."
      ]
    },
    {
      "id": "servicos-custo-real-os",
      "categoria": "servicos",
      "titulo": "Como saber se uma Ordem de Serviço deu lucro ou prejuízo?",
      "tags": [
        "custo real",
        "margem",
        "lucro",
        "prejuízo",
        "HT",
        "HV",
        "KM",
        "precificação",
        "quanto cobrar"
      ],
      "passos": [
        "Acesse o menu **Configurações › Minha Empresa**, seção **Serviços e Manutenção**.",
        "💡 Antes de usar essa tela, cadastre os custos reais em **Minha Empresa → Serviços e Manutenção**: custo da hora do técnico, preço do combustível, consumo médio do veículo e (opcional) custo de manutenção por km.",
        "Abra a Ordem de Serviço concluída e clique no botão **Custo Real** no topo da tela.",
        "A tela mostra o custo de cada item — horas trabalhadas (HT), horas de deslocamento (HV), km rodado e outras despesas de viagem (hospedagem, refeição, pedágio) — comparado ao valor cobrado do cliente.",
        "✅ O custo do km usa o combustível realmente abastecido nessa OS quando existir; senão, é estimado pelo consumo médio e preço do combustível cadastrados.",
        "A **Margem** no final mostra se a OS deu lucro (verde) ou prejuízo (vermelho), em R$ e em %.",
        "⚠️ Se os custos não estiverem cadastrados na empresa, alguns valores aparecem como \"—\" em vez de um número inventado.",
        "💡 Use a **Calculadora de precificação** em Minha Empresa (mesma seção) para descobrir quanto cobrar de HT/HV/KM a partir dos seus custos reais e da margem que você quer ter."
      ]
    },
    {
      "id": "servicos-empresa-config",
      "categoria": "servicos",
      "titulo": "Como habilitar o módulo de serviços na empresa?",
      "tags": [
        "serviços",
        "módulo",
        "configuração",
        "O.S.",
        "ordem de serviço",
        "NF serviço",
        "inscrição municipal"
      ],
      "passos": [
        "Acesse o menu **Configurações › Minha Empresa** e clique em **Editar Dados**.",
        "Role até a seção **Serviços e Manutenção**.",
        "Confira a **Inscrição Municipal** no quadro **Dados da Empresa**, ao lado da Inscrição Estadual — ela é obrigatória para emitir Nota Fiscal de Serviços.",
        "Ative o campo **Emite NF de Serviços** se a empresa tiver permissão para isso.",
        "Escolha o **Modelo de atribuição de O.S.**: **Exclusiva** (a empresa designa um técnico específico) ou **Aberta** (qualquer técnico pode assumir a ordem).",
        "⚠️ Esta escolha define como todas as Ordens de Serviço serão atribuídas — não pode ser alterada depois sem contato com o suporte.",
        "✅ Clique em **Salvar** para ativar o módulo de serviços."
      ]
    },
    {
      "id": "servicos-painel-oficina-tv",
      "categoria": "servicos",
      "titulo": "Como colocar um painel de acompanhamento na TV da oficina?",
      "tags": [
        "painel",
        "TV",
        "monitor",
        "oficina",
        "acompanhamento",
        "status",
        "ordem de serviço",
        "veículos na oficina",
        "link público"
      ],
      "passos": [
        "Acesse o menu **Configurações › Minha Empresa** e role até a seção **Painel de Acompanhamento da Oficina (TV)**.",
        "💡 Essa seção só aparece se o módulo de **Serviços e Manutenção** já estiver habilitado.",
        "Clique em **Gerar link do painel**. O link é copiado automaticamente para a área de transferência.",
        "Abra esse link no navegador da Smart TV ou do computador conectado ao monitor da oficina.",
        "✅ O painel não pede login — pode deixar aberto o dia todo, ele atualiza sozinho a cada 30 segundos.",
        "O painel mostra os veículos/equipamentos em atendimento, status (em andamento, aguardando peças, aguardando aprovação, pronto para entrega), mecânico responsável e avisos de atraso.",
        "Para aparecer a **placa** e a **previsão de conclusão** na tela, preencha esses campos ao abrir ou editar a Ordem de Serviço.",
        "⚠️ Se precisar revogar o acesso (TV perdida, link vazado), clique em **Regenerar** — o link antigo para de funcionar na hora e um novo é copiado."
      ]
    },
    {
      "id": "servicos-inicio-cartoes",
      "categoria": "ordens-servico",
      "titulo": "Onde encontro cada coisa em Serviços?",
      "tags": [
        "serviços",
        "OS",
        "ordem de serviço",
        "orçamento de serviço",
        "NFS-e",
        "início",
        "inicio",
        "cartões",
        "cartoes",
        "abas",
        "onde fica"
      ],
      "passos": [
        "Acesse o menu **Serviços**.",
        "No menu, clique em **Serviços**. Abre uma tela com os cartões **Orçamentos de serviço**, **Ordens de serviço**, **Nova OS** e **Notas fiscais de serviço**.",
        "💡 **Nova OS** é um atalho para abrir uma ordem de serviço na hora.",
        "Para voltar aos cartões, clique em **← Compras** no alto da tela ou no botão **Compras** da faixa de módulos."
      ]
    },
    {
      "id": "os-fotos-girar-recortar",
      "categoria": "ordens-servico",
      "titulo": "Como girar, recortar ou editar uma foto na ordem de serviço?",
      "tags": [
        "foto",
        "fotos",
        "girar",
        "rotacionar",
        "deitada",
        "de lado",
        "recortar",
        "cortar",
        "imagem",
        "atendimento",
        "editar foto",
        "legenda",
        "trocar legenda",
        "viagem",
        "inspeção",
        "aporte",
        "desaporte"
      ],
      "passos": [
        "Acesse o menu **Serviços › Ordens de serviço** e abra a OS.",
        "Na ordem de serviço, em **Fotos do Atendimento**, clique em **Adicionar foto** e escolha ou tire a foto.",
        "Se a foto ficou deitada ou de cabeça para baixo, use **Girar ←** ou **Girar →** até ela ficar em pé.",
        "Para mostrar só uma parte da foto, clique em **Recortar**, arraste os cantos da moldura e arraste o meio para mudar o lugar. Depois clique em **Concluir recorte**.",
        "💡 Se não gostou do recorte, clique em **Desfazer recorte** para voltar à foto inteira. Girar a foto também desfaz o recorte.",
        "Escreva a **legenda** e clique em **Confirmar**.",
        "✅ A foto é salva do jeito que aparece na pré-visualização, e é assim que ela sai no PDF da OS.",
        "Para mudar uma foto já salva, clique no **lápis** em cima da miniatura (ou abra a foto e clique em **Editar foto**). Dá para trocar a **legenda**, girar e refazer o recorte. Depois clique em **Confirmar**.",
        "💡 O recorte nunca apaga o resto da foto: ao editar, clique em **Desfazer recorte** e a foto inteira volta.",
        "💡 Funciona do mesmo jeito nas **Fotos da Viagem** (relatório de viagem da OS) e nas **Fotos da inspeção** de aporte/desaporte."
      ]
    },
    {
      "id": "os-criar",
      "categoria": "ordens-servico",
      "titulo": "Como criar uma Ordem de Serviço?",
      "tags": [
        "ordem de serviço",
        "OS",
        "criar",
        "nova",
        "abrir",
        "técnico",
        "equipamento"
      ],
      "passos": [
        "Acesse **Serviços → Ordens de serviço** no menu.",
        "Clique em **Nova OS**.",
        "Selecione o **Técnico responsável** pelo atendimento.",
        "Informe a **Descrição do equipamento** — seja específico (modelo, chassi, número de série).",
        "Preencha o **Local de atendimento** e o **KM de saída** do veículo.",
        "Opcionalmente, vincule um **Cliente** à OS.",
        "Clique em **Criar OS**. A OS abre com status **Aberta**."
      ]
    },
    {
      "id": "os-numero-inicial",
      "categoria": "ordens-servico",
      "titulo": "Como definir de qual número as OS devem começar a contar?",
      "tags": [
        "número da OS",
        "numeração",
        "contador",
        "sequência",
        "continuar numeração",
        "migração de planilha"
      ],
      "passos": [
        "Acesse o menu **Configurações › Minha Empresa**.",
        "Peça para o Super Admin acessar **Configurações → Locatárias** e abrir a sua empresa (ou, se você for admin da empresa, acesse **Minha Empresa**).",
        "Localize o campo **Número inicial da OS** na seção Configuração de Numeração e Preços.",
        "Informe o próximo número a ser usado. Ex: se a última OS feita em outro sistema/planilha foi a 648, informe 649.",
        "Salve as alterações.",
        "⚠️ Só altere esse campo antes de continuar abrindo novas OS pelo sistema — mudar depois pode gerar números fora de ordem.",
        "✅ A próxima OS criada já sai com o número informado."
      ]
    },
    {
      "id": "os-concluir",
      "categoria": "ordens-servico",
      "titulo": "Como concluir uma Ordem de Serviço?",
      "tags": [
        "concluir",
        "fechar",
        "finalizar",
        "OS",
        "horas",
        "KM",
        "serviço executado"
      ],
      "passos": [
        "Abra a OS desejada em **Serviços → Ordens de serviço** e clique em **Editar**.",
        "Depois de clicar em **Iniciar Atendimento**, vá na última aba, **Relatório**, preencha o **Serviço realizado** e a **Correção da falha** e clique em **Salvar**.",
        "⚠️ O botão verde **Concluir OS** só aparece depois que esses dois campos estiverem preenchidos **e salvos** — enquanto isso, a aba Relatório mostra um aviso do que falta. O relatório também não salva sem eles.",
        "Clique no botão verde **Concluir OS**, no alto da tela, na mesma linha das abas.",
        "Preencha o **Serviço realizado** com o que foi executado no atendimento e a **Correção da falha** (obrigatória).",
        "💡 No relatório em PDF os campos saem nesta ordem: **Sintomas / Reclamação**, **Serviço Realizado**, **Causa Efetiva**, **Correção Realizada** e **Pendências**.",
        "Informe o **KM de retorno**, **horas trabalhadas** e **horas de deslocamento**.",
        "Use o campo **Observação interna** para registrar custos (combustível, pedágio, pernoite) — este campo não aparece no relatório do cliente.",
        "Clique em **Confirmar**. A OS passa para o status **Concluída**.",
        "💡 A empresa pode então gerar a fatura clicando em **Faturar** na lista de OS."
      ]
    },
    {
      "id": "os-reabertura",
      "categoria": "ordens-servico",
      "titulo": "Como solicitar a reabertura de uma OS concluída?",
      "tags": [
        "reabertura",
        "reabrir",
        "OS concluída",
        "corrigir",
        "reabrir"
      ],
      "passos": [
        "Abra a OS concluída em **Serviços → Ordens de serviço** e clique em **Editar**.",
        "Clique em **Solicitar Reabertura** e informe a justificativa.",
        "A OS passa para o status **Reabertura Solicitada** — o gerente ou admin receberá para aprovar.",
        "O responsável aprova clicando em **Aprovar Reabertura** na lista de OS.",
        "✅ A OS volta ao status **Aberta** e pode ser editada novamente.",
        "⚠️ Depois que a nota de serviço (NFS-e) da OS é autorizada, a OS fica **Faturada**: não dá mais para reabrir nem mudar peças, serviços, horários, trechos ou fotos."
      ]
    },
    {
      "id": "os-filha",
      "categoria": "ordens-servico",
      "titulo": "Como criar uma OS Vinculada (serviço de bancada, retorno, instalação)?",
      "tags": [
        "OS vinculada",
        "OS de retorno",
        "OS principal",
        "bancada",
        "retorno",
        "acompanhamento",
        "diagnóstico",
        "peça",
        "hierarquia",
        "segunda visita",
        "numeração"
      ],
      "passos": [
        "Acesse o menu **Serviços › Ordens de serviço**.",
        "Abra a OS original (a 'principal') e clique em **OS Vinculada** — na listagem, esse botão fica no menu de ações (⋯); na tela de detalhe, fica ao lado de Editar.",
        "Uma nova OS será aberta já com os dados do cliente e do equipamento herdados (os serviços e peças começam do zero — não são copiados).",
        "Defina o **Tipo** da nova OS: **Instalação de Peça**, **Revisão** ou **Garantia**.",
        "Preencha os detalhes adicionais e salve normalmente.",
        "É possível vincular OS a partir de outra OS já vinculada, formando uma cadeia (ex.: principal → serviço de bancada → instalação) — até 99 vinculadas por OS principal.",
        "💡 A numeração mostra a família: uma OS terminando em 00 (ex.: OS 500) nunca teve vinculada; se existir OS 501, 502..., são vinculadas dessa OS 500.",
        "✅ A NFS-e é emitida sempre pela OS principal e soma automaticamente o valor de toda a cadeia vinculada — não é preciso faturar cada uma separadamente."
      ]
    },
    {
      "id": "os-pecas",
      "categoria": "ordens-servico",
      "titulo": "Como registrar peças identificadas em uma OS?",
      "tags": [
        "peças",
        "código de peça",
        "catálogo",
        "status peça",
        "identificada",
        "aguardando",
        "instalada"
      ],
      "passos": [
        "Acesse o menu **Serviços › Ordens de serviço** e abra a OS.",
        "Abra a OS e clique na aba **Peças** (disponível somente após criar a OS).",
        "Preencha o **Código da peça**, a **Descrição** e a **Quantidade** e clique em **Adicionar Peça**.",
        "💡 Use o campo de código para registrar a referência do fabricante (ex: 6754-71-6130).",
        "Atualize o **Status** de cada peça conforme o andamento: Identificada → Aguardando Peça → Instalada.",
        "⚠️ Peças com status **Instalada** são incluídas no resumo enviado ao cliente para aprovação.",
        "✅ Após concluir a OS, as peças ficam visíveis no relatório enviado à empresa."
      ]
    },
    {
      "id": "os-aprovacao-cliente",
      "categoria": "ordens-servico",
      "titulo": "Como enviar o resumo para aprovação do cliente antes de faturar?",
      "tags": [
        "aprovação",
        "faturamento",
        "cliente",
        "aguardando aprovação",
        "horas",
        "km",
        "cobrança"
      ],
      "passos": [
        "Acesse o menu **Serviços › Ordens de serviço**.",
        "Após concluir a OS, ela fica com status **Concluída**.",
        "Na lista de OS, clique nos três pontinhos e selecione **Enviar p/ Aprovação**.",
        "A OS passa para **Aguardando Aprovação** — neste momento a empresa prepara o resumo para o cliente (horas, KM, peças e valores).",
        "Quando o cliente aprovar a cobrança, clique em **Confirmar Aprovação** na lista.",
        "Com status **Aprovada**, o botão **Faturar** fica disponível.",
        "💡 É possível faturar diretamente de **Concluída** sem passar pela etapa de aprovação, se preferir."
      ]
    },
    {
      "id": "os-precificacao",
      "categoria": "ordens-servico",
      "titulo": "Como configurar os valores cobrados por hora e quilômetro?",
      "tags": [
        "preço",
        "hora trabalhada",
        "km",
        "hora viagem",
        "precificação",
        "campo",
        "configuração"
      ],
      "passos": [
        "Acesse o menu **Configurações › Minha Empresa** e role até a seção **Precificação de Serviços de Campo**.",
        "Preencha o **Valor hora trabalhada** — base de cálculo para todas as OS.",
        "Defina o **Valor por km rodado** para cobrar o deslocamento do técnico.",
        "Ative **Cobra hora de viagem separado** se o tempo de deslocamento tem tarifa diferente.",
        "Se ativado, preencha o **Valor hora viagem** — se vazio, usa o mesmo valor da hora trabalhada.",
        "Use o interruptor **Cobrar hora viajada do cliente** para decidir se o tempo de deslocamento entra ou não na conta do cliente.",
        "💡 Desativando esse interruptor, o tempo de deslocamento continua sendo registrado normalmente nos trechos de viagem — só não entra no valor cobrado do cliente. Assim você continua acompanhando o custo real de cada atendimento.",
        "✅ Esses valores ficam disponíveis para o técnico e a empresa montarem o resumo de cobrança da OS.",
        "⚠️ O sistema calcula o tempo de viagem descontando as pausas de almoço registradas nos trechos."
      ]
    },
    {
      "id": "os-cadastrar-marca-tipo-modelo",
      "categoria": "ordens-servico",
      "titulo": "A marca, o tipo ou o modelo do equipamento não está na lista — o que fazer?",
      "tags": [
        "marca",
        "modelo",
        "tipo de equipamento",
        "importado",
        "catálogo",
        "não encontrado",
        "adicionar marca"
      ],
      "passos": [
        "Acesse o menu **Serviços › Ordens de serviço** e abra a OS.",
        "Na aba **Equipamento** da OS, abra o campo (Marca, Tipo ou Modelo) onde a informação não aparece.",
        "No final da lista, clique em **+ Adicionar nova marca...** (ou tipo/modelo, conforme o campo).",
        "Digite o nome e clique em **OK**.",
        "✅ O item fica salvo para a empresa e passa a aparecer na lista em qualquer OS futura — não precisa cadastrar de novo.",
        "💡 Útil para equipamentos importados ou marcas menos comuns que não estão na lista padrão do sistema.",
        "⚠️ Para adicionar um tipo é preciso já ter escolhido a marca; para adicionar um modelo é preciso já ter escolhido marca e tipo."
      ]
    },
    {
      "id": "os-corrigir-dados-equipamento",
      "categoria": "ordens-servico",
      "titulo": "Como corrigir a série, modelo ou horímetro do equipamento numa OS já feita?",
      "tags": [
        "corrigir equipamento",
        "editar equipamento",
        "série errada",
        "chassi",
        "horímetro",
        "modelo",
        "placa",
        "frota",
        "motor",
        "OS concluída",
        "OS faturada",
        "permissão"
      ],
      "passos": [
        "Acesse o menu **Serviços › Ordens de serviço**.",
        "Abra a OS e vá na aba **Equipamento**.",
        "No quadro **Dados do Equipamento**, clique em **Corrigir dados** (canto direito).",
        "Ajuste o que estiver errado: marca, tipo, modelo, placa, série/chassi, frota, horímetro ou dados do motor.",
        "Clique em **Salvar correção**.",
        "✅ Só os dados do equipamento mudam — relatório técnico, registros, peças e valores da OS continuam iguais. O relatório da OS já sai com os dados corrigidos.",
        "💡 Funciona em qualquer etapa, inclusive OS concluída ou faturada.",
        "⚠️ O botão só aparece para o **Administrador** e para os perfis que a empresa liberar em **Configurações › Permissões**, na linha **Corrigir dados do equipamento da OS**, coluna **Editar**."
      ]
    },
    {
      "id": "os-servicos-valor-fixo",
      "categoria": "ordens-servico",
      "titulo": "Como lançar um serviço feito na OS (ex: revisar bomba hidráulica)?",
      "tags": [
        "serviço",
        "valor fixo",
        "revisão de bomba",
        "reparo de cilindro",
        "comando hidráulico",
        "catálogo de serviços",
        "peças e serviços",
        "faturamento",
        "demonstrativo"
      ],
      "passos": [
        "Abra a OS e vá na aba **Registros** › **Serviços**.",
        "Digite o nome do serviço no campo **Serviço** — se ele estiver cadastrado no catálogo (tipo Serviço), selecione a sugestão. Também dá para usar a **Bandeja de serviços**.",
        "💡 Não achou no catálogo? Digite só o nome do serviço — não precisa estar cadastrado antes.",
        "Clique em **Adicionar**. Não há quantidade: lance o serviço do jeito que foi feito (ex: **Revisão 2000 horas**).",
        "⚠️ A tela da OS e o relatório da OS não mostram valor nem quantidade dos serviços — o técnico só informa o que foi feito.",
        "✅ O preço do serviço (do cadastro, ou digitado para os serviços sem cadastro) é conferido e ajustado na tela **Revisar Faturamento** — lá também dá para mudar a quantidade, se um serviço foi feito mais de uma vez — e entra no **Demonstrativo de Valores**."
      ]
    },
    {
      "id": "servicos-manuais-revisoes",
      "categoria": "servicos",
      "titulo": "Como criar as revisões da máquina a partir do manual?",
      "tags": [
        "manual",
        "manuais",
        "manual de operação e manutenção",
        "manual de oficina",
        "gerar revisões",
        "tabela de manutenção",
        "plano de manutenção",
        "quadro de manutenção",
        "peças de desgaste",
        "óleo",
        "balde",
        "pdf"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Manuais**.",
        "⚠️ Se **Manuais** não aparece no menu, o módulo **Manuais e Revisões** ainda não foi liberado para sua empresa — fale com a KomTec.",
        "Cadastre primeiro os óleos que você compra em balde, na parte **Óleos em balde**: o **Código** (ex: KOM04E), a **Descrição na revisão**, **Como aparece no manual** (ex: 15W40, EO15W40) e os **Litros por balde**.",
        "Em **Enviar manual**, informe o **Modelo** (ex: PC200-8), escolha o **Tipo** e selecione o PDF. Clique em **Enviar**.",
        "💡 Manual que serve para mais de um modelo: separe com barra, ex: **PC300-8/PC350-8**.",
        "No manual de **Operação e Manutenção**, abre a tela da **tabela de manutenção**: a página do manual fica à esquerda e a grade à direita. O sistema já abre nas páginas das tabelas (peças de desgaste, lubrificantes e quadro de manutenção).",
        "💡 Se o sistema não achou as páginas (manual escaneado, por exemplo), digite o número da página em cima da imagem e use **Marcar página** para voltar a ela depois.",
        "Na grade, digite uma linha para cada peça ou óleo trocado: **Código**, **Descrição**, **Qtd** e em **A cada (h)** o intervalo de troca (250, 500, 1000...). A linha em branco no fim já vira uma linha nova quando você começa a digitar.",
        "Para óleo, escolha a unidade **L**, coloque os litros em **Qtd** e escolha o óleo em **Óleo em balde** — a revisão sai em baldes fechados (19,5 L num balde de 20 L = 1 balde).",
        "💡 Marque **1ª troca** quando o manual manda trocar só nas primeiras horas (ex: filtro da transmissão na 250h). A troca periódica do mesmo item vai em outra linha, sem marcar.",
        "Clique em **Gerar revisões**. O sistema salva a tabela e cria as revisões de 250h a 5000h como **Rascunho**.",
        "⚠️ Rascunho não aparece na bandeja da OS nem do orçamento. Confira na tela **Revisões** (botão **rascunhos para conferir**) e publique.",
        "Para publicar, clique em **Publicar** dentro da revisão, no ícone verde da lista, ou em **Publicar** na linha do manual (publica todas de uma vez).",
        "💡 A tabela fica salva: dá para corrigir e clicar em **Gerar revisões** de novo. Isso troca só os rascunhos daquele manual — revisões já publicadas e as cadastradas à mão não são mexidas.",
        "✅ O manual de **Oficina** fica guardado para consulta: clique no nome do arquivo para abrir o PDF."
      ]
    },
    {
      "id": "servicos-pacotes",
      "categoria": "servicos",
      "titulo": "Como cadastrar uma revisão, como a de 500 horas?",
      "tags": [
        "pacote",
        "pacote de serviço",
        "revisão",
        "revisão 500 horas",
        "manutenção preventiva",
        "kit de serviço",
        "plano de manutenção",
        "peças sugeridas",
        "filtros",
        "bandeja"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Revisões**.",
        "Clique em **Nova Revisão**.",
        "Preencha o **Nome** (ex: Revisão 500h WA200-5). Se quiser, informe também o **Modelo do equipamento** e o **Intervalo (horas)**.",
        "💡 Quando a OS tem um equipamento do mesmo modelo, essa revisão aparece primeiro na bandeja, com o selo **deste equipamento**.",
        "No campo **Adicionar serviço ou peça cadastrada**, busque e clique nos serviços e peças que fazem parte da revisão. Ajuste a **Qtd** de cada um.",
        "💡 Peça que não está cadastrada nos seus produtos (ex: um filtro que você compra só quando precisa)? Use **Ou peça sem cadastro**, com o código da peça e a descrição.",
        "⚠️ Peça sem cadastro vai para a aba Peças da OS, mas não entra no orçamento, porque o orçamento só aceita itens cadastrados.",
        "💡 Em **Horas trabalhadas (mão de obra)** informe quantas horas a revisão leva. O **Valor da mão de obra** é calculado sozinho: horas × valor da hora cadastrado em Configurações da Empresa.",
        "💡 Prefere um preço fechado? Digite direto no **Valor da mão de obra** — ele fica marcado como **Valor fixo** e não muda mais com as horas. Para voltar ao cálculo, clique em **usar (horas × valor da hora)**.",
        "✅ Na OS e no orçamento, a mão de obra entra em horas trabalhadas (quantidade = horas, valor = valor da hora) ou pelo valor fixo, e continua editável para cada cliente.",
        "Use as setas para deixar os itens na ordem que preferir e clique em **Salvar**.",
        "💡 Ao abrir uma revisão da lista, ela aparece só para consulta. Para mudar algo, clique em **Editar**; **Cancelar** descarta as alterações.",
        "💡 Na lista de revisões, o ícone de PDF baixa a lista do que será substituído (para levar à oficina ou mandar ao cliente), e o outro ícone baixa todas as revisões do mesmo modelo num PDF só. O PDF não mostra valores.",
        "✅ O valor de cada item vem sempre do cadastro atual. Se você mudar o preço de um serviço, a revisão já usa o preço novo."
      ]
    },
    {
      "id": "os-bandeja-servicos",
      "categoria": "ordens-servico",
      "titulo": "Como adicionar vários serviços de uma vez na OS?",
      "tags": [
        "bandeja",
        "vários serviços",
        "adicionar serviços",
        "arrastar",
        "marcar",
        "revisão",
        "pacote",
        "caneta",
        "serviço de valor fixo"
      ],
      "passos": [
        "Acesse o menu **Serviços › Ordens de serviço**.",
        "Abra a OS e vá na aba de **Serviços**.",
        "Clique em **Bandeja**. Abre um painel do lado direito com todos os serviços cadastrados.",
        "Use a **busca** ou toque em uma **categoria** para encontrar os serviços mais rápido.",
        "Para adicionar, escolha a forma que preferir: marque os serviços e clique em **Adicionar selecionados**, ou arraste um serviço para fora da bandeja, em cima da OS.",
        "💡 Se você arrastar um serviço que está marcado, todos os marcados vão juntos.",
        "💡 No celular ou tablet, arraste para o lado (com o dedo ou a caneta). Arrastar para cima e para baixo só rola a lista.",
        "✅ Os serviços entram na OS com o valor do cadastro, e o selo **já adicionado** aparece na bandeja para você não lançar em dobro sem querer.",
        "💡 Na aba **Revisões** da bandeja você adiciona uma revisão inteira de uma vez: os serviços vão para a aba Serviços e as peças para a aba Peças. As revisões do modelo do equipamento da OS aparecem primeiro. Toque na setinha da revisão para ver o que vem nela antes de adicionar.",
        "💡 O valor pode ser ajustado depois na própria OS ou na tela **Revisar Faturamento**."
      ]
    },
    {
      "id": "os-revisar-faturamento",
      "categoria": "ordens-servico",
      "titulo": "Como ajustar as horas, o km ou o valor da hora cobrados de uma OS antes de gerar o demonstrativo?",
      "tags": [
        "faturamento",
        "revisão",
        "hora viajada",
        "km",
        "cortesia",
        "desconto",
        "cobrança",
        "custo real",
        "demonstrativo",
        "nfs-e",
        "valor da hora",
        "valor hora trabalhada",
        "preço diferenciado",
        "cliente novo",
        "cliente antigo",
        "tabela de preço"
      ],
      "passos": [
        "Acesse o menu **Serviços › Ordens de serviço**.",
        "Abra a OS já **Concluída** (ou Aguardando Aprovação/Aprovada) clicando sobre ela na lista.",
        "Clique no botão **Revisar Faturamento**.",
        "Veja, do lado esquerdo, os **valores reais** apurados pelos registros de campo — eles não podem ser alterados aqui e servem para você acompanhar o custo real do atendimento.",
        "No bloco **Valores a cobrar do cliente**, ajuste as horas trabalhadas, horas de deslocamento ou km — por exemplo, zere a hora de deslocamento se quiser dar essa viagem de cortesia para o cliente.",
        "💡 Na coluna **Valor unitário** você pode alterar o **R$ por hora** (ou por km) só desta OS — útil quando o cliente tem um preço de hora combinado diferente do padrão da empresa (cliente antigo com um valor, cliente novo com outro). Aparece um link **redefinir** ao lado para voltar ao valor padrão. Deixar igual ao padrão não guarda nada — a OS volta a acompanhar o valor de **Minha Empresa**.",
        "Para dar desconto em um item específico, use o mini seletor **%**/**R$** logo abaixo da quantidade daquele item (horas trabalhadas, deslocamento ou km) e informe o valor.",
        "Para dar um desconto sobre o total do serviço em vez de item a item, use o bloco **Desconto geral (opcional)**, escolhendo **%** (percentual) ou **R$** (valor fixo).",
        "⚠️ Os dois tipos de desconto são excludentes: assim que você informa um desconto em algum item, o bloco de desconto geral fica bloqueado (e vice-versa). Zere os valores do que não quiser usar para liberar o outro.",
        "💡 Se a OS tiver **serviços de valor fixo** lançados (ex: revisar bomba hidráulica), eles aparecem automaticamente nesta lista, já somados ao total. Você pode alterar o **valor** e a **quantidade** de cada um aqui mesmo — por exemplo, para cobrar o preço combinado com aquele cliente — sem voltar na OS.",
        "Clique em **Salvar e voltar à OS**.",
        "✅ O valor revisado — já com o desconto aplicado — passa a ser usado tanto no Demonstrativo de Valores quanto na NFS-e gerada a partir dessa OS.",
        "💡 Se você não revisar, o sistema usa os valores reais automaticamente — e só some a hora de deslocamento se o interruptor **Cobrar hora viajada do cliente** (em Minha Empresa) estiver desativado."
      ]
    },
    {
      "id": "os-concluir-assinaturas",
      "categoria": "ordens-servico",
      "titulo": "Como funciona a assinatura digital ao concluir uma OS?",
      "tags": [
        "concluir",
        "assinatura",
        "celular",
        "técnico",
        "responsável pelo equipamento",
        "abastecimento",
        "obs interna",
        "observação interna",
        "sigilo",
        "valores",
        "cliente ausente",
        "cliente não quis assinar",
        "recusou assinar",
        "sem assinatura",
        "não presente"
      ],
      "passos": [
        "Acesse o menu **Serviços › Ordens de serviço** (ou **Minhas OS**, para o técnico) e abra a OS.",
        "Na tela **Concluir OS** (acessada pelo técnico ao finalizar o atendimento), as informações ficam organizadas em 3 abas: **Relatório**, **Observações Internas** e **Assinaturas**.",
        "Preencha o **Relatório** normalmente (sintomas, serviço realizado, causa, correção, pendências etc.) e, se precisar, anote custos/combustível/pedágio na aba **Observações Internas**.",
        "⚠️ A aba **Observações Internas** é só para a equipe da empresa — não aparece no relatório entregue ao cliente nem fica visível na aba de Assinaturas. As despesas de viagem com valores também não aparecem mais nesta tela — ficam só na tela **Despesas de Viagem**, separada. Assim é seguro entregar o celular/tablet para o cliente assinar sem mostrar valores internos.",
        "Na aba **Assinaturas**, o técnico assina primeiro em **Técnico Responsável**.",
        "Do lado do responsável pelo equipamento, escolha a **situação do cliente**: **Cliente assinou**, **Cliente não quis assinar** ou **Cliente não está presente**.",
        "Se escolher **Cliente assinou**, informe o **nome de quem está recebendo o serviço** e passe o aparelho para essa pessoa assinar — mesmo padrão usado no abastecimento de equipamentos (operador + responsável).",
        "✅ Se escolher **Cliente não quis assinar** ou **Cliente não está presente**, a OS pode ser concluída sem nome nem assinatura do cliente — o motivo fica registrado e aparece no relatório da OS no lugar da assinatura.",
        "⚠️ O técnico nunca deve assinar no lugar do cliente — para essas duas situações, é pra isso que servem as opções de recusa/ausência.",
        "💡 Se a OS for encerrada sem o cliente presente (ex: o próprio administrador atendeu e concluiu remotamente), dá para coletar a assinatura depois — veja o artigo sobre assinar a OS após o encerramento."
      ]
    },
    {
      "id": "os-assinar-depois",
      "categoria": "ordens-servico",
      "titulo": "Dá para assinar a OS depois que ela já foi encerrada?",
      "tags": [
        "assinatura",
        "depois",
        "encerrada",
        "concluída",
        "admin técnico",
        "corrigir assinatura",
        "assinar OS"
      ],
      "passos": [
        "Acesse o menu **Serviços › Ordens de serviço**.",
        "Sim. Abra a OS já **Concluída** (ou Aguardando Aprovação/Aprovada/Faturada) e clique no botão **Assinar OS**.",
        "Essa tela mostra só os campos de assinatura (técnico e responsável pelo equipamento) — nenhum valor ou observação interna aparece ali.",
        "💡 Útil quando quem atendeu é o próprio administrador e encerrou a OS remotamente antes de conseguir coletar a assinatura presencialmente com o cliente.",
        "⚠️ Uma vez salva, cada assinatura fica travada nessa tela (o botão **Limpar** some) para evitar apagar por engano um registro já confirmado.",
        "✅ As assinaturas ficam sempre visíveis na tela da OS, para qualquer usuário que tenha acesso a ela."
      ]
    },
    {
      "id": "os-despesas-viagem-consulta",
      "categoria": "ordens-servico",
      "titulo": "Onde consultar as despesas de viagem de uma OS sem risco de o cliente ver os valores?",
      "tags": [
        "despesas",
        "viagem",
        "custos",
        "valores",
        "consulta",
        "somente leitura",
        "sigilo"
      ],
      "passos": [
        "Acesse o menu **Serviços › Ordens de serviço**.",
        "Abra a OS e clique no botão **Despesas de Viagem** (visível apenas para administradores).",
        "A tela mostra, só para consulta, o resumo (km rodados, total de gastos, adiantamento recebido, resultado) e a lista de lançamentos com valores.",
        "⚠️ Essa tela não é usada durante o atendimento nem na hora da assinatura — nada aqui aparece na tela **Concluir OS** nem na tela **Assinar OS**, evitando que um funcionário do cliente veja os valores internos."
      ]
    },
    {
      "id": "os-pdf",
      "categoria": "ordens-servico",
      "titulo": "Como baixar o relatório de serviço em PDF?",
      "tags": [
        "pdf",
        "relatório",
        "download",
        "imprimir",
        "documento",
        "assinatura",
        "cliente"
      ],
      "passos": [
        "Acesse o menu **Serviços › Ordens de serviço**.",
        "Abra a Ordem de Serviço clicando sobre ela na lista.",
        "Na tela de visualização, clique no botão **PDF** no canto superior direito.",
        "O arquivo será baixado automaticamente com o nome `OS_NÚMERO.pdf`.",
        "💡 O PDF inclui: cabeçalho da empresa com logotipo, dados do equipamento, relatório técnico, lista de peças, registros de trabalho e viagem, conclusão e área de assinaturas.",
        "⚠️ A área de assinaturas é para técnico responsável e responsável pelo equipamento — imprima, assine e entregue ao cliente."
      ]
    },
    {
      "id": "os-adiantamento-cliente",
      "categoria": "ordens-servico",
      "titulo": "Como registrar que o cliente pagou um adiantamento (sinal) antes do atendimento?",
      "tags": [
        "adiantamento",
        "sinal",
        "deslocamento",
        "pagamento antecipado",
        "abertura",
        "demonstrativo",
        "saldo a pagar",
        "desconto"
      ],
      "passos": [
        "Acesse o menu **Serviços › Ordens de serviço**.",
        "Abra a OS (nova ou já existente, enquanto não estiver Faturada) e vá na aba **Dados**.",
        "No campo **O cliente pagou algum adiantamento?**, informe o valor recebido — por exemplo, o equivalente ao deslocamento de ida e volta, cobrado na hora de agendar o atendimento.",
        "⚠️ Não confunda com o campo **Adiantamento solicitado**, que é o dinheiro que a empresa adianta para o técnico cobrir despesas de viagem — são coisas diferentes.",
        "Deixe o campo em branco se o cliente não pagou nada adiantado.",
        "✅ O valor informado aparece automaticamente no **Demonstrativo de Valores** como dedução do total, mostrando o saldo que ainda falta o cliente pagar."
      ]
    },
    {
      "id": "os-demonstrativo-cliente",
      "categoria": "ordens-servico",
      "titulo": "Como enviar o valor de uma OS para o cliente, sem mostrar os valores para quem assina?",
      "tags": [
        "demonstrativo",
        "orçamento",
        "valores",
        "valor total",
        "preço",
        "mão de obra",
        "enviar e-mail",
        "cliente",
        "nfs-e",
        "confidencial",
        "assinatura",
        "adiantamento",
        "sinal",
        "saldo a pagar"
      ],
      "passos": [
        "Acesse o menu **Serviços › Ordens de serviço**.",
        "Abra a OS já **Concluída** clicando sobre ela na lista.",
        "Clique no botão **Demonstrativo** para baixar um PDF separado do relatório, com os dados completos da empresa e do cliente, os valores unitários de mão de obra (hora trabalhada, hora de deslocamento e km rodado) configurados em Precificação de Serviços de Campo e o **valor total do serviço**.",
        "💡 Se um desconto foi configurado em **Revisar Faturamento** (geral ou nos itens), o PDF mostra o desconto aplicado — como uma nota ao lado do item, quando aplicado nos itens, ou como uma linha de subtotal/desconto, quando geral — e o total já com o desconto descontado.",
        "💡 Se um **adiantamento do cliente** foi informado na abertura da OS, o PDF mostra o total do serviço, o adiantamento recebido e o **saldo a pagar** já com essa dedução — veja o artigo sobre como registrar o adiantamento do cliente.",
        "💡 Esse demonstrativo não inclui peças — o custo delas é tratado separadamente.",
        "Para enviar direto ao cliente por e-mail, clique em **Enviar ao Cliente**. O sistema manda o relatório da OS e o demonstrativo juntos, como anexos, para o e-mail cadastrado do cliente.",
        "✅ Assim, quem assina a OS no local (geralmente um funcionário do cliente) não precisa ver os valores — só o responsável pela empresa, que recebe o demonstrativo por e-mail, fica ciente do valor antes da emissão da NFS-e.",
        "⚠️ O envio falha se o cliente não tiver e-mail cadastrado — edite o cadastro da pessoa para adicionar um e tente novamente."
      ]
    },
    {
      "id": "os-notificacao-email",
      "categoria": "ordens-servico",
      "titulo": "Como funciona a notificação de OS por e-mail para o técnico?",
      "tags": [
        "e-mail",
        "email",
        "notificação",
        "técnico",
        "avisar",
        "mensagem",
        "celular"
      ],
      "passos": [
        "Acesse o menu **Serviços › Ordens de serviço** e abra a OS.",
        "💡 A notificação é automática: sempre que uma OS é atribuída, reaberta ou você clica em **Notificar** na tela da OS, o técnico recebe um e-mail com os dados principais.",
        "Não é preciso configurar nada além do cadastro normal do técnico — o e-mail usado é o mesmo já informado na ficha da **Pessoa** vinculada a ele.",
        "💡 A mensagem inclui: número da OS, cliente, local de atendimento, tipo, equipamento e instrução especial (se houver).",
        "⚠️ Se o técnico não tiver e-mail cadastrado, nenhuma notificação é enviada."
      ]
    },
    {
      "id": "os-demonstrativo-visualizar",
      "categoria": "ordens-servico",
      "titulo": "Como ver o demonstrativo de valores sem editar ou baixar o PDF?",
      "tags": [
        "demonstrativo",
        "ver",
        "visualizar",
        "valores",
        "conferir",
        "tela"
      ],
      "passos": [
        "Abra a OS concluída em **Serviços → Ordens de serviço** e clique em **Ver Demonstrativo**.",
        "A tela mostra os itens cobrados (horas trabalhadas, deslocamento, km rodado, serviços de valor fixo), descontos aplicados e o total — só pra conferir, sem risco de alterar nada sem querer.",
        "💡 Pra baixar o PDF, use o botão **PDF** ao lado. Pra ajustar os valores, use o botão **Editar** (disponível pra Admin/Gerente)."
      ]
    },
    {
      "id": "os-valor-fixo-item",
      "categoria": "ordens-servico",
      "titulo": "Como cobrar um valor combinado à parte, diferente do calculado por hora/km?",
      "tags": [
        "valor fixo",
        "preço diferenciado",
        "valor combinado",
        "desconto",
        "revisar faturamento"
      ],
      "passos": [
        "Acesse o menu **Serviços › Ordens de serviço**.",
        "Abra a OS concluída e clique em **Revisar Faturamento**.",
        "No item desejado (horas trabalhadas, horas de deslocamento ou km rodado), clique no botão **R$ fixo**.",
        "Digite o valor final que será cobrado do cliente para aquele item — o sistema para de calcular por quantidade × valor unitário e usa exatamente o valor digitado.",
        "⚠️ Um item não pode ter valor fixo e desconto ao mesmo tempo — usar um desativa o outro.",
        "Clique em **Salvar**. O valor ajustado já aparece assim no demonstrativo e na NFS-e."
      ]
    },
    {
      "id": "os-gerar-venda",
      "categoria": "ordens-servico",
      "titulo": "Como gerar uma venda das peças usadas numa OS?",
      "tags": [
        "gerar venda",
        "peças",
        "vender peça",
        "faturar peça",
        "estoque"
      ],
      "passos": [
        "Acesse o menu **Serviços › Ordens de serviço** e abra a OS.",
        "Conclua a OS normalmente. Na tela da OS, o botão **Gerar Venda** aparece quando existem peças identificadas com produto vinculado do estoque.",
        "Escolha a quantidade de cada peça a incluir, a forma de pagamento e os demais dados — é a mesma tela usada para gerar venda a partir de um orçamento.",
        "Confirme. A venda é criada, o estoque é baixado e o financeiro gera o título a receber automaticamente.",
        "💡 A mão de obra e os serviços de valor fixo continuam sendo cobrados pela NFS-e da OS, não entram nessa venda — são coisas separadas.",
        "⚠️ Só entram peças com o **produto vinculado** ao estoque. Se a peça foi adicionada só com código/descrição do catálogo e não achou o produto correspondente, ela não aparece pra vender — cadastre o produto ou ajuste o código."
      ]
    },
    {
      "id": "os-agrupar-nfse",
      "categoria": "ordens-servico",
      "titulo": "Como cobrar duas OSs do mesmo cliente numa única NFS-e?",
      "tags": [
        "agrupar OS",
        "juntar OS",
        "nota fiscal única",
        "NFS-e",
        "OS vinculada",
        "faturar junto"
      ],
      "passos": [
        "Acesse o menu **Serviços › Ordens de serviço**.",
        "Se as OSs já forem criadas com essa intenção, use **OS Vinculada** ao abrir a primeira — a árvore inteira fatura junto na NFS-e da OS raiz.",
        "Se as OSs já existem separadas e você percebeu depois que precisa cobrar as duas juntas, abra a OS que vai virar a \"filha\" e clique em **Agrupar com OS**.",
        "Escolha, na lista, a outra OS do mesmo cliente que vai virar a \"mãe\".",
        "⚠️ Só é possível agrupar OSs do mesmo cliente e que ainda não foram faturadas.",
        "✅ A partir daí, gerar a NFS-e pela OS mãe cobra as duas OSs numa nota só."
      ]
    },
    {
      "id": "os-assinatura-tela-cheia",
      "categoria": "ordens-servico",
      "titulo": "Como assinar a OS com mais espaço quando não tem canetinha?",
      "tags": [
        "assinatura",
        "assinar",
        "expandir",
        "tela cheia",
        "rotacionar",
        "dedo",
        "canetinha"
      ],
      "passos": [
        "Acesse o menu **Serviços › Ordens de serviço** e abra a OS.",
        "Na tela **Assinar OS** (ou ao concluir a OS/registrar abastecimento de equipamento), toque no campo de assinatura.",
        "O campo abre em tela cheia e tenta girar o aparelho pra paisagem automaticamente — dá bem mais espaço horizontal pra assinar com o dedo.",
        "⚠️ Alguns aparelhos (principalmente iPhone) não deixam o site girar a tela sozinho — nesse caso a área de assinatura continua grande, só sem girar; se preferir, gire o celular manualmente.",
        "Assine, confira e toque em **Usar assinatura** pra confirmar, ou **Cancelar** pra descartar e tentar de novo."
      ]
    },
    {
      "id": "pneus-cadastrar",
      "categoria": "pneus",
      "titulo": "Como cadastrar um pneu novo no sistema?",
      "tags": [
        "pneu",
        "cadastro",
        "dimensão",
        "marca",
        "série",
        "fogo",
        "sulco",
        "OTR"
      ],
      "passos": [
        "Acesse **Equipamentos → Pneus** no menu.",
        "Clique em **Novo Pneu**.",
        "Informe a **Dimensão** (ex: 29.5R25 ou 33:00 R 51) — campo obrigatório.",
        "Informe a **Marca** e o **Modelo** do pneu.",
        "Preencha o **Nº de Série / DOT** (código de rastreabilidade do fabricante).",
        "💡 O **Nº de Fogo** é o número gravado a quente no flanco do pneu pelo fabricante — muito usado em pneus OTR (mineração, construção). Registre-o se disponível.",
        "Informe a **Profundidade Inicial de Sulco** em mm (ex: 32 mm para pneu novo). Esse valor é a base para calcular o % de desgaste nas medições futuras.",
        "Informe o **Custo de Compra** em R$.",
        "Para pneus usados já adquiridos: informe as **Horas Rodadas Iniciais** (o sistema parte desse ponto).",
        "Clique em **Salvar**. O pneu entra com status **Novo** ou **Estoque** (se tiver horas).",
        "✅ Após o cadastro, use o ícone de ficha (📄) para acessar a Ficha de Acompanhamento completa do pneu."
      ]
    },
    {
      "id": "pneus-modelo-equipamento",
      "categoria": "pneus",
      "titulo": "Como definir se o equipamento usa pneus ou esteiras?",
      "tags": [
        "modelo",
        "equipamento",
        "rodagem",
        "pneu",
        "esteira",
        "damper",
        "caminhão",
        "empilhadeira",
        "articulado",
        "mapa"
      ],
      "passos": [
        "Acesse o menu **Equipamentos › Todos os equipamentos** e abra (ou crie) o equipamento.",
        "No cadastro (ou edição) do equipamento, escolha a **Rodagem**: Nenhuma, Pneu ou Esteira.",
        "Se escolher **Pneu**, selecione o **Modelo de Equipamento** (ex: DAMPER, CAMINHÃO 8X4, EMPILHADEIRA 4X2, ARTICULADO). O modelo já define quantas posições de pneu esse tipo de máquina tem.",
        "💡 Se o modelo que você precisa ainda não existe, clique em **+ Novo modelo**, informe o nome e marque as posições de pneu que ele usa (dianteiro, traseiro, 2º eixo, estepes).",
        "⚠️ Cada modelo é diferente: um DAMPER geralmente é 4x2 (sem estepe), enquanto caminhões rodoviários (caçamba, pipa, comboio) costumam ter estepe. Cadastre o modelo certo pra cada caso.",
        "Depois de salvo, o **Mapa de Pneus** do equipamento mostra só as posições cadastradas para aquele modelo — nada de posição sobrando que não existe na máquina.",
        "Se escolher **Esteira**, o modelo serve só para identificar o equipamento por enquanto — o controle de vida útil de esteiras ainda não está disponível no sistema."
      ]
    },
    {
      "id": "pneus-foto",
      "categoria": "pneus",
      "titulo": "Como adicionar fotos ao cadastro do pneu?",
      "tags": [
        "foto",
        "fotos",
        "imagem",
        "ícone",
        "upload",
        "cadastro",
        "galeria"
      ],
      "passos": [
        "Acesse **Equipamentos → Pneus**, clique em **Novo Pneu** ou no botão **Editar** de um pneu existente (inclusive um que já esteja instalado num equipamento — o botão fica na aba **Em Equipamentos** ou na própria Ficha do Pneu).",
        "No campo **Fotos do Pneu**, clique em **Adicionar foto** e escolha uma imagem (até 4MB). Repita para adicionar até **3 fotos**.",
        "💡 As fotos são opcionais. Se você não adicionar nenhuma, o sistema continua mostrando o ícone genérico de pneu no Mapa de Pneus e na tela do equipamento.",
        "Para remover uma foto, clique no **×** no canto da miniatura."
      ]
    },
    {
      "id": "pneus-instalar",
      "categoria": "pneus",
      "titulo": "Como instalar um pneu em um equipamento?",
      "tags": [
        "pneu",
        "instalar",
        "posição",
        "mapa",
        "equipamento",
        "roda",
        "eixo",
        "requisição",
        "almoxarifado"
      ],
      "passos": [
        "Acesse o menu **Equipamentos › Todos os equipamentos**, clique no equipamento e depois em **Pneus** (botão no cabeçalho).",
        "A tela exibe o **Mapa de Pneus** apenas com as posições cadastradas para o **Modelo de Equipamento** escolhido (ex: DAMPER mostra 4 posições, Caminhão 8x4 mostra 10, e assim por diante).",
        "💡 Se o equipamento ainda não tem um Modelo de Equipamento definido, o mapa mostra as 12 posições padrão. Edite o equipamento e escolha o modelo para ver só as posições reais dele.",
        "⚠️ A instalação não é mais direta: clique em **Solicitar Pneu** na posição vaga — isso abre uma requisição para o Almoxarifado. Veja o artigo \"Como funciona a requisição de pneu?\" para o passo a passo completo.",
        "✅ Depois que o Almoxarifado libera o pneu e a borracharia monta fisicamente, volte no mapa e clique em **Confirmar Instalação** para o sistema registrar o horímetro e mudar o status do pneu para **Em uso**."
      ]
    },
    {
      "id": "pneus-requisicao",
      "categoria": "pneus",
      "titulo": "Como funciona a requisição de pneu?",
      "tags": [
        "requisição",
        "solicitação",
        "almoxarifado",
        "manutenção",
        "estoque",
        "liberar",
        "borracharia",
        "controle"
      ],
      "passos": [
        "Acesse o menu **Equipamentos › Todos os equipamentos**, abra o equipamento e clique em **Pneus**.",
        "A instalação de pneu segue um fluxo de controle em 3 passos, do jeito que funciona num almoxarifado de verdade.",
        "1️⃣ **Manutenção solicita**: no Mapa de Pneus do equipamento, clique em **Solicitar Pneu** na posição vaga. Informe a dimensão desejada (opcional) e seu nome.",
        "2️⃣ **Almoxarifado libera**: na tela **Equipamentos → Pneus**, aba **Solicitações**, quem tem acesso ao estoque escolhe o pneu físico disponível e clica em **Liberar**.",
        "🔧 A peça liberada é entregue para a borracharia fazer a montagem física no equipamento — esse passo não é registrado no sistema.",
        "3️⃣ **Manutenção confirma**: depois de montado, a Manutenção confere os dados do pneu e clica em **Confirmar Instalação** (pelo Mapa de Pneus ou pela aba Solicitações) — só então o pneu aparece como instalado.",
        "💡 A aba **Solicitações** mostra um contador com as requisições pendentes (aguardando Almoxarifado ou aguardando confirmação de instalação).",
        "⚠️ Uma requisição pode ser **cancelada** a qualquer momento antes de ser instalada, tanto por quem solicitou quanto pelo Almoxarifado."
      ]
    },
    {
      "id": "pneus-relatorio",
      "categoria": "pneus",
      "titulo": "Como ver o relatório com o histórico de todos os pneus?",
      "tags": [
        "relatório",
        "histórico",
        "pneu",
        "movimentação",
        "csv",
        "pdf",
        "todos os equipamentos"
      ],
      "passos": [
        "Acesse **Equipamentos → Relatórios** e clique na aba **Pneus**.",
        "Filtre por **Equipamento** (opcional — deixe em branco para ver todos), **Posição** (opcional) e o **período** desejado.",
        "Clique em **Aplicar** para ver a lista de todas as instalações e remoções de pneu no período, com data, situação, posição, dimensão do pneu, km/h rodados, motivo da remoção e responsável.",
        "💡 O histórico de um pneu específico (todas as vezes que ele já foi instalado/removido, mesmo em equipamentos diferentes) continua disponível na **Ficha de Acompanhamento** daquele pneu — este relatório é a visão de todos os pneus juntos.",
        "Use os botões **CSV** ou **PDF** para exportar a lista filtrada."
      ]
    },
    {
      "id": "pneus-remover",
      "categoria": "pneus",
      "titulo": "Como registrar a retirada de um pneu?",
      "tags": [
        "pneu",
        "remover",
        "retirada",
        "rodízio",
        "recapagem",
        "descarte",
        "conserto"
      ],
      "passos": [
        "Acesse o menu **Equipamentos › Todos os equipamentos** e abra o equipamento.",
        "Acesse o **Mapa de Pneus** do equipamento (botão **Pneus** na tela do equipamento).",
        "Clique em **Remover** na posição do pneu desejado.",
        "O sistema mostra o preview de **horas a acumular** (diferença entre medidor atual e o horímetro de instalação).",
        "Selecione a **Razão da Retirada**: Rodízio, Mudou de Equipamento, Saiu para Conserto, Desgaste, Defeito, Recapagem, Descarte ou Outro.",
        "💡 Se o motivo for **Saiu para Conserto**, informe a **Natureza do Conserto** (ex: corte lateral, furo na BDR).",
        "Clique em **Confirmar Remoção** (botão vermelho).",
        "✅ O sistema atualiza automaticamente: acumula as horas no pneu, altera o status (Estoque, Recapando ou Descartado) e registra o histórico."
      ]
    },
    {
      "id": "pneus-profundidade",
      "categoria": "pneus",
      "titulo": "Como registrar a medição de profundidade de sulco?",
      "tags": [
        "pneu",
        "sulco",
        "profundidade",
        "mm",
        "desgaste",
        "inspeção",
        "medição",
        "H/mm"
      ],
      "passos": [
        "Acesse **Equipamentos → Pneus**, localize o pneu e clique no ícone de ficha (📄) para abrir a **Ficha de Acompanhamento**.",
        "Na seção **Profundidade de Sulco**, clique em **Nova Medição**.",
        "Informe a **data** da medição e o **total de horas** no horímetro naquele momento.",
        "Informe a **Profundidade Externa** em mm (medida com calibrador de sulco no lado externo do pneu).",
        "💡 Para pneus de eixo duplo, informe também a **Profundidade Interna** (sulco do lado que fica para dentro do eixo).",
        "Informe a **pressão encontrada** em PSI.",
        "Clique em **Registrar Medição**.",
        "✅ O sistema calcula automaticamente: **% de desgaste** (usando a profundidade inicial cadastrada) e **H/mm** (horas por milímetro de desgaste — métrica profissional para projetar vida útil).",
        "💡 O H/mm serve para projetar quando o pneu chegará ao limite de uso: divida a profundidade restante pelo H/mm."
      ]
    },
    {
      "id": "pneus-reforma",
      "categoria": "pneus",
      "titulo": "Como registrar a reforma (recapagem) de um pneu?",
      "tags": [
        "reforma",
        "recapagem",
        "recauchutagem",
        "vida",
        "vidas",
        "custo",
        "estoque"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Pneus**.",
        "Remova o pneu do equipamento com a **Razão da Retirada** = Recapagem — o status dele muda para **Recapando**.",
        "Depois que a reformadora devolver o pneu, acesse a **Ficha de Acompanhamento** desse pneu.",
        "Clique em **Registrar Reforma** (só aparece quando o pneu está com status Recapando).",
        "Informe o **Custo da Recauchutagem** (obrigatório) e, se o sulco foi renovado, a **Nova Profundidade de Sulco**.",
        "✅ Ao confirmar, o sistema soma o custo em Recauchutagem, inicia uma **nova vida** (1ª → 2ª → 3ª) e o pneu volta para o estoque, pronto para ser instalado de novo.",
        "💡 O Custo/Hora do pneu é calculado sobre o total acumulado de todas as vidas — por isso registrar a reforma corretamente é importante para esse número ficar certo."
      ]
    },
    {
      "id": "pneus-ficha",
      "categoria": "pneus",
      "titulo": "O que é a Ficha de Acompanhamento do Pneu?",
      "tags": [
        "pneu",
        "ficha",
        "histórico",
        "custo",
        "vida",
        "vidas",
        "recapagem",
        "acompanhamento"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Pneus**.",
        "A Ficha de Acompanhamento é a tela central do módulo de pneus, inspirada no modelo profissional Regigant para pneus OTR (mineração, construção).",
        "Para acessá-la, vá em **Pneus**, localize o pneu e clique no ícone 📄.",
        "A ficha exibe: dimensão, marca/modelo, nº de série, nº de fogo, status atual e **vida atual** (1ª, 2ª ou 3ª).",
        "💡 Cada vez que o pneu passa por **recapagem**, ele inicia uma nova vida. O sistema acompanha o custo e as horas separados por vida.",
        "A seção de **Custos** mostra: valor de compra, custos acumulados de consertos, custo de recauchutagem, total geral e **custo por hora trabalhada**.",
        "A seção de **Profundidade de Sulco** mostra o histórico de medições com evolução do desgaste (barra visual + tabela com H/mm).",
        "A seção de **Histórico de Instalações** lista todos os equipamentos e posições onde o pneu já esteve, com datas, horímetros, horas rodadas e razão da retirada."
      ]
    },
    {
      "id": "equipamentos-inicio-cartoes",
      "categoria": "equipamentos",
      "titulo": "Onde encontro cada coisa em Equipamentos?",
      "tags": [
        "equipamentos",
        "máquinas",
        "alertas",
        "manutenção",
        "paradas",
        "comboio",
        "tanques",
        "início",
        "inicio",
        "cartões",
        "cartoes",
        "abas",
        "onde fica"
      ],
      "passos": [
        "Acesse o menu **Equipamentos**.",
        "No menu, clique em **Equipamentos**. Abre uma tela com os cartões **Todos os equipamentos**, **Alertas de manutenção**, **Máquinas paradas**, **Relatórios**, **Comboio de lubrificação**, **Tanques do pátio** e **Notificações**.",
        "💡 **Alertas de manutenção** fica em destaque quando há manutenção vencida e **Máquinas paradas** mostra quantas estão paradas agora.",
        "Para voltar aos cartões, clique em **← Compras** no alto da tela ou no botão **Compras** da faixa de módulos."
      ]
    },
    {
      "id": "maquina-parada-registrar",
      "categoria": "equipamentos",
      "titulo": "Como registrar um equipamento que quebrou na oficina?",
      "tags": [
        "máquina parada",
        "oficina",
        "manutenção corretiva",
        "quebrou",
        "conserto",
        "F.52",
        "parada"
      ],
      "passos": [
        "Acesse **Equipamentos → Máquinas Paradas** no menu.",
        "Clique em **Nova Parada** e busque o equipamento por frota, modelo, placa ou patrimônio.",
        "Descreva o **motivo da parada** (ex: motor fundido, vazamento hidráulico).",
        "Escolha quem vai consertar: **Oficina Interna** ou **Fornecedor Externo**. Se for fornecedor, selecione o fornecedor e a especialidade (retífica, hidráulica, etc.).",
        "Preencha o **Nº da OS** (se já existir), a **prioridade** e a **previsão de liberação**, se souber.",
        "Clique em **Registrar** — a ficha fica aberta até o equipamento ser liberado da oficina.",
        "💡 Se surgir mais de um problema durante o conserto (ex: ao trocar o motor, descobrem que a bomba também quebrou), não crie uma nova ficha — registre como um novo andamento na mesma ficha.",
        "✅ Quando o equipamento estiver pronto, abra a ficha e clique em **Liberar Equipamento**, informando o medidor (horímetro/odômetro) atual."
      ]
    },
    {
      "id": "maquina-parada-andamento",
      "categoria": "equipamentos",
      "titulo": "Como acompanhar o andamento de um equipamento na oficina?",
      "tags": [
        "máquina parada",
        "andamento",
        "histórico",
        "oficina",
        "timeline",
        "previsão"
      ],
      "passos": [
        "Acesse **Equipamentos → Máquinas Paradas** e clique na linha do equipamento desejado.",
        "A tela mostra os dados da ficha (motivo, responsável, previsão de liberação) e o **histórico de andamento** abaixo.",
        "Para registrar uma atualização (ex: \"motor enviado para recuperar\", \"aguardando peça\", \"em montagem\"), escreva a descrição e clique em **Registrar**.",
        "💡 Se a previsão de liberação mudou, você pode informar a nova data junto com o andamento — o sistema mantém a previsão original para comparação.",
        "⚠️ Uma ficha com a previsão de liberação vencida aparece destacada em vermelho como **Atrasada**, tanto na lista quanto no relatório e no e-mail diário."
      ]
    },
    {
      "id": "maquina-parada-relatorio-email",
      "categoria": "equipamentos",
      "titulo": "Como funciona o relatório e o e-mail diário de máquinas paradas?",
      "tags": [
        "relatório",
        "e-mail",
        "notificação",
        "máquina parada",
        "oficina",
        "destinatários",
        "horário",
        "F.52"
      ],
      "passos": [
        "Acesse **Equipamentos → Máquinas Paradas** para ver a lista de equipamentos em manutenção corretiva a qualquer momento, com o total de dias/horas parados.",
        "Clique em **PDF** para baixar o relatório completo, pronto para impressão.",
        "Para configurar o envio automático por e-mail, acesse **Equipamentos → Notificações**.",
        "Marque os **perfis** que devem receber o relatório (ex: Encarregado de Oficina, Almoxarifado, Compras, Financeiro, RH, Gestor).",
        "Adicione **e-mails avulsos** para pessoas sem usuário no sistema (ex: responsável pela britagem ou pela usina de concreto), com um rótulo identificando o papel.",
        "Defina o **horário de envio** — cada empresa escolhe o horário que preferir.",
        "💡 O relatório é enviado todos os dias, mesmo quando não há nenhuma máquina parada — assim todos confirmam que está tudo em dia.",
        "✅ Use o botão **Enviar agora** para disparar o relatório imediatamente, sem esperar o horário configurado — útil para testar ou escalar um atraso na hora.",
        "💡 Como todos os destinatários aparecem no campo Para: do e-mail, qualquer um pode usar \"Responder a todos\" para perguntar onde travou a liberação de um equipamento atrasado."
      ]
    },
    {
      "id": "marketplace-conectar-shopee",
      "categoria": "marketplace",
      "titulo": "Como conectar minha loja da Shopee ao ERP?",
      "tags": [
        "shopee",
        "marketplace",
        "conectar",
        "integração",
        "loja",
        "pedidos"
      ],
      "passos": [
        "Acesse **Configurações > Marketplaces** no menu.",
        "No card da Shopee, clique em **Conectar Shopee**.",
        "Você será redirecionado para a página da Shopee para autorizar o acesso. Faça login na sua conta de vendedor e clique em **Confirmar**.",
        "Após autorizar, o sistema retorna automaticamente ao ERP com a conexão ativa.",
        "💡 A sincronização de pedidos começa automaticamente a cada 15 minutos. Para importar pedidos imediatamente, clique em **Sincronizar Agora**.",
        "✅ O status **Conectado** (verde) confirma que a integração está funcionando."
      ]
    },
    {
      "id": "marketplace-pedidos-shopee",
      "categoria": "marketplace",
      "titulo": "Como os pedidos da Shopee são importados?",
      "tags": [
        "shopee",
        "pedidos",
        "importar",
        "vendas",
        "estoque",
        "sincronizar"
      ],
      "passos": [
        "Acesse o menu **Configurações › Marketplaces**.",
        "Pedidos com status **Pronto para Envio**, **Em trânsito** ou **Concluído** são importados automaticamente como **Vendas** no ERP.",
        "Cada pedido importado: cria uma Venda, desconta o estoque dos produtos e gera um título financeiro (conta a receber).",
        "O ERP busca o produto pelo **SKU** cadastrado na Shopee, comparando com o **Código Original** ou **Código Interno** do produto no ERP.",
        "⚠️ Se o produto não for encontrado pelo SKU, o pedido é importado com status **Parcial** e o item sem correspondência é registrado.",
        "Pedidos já importados anteriormente são ignorados automaticamente (sem duplicação).",
        "💡 Para ver pedidos importados, acesse o módulo **Vendas** e filtre por **Shopee Marketplace** como cliente."
      ]
    },
    {
      "id": "marketplace-sync-estoque",
      "categoria": "marketplace",
      "titulo": "Como funciona a sincronização de estoque com a Shopee?",
      "tags": [
        "shopee",
        "estoque",
        "sync",
        "sincronizar",
        "quantidade",
        "anúncio"
      ],
      "passos": [
        "Acesse o menu **Configurações › Marketplaces**.",
        "Quando o estoque de um produto muda no ERP (por venda, compra ou ajuste), a nova quantidade é enviada automaticamente ao anúncio correspondente na Shopee.",
        "A sincronização funciona **apenas para produtos vinculados** — o vínculo é criado automaticamente quando um pedido da Shopee é importado.",
        "Para ver os produtos vinculados, acesse **Configurações > Marketplaces** e veja a tabela **Produtos vinculados à Shopee**.",
        "Você pode desativar a sincronização de estoque para um produto específico usando o botão **Sync Estoque** (verde/cinza) na tabela.",
        "⚠️ Se a sincronização falhar (token expirado, produto removido na Shopee), um aviso é registrado nos logs mas o ERP não é afetado.",
        "💡 Para remover um vínculo, clique no ícone 🗑️ na linha do produto. O vínculo pode ser recriado ao importar novos pedidos daquele produto."
      ]
    },
    {
      "id": "marketplace-conectar-mercado-livre",
      "categoria": "marketplace",
      "titulo": "Como conectar minha conta do Mercado Livre ao ERP?",
      "tags": [
        "mercado livre",
        "mercadolivre",
        "marketplace",
        "conectar",
        "integração",
        "loja",
        "pedidos"
      ],
      "passos": [
        "Acesse **Configurações > Marketplaces** no menu.",
        "No card do Mercado Livre, clique em **Conectar Mercado Livre**.",
        "Você será redirecionado para a página do Mercado Livre para autorizar o acesso. Faça login na sua conta de vendedor e clique em **Autorizar**.",
        "Após autorizar, o sistema retorna automaticamente ao ERP com a conexão ativa.",
        "💡 A sincronização de pedidos pagos começa automaticamente a cada 15 minutos. Para importar pedidos imediatamente, clique em **Sincronizar Agora**.",
        "✅ O status **Conectado** (verde) confirma que a integração está funcionando, junto com o nome da conta vendedora."
      ]
    },
    {
      "id": "marketplace-conectar-amazon",
      "categoria": "marketplace",
      "titulo": "Como conectar minha conta da Amazon ao ERP?",
      "tags": [
        "amazon",
        "marketplace",
        "conectar",
        "integração",
        "loja",
        "pedidos",
        "seller central"
      ],
      "passos": [
        "Acesse **Configurações > Marketplaces** no menu.",
        "No card da Amazon, clique em **Conectar Amazon**.",
        "Você será redirecionado para o Seller Central da Amazon para autorizar o acesso. Faça login na sua conta de vendedor e confirme a autorização.",
        "Após autorizar, o sistema retorna automaticamente ao ERP com a conexão ativa.",
        "💡 A sincronização de pedidos começa automaticamente a cada 15 minutos. Para importar pedidos imediatamente, clique em **Sincronizar Agora**.",
        "✅ O status **Conectado** (verde) confirma que a integração está funcionando, junto com o identificador da conta vendedora."
      ]
    },
    {
      "id": "produto-sku-marketplace",
      "categoria": "produtos",
      "titulo": "O que é o SKU Marketplace do produto?",
      "tags": [
        "sku",
        "marketplace",
        "mercado livre",
        "shopee",
        "amazon",
        "anúncio",
        "código",
        "copiar"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Produtos** e abra o produto.",
        "Todo produto novo cadastrado no ERP recebe automaticamente um código único chamado **SKU Marketplace**, no formato iniciais da empresa + código interno (ex: KMT-KO12345ABCD).",
        "Esse código serve pra qualquer marketplace (Mercado Livre, Shopee, ou outro) — não importa se você vende roupa, peça ou qualquer outro produto.",
        "💡 Ao cadastrar um produto, um aviso aparece na tela mostrando o SKU gerado, com um botão para copiar.",
        "Cole esse código no campo **SKU** ao criar o anúncio na plataforma do marketplace — é assim que o ERP identifica automaticamente qual produto corresponde a cada pedido recebido.",
        "⚠️ Produtos cadastrados antes dessa funcionalidade não têm SKU Marketplace gerado — nesse caso, o ERP continua identificando o pedido pelo **Código Original** ou **Código Interno** do produto, como já funcionava antes."
      ]
    },
    {
      "id": "almoxarifado-inicio-cartoes",
      "categoria": "almoxarifado",
      "titulo": "Onde encontro cada coisa no Almoxarifado?",
      "tags": [
        "almoxarifado",
        "requisição",
        "material",
        "solicitação de compra",
        "estoque mínimo",
        "início",
        "inicio",
        "cartões",
        "cartoes",
        "abas",
        "onde fica"
      ],
      "passos": [
        "Acesse o menu **Almoxarifado**.",
        "No menu, clique em **Almoxarifado**. Abre uma tela com os cartões **Painel**, **Requisições de material** e **Solicitações de compra**.",
        "💡 Os cartões mostram quantas requisições estão em aberto, quantos itens estão abaixo do mínimo e quantas compras estão pendentes.",
        "Para voltar aos cartões, clique em **← Compras** no alto da tela ou no botão **Compras** da faixa de módulos.",
        "⚠️ A **requisição** só pode ser alterada ou cancelada por quem a fez (enquanto o almoxarifado não atendeu) ou pelo próprio almoxarifado. Depois de atendida, só o almoxarifado cancela.",
        "💡 Se o almoxarifado separou só parte de um item (ex.: pediu 10, havia 4), na entrega vão as 4 separadas e o que falta segue na **Solicitação de Compra**. Se a requisição for cancelada, o que foi separado volta para o estoque."
      ]
    },
    {
      "id": "almoxarifado-painel",
      "categoria": "almoxarifado",
      "titulo": "O que mostra o Painel do Almoxarifado?",
      "tags": [
        "almoxarifado",
        "painel",
        "dashboard",
        "controle",
        "estoque mínimo",
        "requisição",
        "solicitação de compra"
      ],
      "passos": [
        "Acesse **Almoxarifado → Painel** no menu para ver uma visão geral de tudo que está em aberto.",
        "Os cartões no topo mostram: quantas requisições de material estão em aberto, quantas estão aguardando compra, quantas Solicitações de Compra aguardam aprovação e quantos itens estão com estoque abaixo do mínimo.",
        "A tabela **Estoque Abaixo do Mínimo** lista os produtos que precisam de reposição — só aparecem aqui produtos que têm um estoque mínimo configurado no cadastro.",
        "A lista **Solicitações de Compra Pendentes** mostra quem está aguardando aprovação de gerente; clique em qualquer linha pra ir direto pra tela de aprovação.",
        "A tabela **Movimentações Recentes** mostra as últimas retiradas de peça feitas por requisição de material, com data, produto, quantidade e quem solicitou.",
        "💡 Esse painel não substitui a lista de Requisições — ele é um resumo rápido pra saber se tem algo pendente sem precisar abrir cada tela."
      ]
    },
    {
      "id": "almoxarifado-solicitacao-compra",
      "categoria": "almoxarifado",
      "titulo": "Como funciona a Solicitação de Compra quando falta peça?",
      "tags": [
        "solicitação de compra",
        "sc",
        "sem estoque",
        "aguardando compra",
        "aprovação",
        "gerente",
        "requisição",
        "orçamento",
        "fornecedor",
        "almoxarifado"
      ],
      "passos": [
        "Acesse o menu **Almoxarifado › Requisições de material**.",
        "Quando falta atender algum item de uma requisição (com ou sem produto cadastrado), você pode gerar uma Solicitação de Compra a partir dela — não precisa esperar tentar **Atender** primeiro, se já sabe de antemão que falta a peça.",
        "Na tela de detalhe da requisição, clique em **Gerar Solicitação de Compra**, ou vá em **Almoxarifado → Solicitações de Compra → Nova Solicitação de Compra** e busque a requisição pelo número, solicitante, equipamento ou centro de custo.",
        "A Solicitação de Compra criada fica com status **Pendente de Aprovação**.",
        "💡 Enquanto estiver pendente de aprovação, o comprador pode clicar em **Adicionar Orçamento** na tela de detalhe da SC e registrar cada orçamento coletado de fornecedor (fornecedor, valor total, condição de pagamento, prazo de entrega e uma observação livre) — pode adicionar quantos orçamentos quiser, não precisa ser só o mais barato.",
        "Um gerente, administrador ou super admin abre a Solicitação de Compra, vê todos os orçamentos anexados e decide junto com o comprador (presencialmente) qual usar — o sistema não marca automaticamente um \"vencedor\", já que nem sempre o menor preço é a melhor escolha (prazo, qualidade e originalidade da peça também pesam).",
        "Depois de decidido, o gestor clica em **Aprovar** ou **Rejeitar** (rejeitar exige uma justificativa).",
        "Depois de aprovada, quando a mercadoria chegar e for conferida, quem recebe clica em **Concluir** para fechar a solicitação.",
        "⚠️ Item sem cadastro de produto (descrição livre) pode entrar na Solicitação de Compra normalmente. Se quiser cadastrar o produto antes, clique em **Cadastrar produto** ao lado do item — é um cadastro enxuto (sem custo, sem código interno manual) que já vincula o produto criado ao item automaticamente, com opção de registrar códigos equivalentes por marca (ex: mesmo filtro com código diferente na Komatsu, na MAN, na Tecfil).",
        "⚠️ A Solicitação de Compra é só um controle interno — ela não gera automaticamente uma Nota Fiscal de compra. Quando a peça chegar com nota fiscal do fornecedor, o lançamento da compra continua sendo feito normalmente em **Compras**, separado deste fluxo."
      ]
    },
    {
      "id": "patrimonio-inicio-cartoes",
      "categoria": "patrimonio",
      "titulo": "Onde encontro cada coisa no Patrimônio?",
      "tags": [
        "patrimônio",
        "bens",
        "movimentação",
        "inspeção",
        "aporte",
        "desaporte",
        "início",
        "inicio",
        "cartões",
        "cartoes",
        "abas",
        "onde fica"
      ],
      "passos": [
        "Acesse o menu **Patrimônio**.",
        "No menu, clique em **Patrimônio**. Abre uma tela com os cartões **Bens cadastrados**, **Lista geral**, **Movimentações** e **Inspeções aporte/desaporte**.",
        "💡 As inspeções de aporte e desaporte (vistoria na entrega e na devolução) ficam aqui.",
        "Para voltar aos cartões, clique em **← Compras** no alto da tela ou no botão **Compras** da faixa de módulos."
      ]
    },
    {
      "id": "patrimonio-bens-cadastrados",
      "categoria": "patrimonio",
      "titulo": "Como cadastrar um bem de patrimônio (ferramental, tanque, móveis)?",
      "tags": [
        "patrimônio",
        "bem",
        "ferramental",
        "tanque",
        "torno",
        "prensa",
        "móveis",
        "cadastro",
        "centro de custo",
        "obra",
        "fazenda"
      ],
      "passos": [
        "Acesse o menu **Patrimônio › Bens cadastrados**.",
        "Patrimônio é pra bens duráveis que não são Produto (estoque/revenda) nem Equipamento (máquina pesada com horímetro e pneus) — bomba de abastecimento, tanque de combustível, ferramental, torno, prensa, móveis de escritório, equipamento de cozinha/cantina, ferramentas de oficina.",
        "Acesse **Patrimônio → Bens Cadastrados** e clique em **Novo Patrimônio**.",
        "Preencha o **Nome** do bem e, se quiser organizar por tipo, a **Categoria** (texto livre, ex: \"Ferramental\", \"Mobiliário\", \"Máquina de Oficina\").",
        "Selecione o **Centro de Custo** — é obrigatório, e é como o sistema sabe se o bem está na empresa, numa obra ou numa fazenda específica. Se o local ainda não existir na lista, clique em **+ Novo** pra cadastrar ali mesmo.",
        "💡 Preencha **Localização Detalhada** pra ser ainda mais específico dentro do local (ex: \"Oficina — Prateleira 3\").",
        "Data e valor de aquisição, NF de compra e observação são opcionais.",
        "⚠️ Quando um bem é baixado/descartado, use **Inativar** em vez de excluir — mantém o histórico. Um bem inativado pode ser reativado a qualquer momento."
      ]
    },
    {
      "id": "patrimonio-lista-geral",
      "categoria": "patrimonio",
      "titulo": "Como ver tudo que a empresa, obra ou fazenda tem?",
      "tags": [
        "lista geral",
        "patrimônio",
        "produtos",
        "equipamentos",
        "centro de custo",
        "local",
        "obra",
        "fazenda",
        "inventário"
      ],
      "passos": [
        "Acesse **Patrimônio → Lista Geral** para ver, numa tabela só, todos os Produtos, Equipamentos e bens de Patrimônio cadastrados no sistema.",
        "Use o filtro de **Centro de Custo** no topo pra ver só o que está num local específico (uma obra ou fazenda, por exemplo) — ou deixe em \"Todos os locais\" pra ver tudo.",
        "Os botões **Produto / Equipamento / Patrimônio** filtram por tipo de bem.",
        "Clique em qualquer linha de Produto ou Equipamento pra ir direto à tela de detalhe dele. Linhas de Patrimônio não têm tela de detalhe própria — a edição é feita em **Patrimônio → Bens Cadastrados**.",
        "⚠️ Pra um Equipamento aparecer com o local certo nessa lista, ele precisa ter o campo **Centro de Custo** preenchido no cadastro dele (Editar Equipamento) — equipamentos antigos podem estar sem esse campo até serem atualizados."
      ]
    },
    {
      "id": "vendas-cobrar-maquininha",
      "categoria": "vendas",
      "titulo": "Como cobrar o cliente com cartão na maquininha?",
      "tags": [
        "maquininha",
        "cartão",
        "cartao",
        "cobrar",
        "débito",
        "credito",
        "pix",
        "stone",
        "pagamento",
        "título",
        "financeiro"
      ],
      "passos": [
        "Acesse o menu **Vendas › Orçamentos e vendas** e abra a venda.",
        "Com uma maquininha já cadastrada (veja \"Como cadastrar a maquininha de cartão?\"), abra a **venda** ou o **título** da venda no Financeiro.",
        "Na seção Pagamento (venda) ou no menu **Ações** da parcela em aberto (Financeiro), clique em **Cobrar na Maquininha**.",
        "Escolha a maquininha (se só tiver uma, já vem selecionada), a forma de pagamento — **Débito**, **Crédito** ou **Pix** — e, se for crédito, o número de parcelas.",
        "Clique em **Cobrar**. A cobrança é enviada pra maquininha na hora.",
        "⚠️ Isso só dispara a cobrança — não confirma o pagamento na hora. Aguarde o cliente concluir na maquininha (inserir o cartão ou escanear o QR Code do Pix).",
        "✅ Assim que o pagamento é confirmado, a parcela é baixada automaticamente, sem precisar fazer nada. Se quiser confirmar antes, use o botão **Verificar status** que aparece ao lado."
      ]
    },
    {
      "id": "vendas-etiqueta-envio",
      "categoria": "vendas",
      "titulo": "Como imprimir a etiqueta para colar na caixa que vai pela transportadora?",
      "tags": [
        "etiqueta de envio",
        "etiqueta transportadora",
        "remetente",
        "destinatário",
        "despachar",
        "embalagem",
        "retirada",
        "quem vai retirar",
        "autorização de retirada",
        "etiqueta A4"
      ],
      "passos": [
        "Acesse o menu **Vendas › Orçamentos e vendas** e abra a venda.",
        "Abra a venda (ou a nota fiscal) e clique em **Etiqueta de Envio**.",
        "Os dados da sua empresa (remetente) e do cliente (destinatário) já vêm preenchidos. Se a venda tem nota fiscal, o endereço do destinatário vem da nota.",
        "Se o cliente mandou outra pessoa buscar a mercadoria, marque **Outra pessoa vai retirar a mercadoria** e preencha o nome, o documento, o contato e a cidade onde ela vai retirar.",
        "Confira **Transportadora**, **Volumes** e o número da nota no bloco Transporte — tudo pode ser alterado.",
        "💡 O que você mudar em **Remetente (sua empresa)** — como e-mail ou slogan — fica guardado neste navegador para as próximas etiquetas. Para voltar aos dados da Configuração da Empresa, clique em **Restaurar**.",
        "Clique em **Baixar PDF** para salvar ou em **Imprimir** para mandar direto para a impressora.",
        "⚠️ A logo e o slogan que aparecem ao fundo vêm da **Configuração da Empresa**. Se a logo não aparecer, cadastre-a lá.",
        "✅ A etiqueta sai em folha A4, pronta para colar na embalagem."
      ]
    },
    {
      "id": "nfe-credito-icms-simples-csosn-101",
      "categoria": "nfe",
      "titulo": "Como emitir a nota permitindo o cliente aproveitar o crédito de ICMS?",
      "tags": [
        "csosn 101",
        "crédito de icms",
        "aproveitamento de crédito",
        "artigo 23",
        "lc 123",
        "simples nacional",
        "cst",
        "nota recusada",
        "alíquota de crédito"
      ],
      "passos": [
        "Acesse o menu **Fiscal › Notas fiscais de produto** e abra a nota (ou emita a partir da venda).",
        "Use quando o cliente (normalmente empresa do regime normal) pede para aproveitar o crédito de ICMS da sua nota.",
        "Na tela da NF-e, na coluna **Sit. Tributária** do item, escolha **101**.",
        "Aparece o campo **Alíquota de crédito de ICMS (CSOSN 101)**: informe a alíquota do mês que a contabilidade passar (ex.: 2,75). O sistema lembra a última usada.",
        "✅ O valor do crédito é calculado sozinho e o texto \"PERMITE O APROVEITAMENTO DO CREDITO DE ICMS NO VALOR DE R$ ... NOS TERMOS DO ARTIGO 23 DA LC 123\" entra automático nas informações complementares.",
        "💡 Não precisa digitar esse texto nas observações. Se já estiver digitado, o sistema troca pelo calculado para não duplicar.",
        "⚠️ Sem a alíquota preenchida, o sistema não deixa transmitir a nota com CSOSN 101."
      ]
    },
    {
      "id": "os-deslocamento-preenchido",
      "categoria": "ordens-servico",
      "titulo": "Como lançar o deslocamento (ida e volta) na OS sem digitar tudo de novo?",
      "tags": [
        "deslocamento",
        "trecho",
        "viagem",
        "ida e volta",
        "km",
        "odômetro",
        "destino",
        "cidade",
        "uf",
        "registros"
      ],
      "passos": [
        "Acesse o menu **Serviços › Ordens de serviço**.",
        "Abra a OS, vá na aba **Registros** e escolha **Deslocamento**. Clique em **Adicionar**.",
        "No **primeiro trecho (ida)** o sistema já preenche a cidade de saída com a cidade da sua empresa e o **Destino** com o **local de atendimento** informado na criação da OS (local, cidade e UF).",
        "Nos **trechos seguintes**, a saída já vem com a cidade, a UF, o local e o **odômetro** de onde o trecho anterior chegou.",
        "✅ Se o trecho anterior chegou no local de atendimento, o novo trecho é tratado como **volta**: o destino já vem com o ponto de partida do primeiro trecho.",
        "Confira as datas, preencha as horas e o **Odômetro chegada** e clique em **Salvar**.",
        "💡 Tudo continua editável — se a rota foi diferente (ex.: passou em outro cliente no caminho), é só alterar os campos antes de salvar.",
        "💡 Nas **Despesas de viagem**, o campo **Cidade/UF** também já vem com a cidade do local de atendimento."
      ]
    },
    {
      "id": "inspecao-aporte-desaporte",
      "categoria": "patrimonio",
      "titulo": "Como fazer a inspeção de chegada ou saída de um equipamento?",
      "tags": [
        "aporte",
        "desaporte",
        "inspeção",
        "checklist",
        "chegada",
        "saída",
        "entrega",
        "devolução",
        "equipamento novo",
        "formulário em branco",
        "imprimir",
        "horímetro",
        "km"
      ],
      "passos": [
        "Acesse **Patrimônio → Inspeções Aporte/Desaporte** e clique em **Nova Inspeção**.",
        "Escolha o **Tipo**: **Aporte** quando o equipamento chega, **Desaporte** quando ele sai.",
        "No aporte de um equipamento que ainda não está no sistema, deixe marcado **Novo (ainda não está na base)** e preencha marca, modelo, série, ano, **Rodagem** (pneu ou esteira), placa, frota e patrimônio. Se ele já estiver cadastrado, marque **Já cadastrado** e escolha na lista.",
        "No desaporte, escolha o equipamento na lista. O **Horímetro** (ou **Km**) já vem preenchido com o do último abastecimento: confira no painel e corrija se mudou.",
        "Escolha a **Categoria do checklist** (ex: Maquinários / Veículos), se ela não vier preenchida.",
        "Clique em **Preencher no sistema** para marcar o checklist na tela, ou em **Imprimir em branco** para levar o formulário a campo e preencher à mão.",
        "💡 Cada item tem o seu jeito de marcar: peças usam **Normal / Regular / Crítico / Ausente** e os problemas daquela peça (ex.: filtro de ar: **Sujo**, **Amassado**, **Rasgado**); medições (pressão, temperatura) usam **Baixa / Normal / Alta** e o valor lido; e itens como alarmes e faróis usam **Funciona / Com falha / Não funciona**.",
        "💡 A rodagem vem do cadastro do equipamento. Se ele ainda não tiver, a tela pergunta uma vez em **Rodagem do equipamento** e grava no cadastro. A inspeção mostra só os itens da rodagem: equipamento de pneu não mostra roletes, sapatas e corrente de esteira, e equipamento de esteira não mostra pneus, estepe e macaco.",
        "💡 No desaporte, cada item mostra como estava no aporte. O que piorou fica destacado em vermelho e o PDF sai com as duas colunas lado a lado, mais as horas trabalhadas (ou km rodados) entre a entrada e a saída.",
        "💡 Depois de criada, dá para corrigir o **Horímetro** (ou **Km**) e a **Data da inspeção** no quadro **Dados da inspeção**, no topo da tela. O link **Usar o do último abastecimento** preenche o valor sozinho e **Editar dados do equipamento** abre o cadastro (marca, série, placa etc.).",
        "✅ No aporte de equipamento novo, ele já fica cadastrado em **Equipamentos**, e no desaporte é só escolher ele na lista."
      ]
    },
    {
      "id": "inspecao-checklist-itens",
      "categoria": "patrimonio",
      "titulo": "Como mudar o que pode ser marcado em cada item da inspeção?",
      "tags": [
        "checklist",
        "itens do checklist",
        "ocorrências",
        "problemas",
        "vazamento",
        "sujo",
        "medição",
        "pressão",
        "funcionamento",
        "aporte",
        "desaporte"
      ],
      "passos": [
        "Acesse **Patrimônio → Itens do Checklist**.",
        "Escolha a categoria no topo (ex: **Maquinários / Veículos**).",
        "Em cada item, escolha a **Avaliação**: **Peça / componente**, **Medição** ou **Funcionamento**.",
        "Use **Mostrar itens de: Todos / Pneu / Esteira** no topo para ver só os itens de um tipo de equipamento. Os itens que valem só para pneu ou só para esteira têm uma etiqueta **Pneu** ou **Esteira** ao lado do nome, que dá para trocar se precisar.",
        "Nas peças, ajuste as **Ocorrências**: clique no **x** para tirar um problema que não faz sentido ou em **+ adicionar** para incluir outro.",
        "💡 Use **Aporte em branco**, **Desaporte em branco** ou **Baixar lista (PDF)** no topo da tela para imprimir.",
        "✅ Cada mudança é salva na hora e vale para as próximas inspeções e formulários impressos.",
        "⚠️ Inspeções já feitas não mudam."
      ]
    },
    {
      "id": "licitacoes-montar-perfil",
      "categoria": "licitacoes",
      "titulo": "Como escolher quais licitações o sistema vai procurar para mim?",
      "tags": [
        "licitação",
        "licitações",
        "edital",
        "pregão",
        "PNCP",
        "perfil de interesse",
        "palavras-chave",
        "governo",
        "prefeitura",
        "órgão público",
        "ramo"
      ],
      "passos": [
        "Acesse o menu **Licitações** e clique em **Perfil de interesse**.",
        "No alto aparece o **ramo da empresa**, lido das atividades do CNPJ. Embaixo das caixas de texto ficam as sugestões de palavras, montadas pelo ramo e pelos produtos que você mais vende: clique numa sugestão para incluir.",
        "Em **Palavras-chave**, escreva uma palavra ou expressão por linha (ex.: **capota**, **fibra de vidro**, **locação de sistema**). Plural e acento não importam.",
        "Em **Palavras de exclusão**, coloque o que parece mas não é do seu ramo (ex.: **capota marítima**). Item com essas palavras é ignorado.",
        "Marque os **estados** onde a empresa atende. Sem nenhum marcado, a busca é no Brasil inteiro.",
        "Se quiser, informe a **faixa de valor** dos itens que interessam.",
        "Deixe ligado **Monitorar editais todos os dias** e clique em **Salvar**.",
        "💡 O edital só entra na lista quando algum **item** dele tem uma das palavras-chave. Isso corta muito ruído, como uma picape que vem com capota.",
        "✅ A busca roda sozinha todo dia de manhã. Para ver na hora, use **Buscar agora** na lista."
      ]
    },
    {
      "id": "licitacoes-acompanhar",
      "categoria": "licitacoes",
      "titulo": "Como acompanhar uma licitação que me interessou?",
      "tags": [
        "licitação",
        "edital",
        "acompanhar",
        "situação",
        "proposta",
        "ganhei",
        "descartar",
        "prazo",
        "anotações"
      ],
      "passos": [
        "Acesse o menu **Licitações**.",
        "Em **Licitações**, a aba **Abertos** mostra os editais que ainda recebem proposta, do que mais combina com o seu ramo para o que menos combina.",
        "A coluna **Combina** vai de 0 a 100. Sobe quando vários itens batem, quando a palavra está no objeto do edital, quando o item é igual ao que você já vende e quando o item é exclusivo para microempresa (ME/EPP).",
        "Clique no edital para ver os **itens do seu ramo**, com quantidade e valor estimado.",
        "Em **Andamento**, marque como **Tenho interesse**, **Vou participar**, **Proposta enviada**, **Ganhei**, **Não ganhei** ou **Descartado**.",
        "Use **Anotações** para guardar documentos pedidos, preço que pretende ofertar ou contato no órgão.",
        "⚠️ Fique de olho no prazo: a lista avisa quando faltam 3 dias ou menos.",
        "💡 A aba **Em andamento** junta tudo que você marcou como interesse, participação ou proposta enviada."
      ]
    },
    {
      "id": "licitacoes-enviar-proposta",
      "categoria": "licitacoes",
      "titulo": "Consigo enviar a proposta da licitação pelo sistema?",
      "tags": [
        "proposta",
        "enviar proposta",
        "licitação",
        "pregão",
        "compras.gov",
        "plataforma",
        "lance"
      ],
      "passos": [
        "Acesse o menu **Licitações** e abra o edital.",
        "Não. O sistema procura e organiza os editais, mas a proposta é enviada na plataforma que o órgão escolheu (Compras.gov.br, BLL, Licitações-e, Portal de Compras Públicas e outras).",
        "No edital, clique em **Abrir edital no PNCP**: lá estão os arquivos do edital e a indicação da plataforma.",
        "⚠️ Cada plataforma pede cadastro próprio da empresa. Faça o cadastro com antecedência, porque alguns levam dias para serem aprovados.",
        "✅ Depois de enviar, volte ao sistema e marque **Proposta enviada** para não perder o acompanhamento."
      ]
    },
    {
      "id": "licitacoes-documentos-certidoes",
      "categoria": "licitacoes",
      "titulo": "Como ver o edital e as certidões que a licitação pede?",
      "tags": [
        "edital",
        "certidões",
        "certidão",
        "habilitação",
        "documentos",
        "CND",
        "FGTS",
        "CNDT",
        "falência",
        "atestado",
        "SICAF",
        "plataforma",
        "baixar edital",
        "prova de conceito"
      ],
      "passos": [
        "Acesse o menu **Licitações** e abra o edital.",
        "Em **Licitações**, abra o edital e clique em **Ler edital e listar exigências**. O sistema baixa o edital no PNCP e lê o texto (leva de 5 a 30 segundos).",
        "Em **Documentos do edital** ficam todos os arquivos publicados (edital, termo de referência, anexos, retificações): clique para baixar.",
        "O botão **Plataforma da proposta** abre o processo no site onde a proposta é enviada (Compras.gov.br, BLL, Portal de Compras Públicas e outros).",
        "Em **Habilitação** aparecem as certidões e documentos pedidos, separados por grupo: jurídica, fiscal e trabalhista, econômico-financeira, técnica e declarações.",
        "Clique no nome do documento para ver a **frase do edital** onde ele foi pedido.",
        "Marque a caixinha dos documentos que a empresa **já tem em dia**. O contador mostra quantos estão prontos.",
        "Use **Ler a seção de habilitação do edital** para ler o trecho completo sem abrir o PDF.",
        "💡 Retificações também são lidas: se uma alteração do edital passou a pedir prova de conceito, por exemplo, ela aparece na lista.",
        "⚠️ A lista é montada a partir do texto do edital e pode ter falta ou sobra. Confira sempre no edital completo antes de enviar a proposta.",
        "⚠️ Edital escaneado (imagem) ou em ZIP/Word não pode ser lido automaticamente: o sistema avisa e você abre o arquivo pelo link."
      ]
    },
    {
      "id": "licitacoes-aviso-email",
      "categoria": "licitacoes",
      "titulo": "Como receber por e-mail as licitações que combinam com a empresa?",
      "tags": [
        "e-mail",
        "email",
        "aviso",
        "alerta",
        "notificação",
        "licitação",
        "edital",
        "nota",
        "combina"
      ],
      "passos": [
        "Abra **Licitações** › **Perfil de interesse** e desça até **Aviso por e-mail**.",
        "Deixe marcado **Avisar por e-mail** e escolha a **nota mínima** (de 50 a 90). A nota é a mesma da coluna **Combina** da lista.",
        "O aviso vai para o **e-mail da empresa** cadastrado em Configurações › Empresa. Clique em **Salvar**.",
        "✅ Depois de cada busca (todo dia de manhã ou no Buscar agora), chega um único e-mail com a lista dos editais novos acima da nota, com valor estimado, prazo e links para o ERP e para o edital.",
        "💡 Cada edital é avisado **uma vez só**. Edital descartado ou com prazo encerrado não é enviado.",
        "💡 Os editais que encerram em até 3 dias aparecem primeiro, com o aviso em vermelho.",
        "💡 70 é um bom começo. Se vierem e-mails demais, suba a nota; se não chegar nada por muitos dias, baixe para 60.",
        "⚠️ Sem e-mail no cadastro da empresa, o aviso não é enviado e a tela do perfil mostra um alerta."
      ]
    },
    {
      "id": "compra-lotes-nfe-fornecedor",
      "categoria": "compras",
      "titulo": "Os lotes da nota do fornecedor entram sozinhos no estoque?",
      "tags": [
        "lote",
        "rastro",
        "importar nota",
        "nf-e de compra",
        "validade",
        "anvisa",
        "entrada"
      ],
      "passos": [
        "Acesse o menu **Compras › Importar XML**.",
        "Sim, para empresas com o Módulo ANVISA ativo. Ao importar a NF-e de compra, cada item que o fornecedor mandou com lote mostra uma etiqueta roxa com o número do lote, a quantidade e a validade.",
        "Ao confirmar a importação, os lotes são criados em **Estoque → Controle de Lotes** com a validade, a data de fabricação e o custo da nota. Se o lote já existia, a quantidade é somada a ele.",
        "Se você converter caixas em unidades na importação, a quantidade dos lotes também é convertida.",
        "✅ O produto que chega com lote passa a ter **Controla lote (ANVISA)** marcado no cadastro.",
        "⚠️ Se a compra for excluída, os lotes dela saem do saldo. Se algum desses lotes já foi vendido, a exclusão é bloqueada."
      ]
    },
    {
      "id": "produto-controla-lote",
      "categoria": "produtos",
      "titulo": "Como faço para um produto só sair com lote?",
      "tags": [
        "controla lote",
        "anvisa",
        "lote obrigatório",
        "produto",
        "rastreabilidade"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Produtos**.",
        "Abra o cadastro do produto e marque **Controla lote (ANVISA)**.",
        "Com essa marcação, a separação do pedido só é concluída quando a quantidade toda do produto estiver distribuída em lotes dentro da validade.",
        "💡 O campo aparece só para empresas com o Módulo ANVISA ativo, e é marcado sozinho quando a nota do fornecedor chega com lote."
      ]
    },
    {
      "id": "orcamento-vitrine-promocoes",
      "categoria": "vendas",
      "titulo": "Como ver no orçamento os produtos em promoção ou perto de vencer?",
      "tags": [
        "promoção",
        "vitrine",
        "ofereça também",
        "vencimento",
        "validade",
        "lote vencendo",
        "oferecer",
        "desconto",
        "orçamento"
      ],
      "passos": [
        "Acesse o menu **Vendas › Novo orçamento**.",
        "Ao montar um orçamento de produto, aparece acima da lista de itens a faixa amarela **Ofereça também**.",
        "Ela mostra os produtos em promoção (preço de tabela riscado e preço da promoção) e os que têm lote perto do vencimento, com o lote, a validade e a quantidade.",
        "Clique em **Incluir com promoção** para colocar o produto no orçamento já com o preço da promoção.",
        "💡 A faixa pode ser recolhida clicando no título. Ela some quando não há nada para oferecer.",
        "⚠️ Lote vencido e produto sem estoque não aparecem.",
        "💡 O prazo de \"perto do vencimento\" é o mesmo do aviso de lotes da empresa (90 dias se não for alterado)."
      ]
    },
    {
      "id": "painel-lotes-vencendo",
      "categoria": "produtos",
      "titulo": "Como sei quais lotes precisam de promoção ou sair da venda?",
      "tags": [
        "lote vencido",
        "vencendo",
        "validade",
        "promoção",
        "painel",
        "aviso",
        "gerente"
      ],
      "passos": [
        "Acesse o menu **Dashboard**.",
        "No **Dashboard**, o cartão de lotes separa o que precisa de atenção em três linhas.",
        "Em vermelho, **vencidos**: retire da venda (eles já não saem na separação).",
        "Em laranja, **vencendo sem promoção**: avalie criar uma promoção para vender antes de vencer.",
        "Em amarelo, **em promoção**: já estão sendo oferecidos aos vendedores no orçamento.",
        "Clique no cartão para abrir **Estoque → Controle de Lotes**, onde há o botão para criar a promoção do lote.",
        "✅ Toda segunda de manhã a mesma lista também chega por e-mail para administradores, gerentes, estoque e compras."
      ]
    },
    {
      "id": "vendedor-painel",
      "categoria": "vendas",
      "titulo": "O que o vendedor vê no painel?",
      "tags": [
        "painel do vendedor",
        "dashboard vendedor",
        "orçamentos para cobrar",
        "clientes para reativar",
        "mais vendidos",
        "vendedor",
        "meta"
      ],
      "passos": [
        "Acesse o menu **Dashboard** com o usuário do vendedor.",
        "Ao entrar, o vendedor vê as vendas dele (hoje e no mês) e quanto isso representa do total da empresa.",
        "Também vê o total de vendas e de orçamentos da empresa no mês. Nenhum valor do financeiro (contas a pagar ou a receber) aparece para o vendedor.",
        "**Orçamentos para cobrar**: os orçamentos abertos dele que vencem nos próximos 7 dias, com o telefone do cliente.",
        "**Clientes para reativar**: clientes que compraram dele e estão há mais de 60 dias sem pedido.",
        "**Mais vendidos da empresa** (últimos 30 dias) e **Ofereça também** (promoções e lotes perto do vencimento) ajudam a oferecer mais itens no pedido.",
        "💡 Clique no orçamento ou no cliente da lista para abrir direto."
      ]
    },
    {
      "id": "vendas-links-whatsapp-origem",
      "categoria": "vendas",
      "titulo": "Como saber de onde vêm os clientes que me chamam no WhatsApp?",
      "tags": [
        "whatsapp",
        "link",
        "link curto",
        "origem",
        "instagram",
        "facebook",
        "panfleto",
        "divulgação",
        "marketing",
        "propaganda",
        "rádio",
        "qr code",
        "de onde veio",
        "campanha"
      ],
      "passos": [
        "Abra **Vendas › Links de WhatsApp** (empresas só de serviço: **Serviços › Links de WhatsApp**) e clique em **Novo link**.",
        "Em **Onde vai divulgar** escreva o lugar (ex.: Instagram, Panfleto da feira) ou toque numa das sugestões.",
        "Confira o **WhatsApp que vai receber** — já vem o telefone da empresa, mas pode ser o de um vendedor.",
        "Ao tocar numa sugestão, a **Frase que já vem escrita** é preenchida sozinha (ex.: \"Olá! Ouvi vocês na rádio.\"). Você pode trocar pela sua.",
        "Clique em **Salvar** e depois no botão de copiar para colocar o link na bio, no post ou no anúncio.",
        "✅ Quem clicar abre o WhatsApp da empresa com a frase pronta — você já sabe de onde a pessoa veio antes de responder.",
        "💡 Crie um link para cada lugar (Instagram, Facebook, panfleto, cartão de visita). Assim a lista mostra qual divulgação traz mais gente.",
        "⚠️ A contagem mostra quantas pessoas **abriram** o WhatsApp pelo link, não quantas mandaram mensagem ou compraram."
      ]
    },
    {
      "id": "vendas-links-whatsapp-qr-code",
      "categoria": "vendas",
      "titulo": "Como colocar um QR Code do WhatsApp no panfleto ou no balcão?",
      "tags": [
        "qr code",
        "qrcode",
        "panfleto",
        "cartão de visita",
        "imprimir",
        "balcão",
        "whatsapp",
        "código"
      ],
      "passos": [
        "Acesse o menu **Configurações › Links de WhatsApp**.",
        "Em **Vendas › Links de WhatsApp**, crie um link só para o material impresso (ex.: \"Panfleto\").",
        "Clique no ícone de **QR Code** ao lado do link e depois em **Baixar imagem do QR Code**.",
        "Mande a imagem para a gráfica ou cole na arte do panfleto, cartão ou adesivo do balcão.",
        "✅ Quem apontar a câmera do celular abre o WhatsApp da empresa direto, e o clique entra na contagem do panfleto.",
        "💡 Se o material sair de circulação, use o botão de **desativar**: quem abrir verá que o link não está mais disponível."
      ]
    },
    {
      "id": "simples-apuracao-mensal",
      "categoria": "nfe",
      "titulo": "Como sei quanto vou pagar de DAS e o que digitar no PGDAS-D?",
      "tags": [
        "simples nacional",
        "das",
        "pgdas",
        "pgdas-d",
        "imposto do mês",
        "guia do simples",
        "vencimento do das",
        "feriado",
        "apuração",
        "rbt12",
        "alíquota",
        "anexo",
        "faturamento do mês",
        "declaração mensal",
        "fator r"
      ],
      "passos": [
        "Acesse o menu **Fiscal › Apuração do Simples** e escolha o **Mês** (o sistema já abre no mês passado, que é o que vence no dia 20).",
        "Os quadros do topo mostram a **Receita** do mês, o **RBT12** (faturamento dos 12 meses anteriores), o **DAS estimado** e o **Vencimento**.",
        "💡 O **Vencimento** já considera fim de semana e feriado nacional: se o dia 20 cair num dia sem banco (como 20/11, Consciência Negra), a data passa para o primeiro dia útil seguinte, igual à guia do PGDAS-D.",
        "Em **O que digitar no PGDAS-D** aparecem as atividades que você deve marcar no portal e a receita de cada uma. Clique na linha para ver o valor de cada imposto.",
        "Em **Notas do mês** você confere nota por nota o que entrou na receita e o que ficou de fora (remessas, devoluções de compra, canceladas e notas de homologação).",
        "💡 Se você começou a usar o sistema há menos de 12 meses, informe o faturamento dos meses anteriores em **Receitas anteriores** — o valor de cada mês está no extrato do PGDAS-D. Sem isso, a alíquota calculada fica menor que a real.",
        "💡 Empresa aberta há menos de 12 meses: preencha **Início de atividade** em **Configuração**, no fim da tela. No primeiro ano, o RBT12 é a média dos meses de atividade vezes 12 (no primeiro mês, a receita do próprio mês vezes 12), como manda a lei.",
        "⚠️ É uma prévia para conferência: nada é enviado à Receita. Confira com o seu contador antes de transmitir a declaração."
      ]
    },
    {
      "id": "simples-revisao-5-anos",
      "categoria": "nfe",
      "titulo": "Paguei Simples Nacional a mais nos últimos anos? Como confiro?",
      "tags": [
        "simples nacional",
        "restituição",
        "pago a mais",
        "revisão",
        "retificar",
        "retificação",
        "pgdas-d",
        "extrato",
        "das",
        "5 anos",
        "anexo errado",
        "recuperar imposto"
      ],
      "passos": [
        "Acesse o menu **Fiscal › Revisão dos últimos 5 anos**.",
        "No portal do Simples Nacional, entre no **PGDAS-D**, abra **Consultar Declarações**, escolha o ano e clique em **Imprimir Extrato** em cada mês. Salve os PDFs numa pasta.",
        "No menu **Fiscal**, abra **Revisão dos últimos 5 anos** e clique em **Importar extratos do PGDAS-D**. Selecione todos os PDFs de uma vez.",
        "Os quadros do topo mostram o total declarado, quanto deveria ter sido e a diferença, separada em **Receita Federal**, **ISS da prefeitura** e **ICMS do estado**.",
        "Na tabela, cada mês mostra como a receita foi declarada e o valor correto. Clique no mês para ver imposto por imposto.",
        "Na coluna **Pagamento**, confira se o mês foi pago. O extrato só reconhece o DAS gerado na própria declaração — se você pagou por outro DAS (por exemplo, em atraso), marque **Pago**.",
        "⚠️ Ao corrigir venda de mercadoria declarada como serviço, o ISS sai e entra o ICMS do estado, com multa e juros. O quadro **ICMS que passa a ser devido** mostra esse valor.",
        "⚠️ O prazo para pedir de volta é de 5 anos. Meses em vermelho na coluna **Prazo** vencem nos próximos 3 meses.",
        "💡 Use **Imprimir** para levar o relatório ao seu contador antes de retificar as declarações."
      ]
    },
    {
      "id": "nfe-homologacao-sem-valor",
      "categoria": "nfe",
      "titulo": "O que significa a etiqueta \"Homologação – sem valor fiscal\" na nota?",
      "tags": [
        "homologação",
        "homologacao",
        "teste",
        "sem valor fiscal",
        "nota de teste",
        "ambiente",
        "produção",
        "nota não vale"
      ],
      "passos": [
        "Acesse o menu **Fiscal › Notas fiscais de produto** e veja a etiqueta na nota.",
        "A nota foi emitida no ambiente de teste da SEFAZ. Para a SEFAZ ela não existe: não serve como documento para o cliente e não conta no faturamento.",
        "Isso acontece quando a empresa está configurada em **homologação** (usado para testes) no momento da emissão.",
        "⚠️ Se a venda foi real, volte a configuração para **produção** e emita uma nova nota para o cliente.",
        "✅ Essas notas ficam fora do total de notas emitidas e da apuração do Simples automaticamente."
      ]
    },
    {
      "id": "nfe-dados-pagamento-cartao-pix",
      "categoria": "nfe",
      "titulo": "Como informar na nota os dados do pagamento em cartão ou PIX?",
      "tags": [
        "cartão",
        "pix",
        "maquininha",
        "tef",
        "autorização",
        "comprovante",
        "goiás",
        "in 1608",
        "pagamento eletrônico",
        "vincular pagamento"
      ],
      "passos": [
        "Acesse o menu **Fiscal › Notas fiscais de produto** e abra a nota (ou emita a partir da venda).",
        "Na emissão da NF-e, em **Dados sobre a Nota Fiscal**, escolha a **Forma de pagamento** (cartão de crédito, débito ou PIX).",
        "No bloco **Dados do pagamento**, em **Como foi recebido**, escolha **Integrado ao sistema** ou **Não integrado (maquininha avulsa)**.",
        "Copie do comprovante a **Data do pagamento**, o **Código de autorização** (cartão) ou o **Identificador da transação** (PIX), o **CNPJ da maquininha** ou do banco e o **CNPJ de quem recebeu** (sua empresa).",
        "No cartão, informe também a **Bandeira** e o **Terminal**, se aparecerem no comprovante.",
        "⚠️ Em Goiás, a IN 1.608/2025 exige que pagamento em cartão e PIX esteja vinculado à nota. Boleto não entra na regra.",
        "💡 O PIX por chave (estático) não aceita esses dados na NF-e — só o PIX gerado com QR Code dinâmico.",
        "✅ Os dados saem no XML da nota e o sistema avisa antes de transmitir se faltar algo em pagamento por cartão ou PIX.",
        "💡 Se a venda foi cobrada na maquininha Stone ligada ao sistema, a nota já nasce com esses dados preenchidos."
      ]
    },
    {
      "id": "nfe-pagamento-depois-da-nota-econf",
      "categoria": "nfe",
      "titulo": "Como registrar na nota um PIX ou cartão que o cliente pagou depois?",
      "tags": [
        "conciliação financeira",
        "econf",
        "pagamento depois",
        "pix depois",
        "venda a prazo",
        "goiás",
        "in 1608",
        "vincular pagamento",
        "nota já emitida"
      ],
      "passos": [
        "Abra a nota fiscal já autorizada em **Notas fiscais de produto** → **Detalhes**.",
        "Na seção **Pagamentos recebidos depois da nota**, clique em **Registrar pagamento**.",
        "Escolha a **Forma de pagamento**, confira o **Valor pago** e a **Data do pagamento** e copie do comprovante o **Identificador da transação** (PIX) ou o **Código de autorização** (cartão).",
        "Informe o **CNPJ do banco** ou da maquininha e o **CNPJ de quem recebeu** (sua empresa).",
        "Clique em **Registrar na SEFAZ** e depois em **Confirmar e enviar à SEFAZ**.",
        "✅ O registro aparece na lista com o protocolo da SEFAZ e o botão **XML** para baixar o arquivo.",
        "⚠️ Em Goiás (IN 1.608/2025) é obrigatório para PIX e cartão pagos depois da emissão. Boleto não precisa.",
        "💡 Registrou errado? Use **Cancelar** na linha do pagamento e registre de novo."
      ]
    },
    {
      "id": "listas-quantas-linhas-por-pagina",
      "categoria": "clientes",
      "titulo": "Como escolho quantas linhas aparecem na lista?",
      "tags": [
        "linhas",
        "página",
        "paginação",
        "exibindo",
        "automático",
        "quantidade",
        "lista",
        "tela pequena",
        "TV",
        "notebook",
        "rodapé",
        "clientes",
        "fornecedores",
        "produtos",
        "categorias"
      ],
      "passos": [
        "Acesse qualquer lista do menu, por exemplo **Cadastros › Clientes**.",
        "No rodapé da lista, ao lado de **Exibindo**, fica a quantidade de linhas por página.",
        "Em **Automático**, o sistema mostra as linhas que cabem na sua tela. O número entre parênteses diz quantas são.",
        "💡 No notebook e na TV a quantidade pode ser diferente: cada tela mostra o que cabe, sem esconder a última linha.",
        "Se preferir um número fixo, escolha **10**, **20**, **50** ou **100**. Aí a lista pode ficar maior que a tela e você rola para ver o resto.",
        "✅ Cada lista lembra a sua escolha na próxima vez que você abrir."
      ]
    },
    {
      "id": "checklist-abrir-fechar-secoes",
      "categoria": "patrimonio",
      "titulo": "Como abro e fecho as seções dos itens do checklist?",
      "tags": [
        "checklist",
        "itens do checklist",
        "seção",
        "motor",
        "transmissão",
        "abrir",
        "fechar",
        "aporte",
        "desaporte",
        "inspeção"
      ],
      "passos": [
        "Abra **Cadastros** › **Itens do checklist**.",
        "As seções (Motores, Transmissões, Comandos finais...) começam fechadas, com a quantidade de itens ao lado.",
        "Clique no nome da seção para abrir e ver os itens. Clique de novo para fechar.",
        "💡 Use **Abrir todas** ou **Fechar todas**, acima das seções, para fazer isso de uma vez."
      ]
    },
    {
      "id": "fiscal-painel-clientes",
      "categoria": "nfe",
      "titulo": "Como ver o Simples de todos os meus clientes numa tela só?",
      "tags": [
        "painel dos clientes",
        "contador",
        "escritório contábil",
        "clientes",
        "DAS de todos",
        "fechamento do mês",
        "alertas",
        "fator r",
        "sublimite",
        "faixa"
      ],
      "passos": [
        "Acesse o menu **Fiscal › Painel dos clientes**.",
        "Primeiro, cadastre a empresa de cada cliente em **Escritório › Clientes › Novo cliente**. Se o cliente já usa o KomTec Pro, clique em **Cliente que já usa o sistema**: o administrador dele aprova pelo e-mail.",
        "Abra **Fiscal › Painel dos clientes** e escolha o **Mês** que você quer fechar.",
        "A tabela mostra, para cada empresa, a **Receita do mês**, o **RBT12**, a **Faixa**, o **DAS estimado** e o **Vencimento**.",
        "⚠️ A coluna **Alertas** avisa quando o fator r está abaixo de 28%, quando a empresa está perto da próxima faixa ou do sublimite de R$ 3,6 milhões e quando o DAS está vencendo.",
        "💡 Use **Pesquisar por nome ou CNPJ** para achar um cliente, ou marque **Só empresas com alerta** para ver só quem precisa de atenção.",
        "✅ Clique na linha de uma empresa para abrir a **Apuração do Simples** dela, já dentro da empresa certa (a faixa azul no topo mostra qual é)."
      ]
    },
    {
      "id": "configuracoes-menu-topo-onde-fica",
      "categoria": "configuracoes",
      "titulo": "Onde ficou o Estoque, o Almoxarifado e o Patrimônio no menu?",
      "tags": [
        "menu",
        "menu do topo",
        "estoque",
        "almoxarifado",
        "patrimônio",
        "patrimonio",
        "sumiu",
        "não acho",
        "onde fica",
        "abas",
        "menu lateral"
      ],
      "passos": [
        "Olhe o **menu do topo** da tela, onde ficam os módulos.",
        "No menu do topo, alguns módulos ficam juntos para tudo caber numa linha só.",
        "**Estoque** fica dentro de **Compras**: passe o mouse sobre **Compras** (ou clique na setinha) e escolha **Estoque**.",
        "**Almoxarifado** e **Patrimônio** ficam dentro de **Equipamentos**, do mesmo jeito.",
        "💡 O módulo onde você está aparece com um traço embaixo na cor dele. Quando você escolhe uma tela, a lista fecha sozinha.",
        "💡 Prefere o menu do lado esquerdo, com todos os módulos separados? Clique no seu nome, no canto de cima, e escolha **Usar o menu lateral**."
      ]
    },
    {
      "id": "config-menu-numeros-busca",
      "categoria": "configuracoes",
      "titulo": "O que são os números nos botões do menu e como acho uma tela rápido?",
      "tags": [
        "números no menu",
        "alerta",
        "pendência",
        "busca rápida",
        "ctrl k",
        "procurar tela",
        "achar tela",
        "atalho"
      ],
      "passos": [
        "Olhe o **menu do topo** da tela, onde ficam os módulos.",
        "O número branco num botão de módulo mostra o que pede atenção, por exemplo títulos vencidos no **Financeiro** ou notas recusadas no **Fiscal**. Passe o mouse para ler o resumo. Quando não é uma quantidade, aparece **!**.",
        "💡 Os números são atualizados a cada 5 minutos, quando você muda de tela. Não ficam recarregando sozinhos.",
        "Para achar uma tela, clique em **Buscar tela**, no topo, ou aperte **Ctrl + K**.",
        "Digite parte do nome (ex.: boleto, férias, MDF-e), use as setas para escolher e aperte **Enter**.",
        "✅ A busca só mostra as telas que você pode abrir."
      ]
    },
    {
      "id": "config-suporte-komtec",
      "categoria": "configuracoes",
      "titulo": "Como peço ajuda da equipe KomTec dentro do sistema?",
      "tags": [
        "suporte",
        "suporte komtec",
        "ajuda",
        "atendimento",
        "acesso remoto",
        "pedir ajuda",
        "sessão de suporte",
        "encerrar suporte",
        "cancelar suporte",
        "chamado"
      ],
      "passos": [
        "Acesse o menu **Suporte KomTec**. Essa opção aparece para o administrador da empresa.",
        "Clique em **Solicitar suporte**.",
        "No campo de descrição, conte o que precisa (opcional), por exemplo: configurar a emissão de NF-e.",
        "Clique em **Enviar solicitação**. A situação fica **Aguardando atendimento** até a equipe começar, e muda para **Em andamento** durante o acesso.",
        "⚠️ Ao solicitar, você autoriza a equipe KomTec a acessar a sua conta por um tempo, só para ajudar. Todo acesso fica registrado.",
        "✅ O acesso termina sozinho 4 horas depois de começar. A tela mostra o horário de término.",
        "💡 Quer encerrar antes? Clique em **Encerrar sessão agora**. Se mudou de ideia antes do atendimento começar, clique em **Cancelar pedido**.",
        "✅ No fim, você recebe um e-mail com a data, a hora e a duração do acesso, o nome do técnico e um resumo do que foi feito.",
        "💡 As solicitações antigas ficam na aba de histórico da mesma tela."
      ]
    },
    {
      "id": "inicio-cartoes-usuarios",
      "categoria": "configuracoes",
      "titulo": "O que cada usuário vê ao entrar no sistema?",
      "tags": [
        "início",
        "inicio",
        "tela inicial",
        "dashboard",
        "painel",
        "cartões",
        "cartoes",
        "usuário",
        "perfil",
        "gerente",
        "vendedor",
        "financeiro",
        "fiscal",
        "contador",
        "comprador"
      ],
      "passos": [
        "Acesse o menu **Configurações › Painel inicial**.",
        "O **administrador** abre o painel completo, com gráficos e números da empresa (personalizável em **Personalizar painel**).",
        "Os demais usuários (gerente, financeiro, fiscal, contador, comprador e vendedor) abrem uma tela com **um cartão para cada módulo** que o perfil deles usa.",
        "💡 Cada cartão mostra o que pede atenção agora: contas vencidas no Financeiro, notas não autorizadas em Vendas, DAS do mês no Fiscal, pedidos para separar no Estoque.",
        "O **vendedor** vê os cartões no topo e, logo abaixo, os números e as listas dele (vendas do mês, clientes para ligar).",
        "O **técnico** continua abrindo direto nas **Ordens de serviço**.",
        "💡 Os cartões seguem as mesmas permissões do menu: quem não pode ver um módulo não vê o cartão dele."
      ]
    },
    {
      "id": "usuario-permissoes-painel",
      "categoria": "configuracoes",
      "titulo": "Como escolho o que cada usuário pode ver e o que aparece no Início dele?",
      "tags": [
        "permissão",
        "permissões",
        "acesso",
        "perfil",
        "o que pode ver",
        "painel",
        "início",
        "dashboard",
        "blocos",
        "usuário",
        "gerente",
        "vendedor",
        "RH"
      ],
      "passos": [
        "Abra **Configurações › Usuários** e clique no usuário. Ao criar um usuário novo, o sistema já abre estas abas depois de salvar.",
        "Na aba **O que pode ver**, clique em **Editar** e marque o que o perfil pode **Ver**, **Criar**, **Editar** e **Excluir** em cada tela. Clique em **Salvar**.",
        "⚠️ As permissões são do **perfil** (Gerente, Vendedor, RH...) e valem para todos os usuários com esse perfil. Para uma pessoa ver outras telas, troque o perfil dela na aba **Dados**.",
        "Na aba **Painel (Início)**, escolha os blocos que essa pessoa vê ao abrir o sistema e clique em **Salvar**. O painel é de cada pessoa.",
        "💡 Administrador tem acesso total: não há o que limitar.",
        "💡 Com o RH ligado, há sete blocos de RH: **Equipe**, **Precisa de atenção** (experiência vencendo, exames e documentos), **Movimento do mês**, **O mês em números**, **Prazos do DP**, **Férias** e **Aniversariantes do mês**. O perfil RH já abre só com eles.",
        "💡 Vendedor e Técnico abrem numa tela própria (as vendas dele / as OS dele), sem painel para configurar."
      ]
    },
    {
      "id": "rascunho-cadastro-sair-sem-salvar",
      "categoria": "configuracoes",
      "titulo": "Saí de um cadastro sem salvar. Perdi o que digitei?",
      "tags": [
        "rascunho",
        "não salvou",
        "perdi",
        "sair sem salvar",
        "recuperar",
        "voltar",
        "fechei a aba",
        "descartar",
        "cadastro"
      ],
      "passos": [
        "Acesse o cadastro pelo menu, por exemplo **Cadastros › Clientes › Novo Cliente**.",
        "Não. Se você sair de um cadastro sem clicar em **Salvar** nem em **Cancelar** (clicando no menu, em outra tela ou fechando a aba), o sistema guarda um rascunho do que foi digitado.",
        "Quando voltar ao mesmo cadastro, aparece uma faixa amarela no topo: **Recuperar rascunho** ou **Descartar**.",
        "Clique em **Recuperar rascunho** para os campos voltarem preenchidos e continue de onde parou. Depois, clique em **Salvar** normalmente.",
        "⚠️ Se você clicar em **Cancelar**, **Voltar** ou no **X** do próprio cadastro, o rascunho é apagado, porque você escolheu desistir.",
        "💡 O rascunho fica guardado neste computador e neste navegador por até 30 dias. Em outro computador ele não aparece.",
        "💡 Por segurança, senhas, certificados e chaves nunca vão para o rascunho. Fotos também não entram."
      ]
    },
    {
      "id": "atalho-telas-mais-acessadas",
      "categoria": "configuracoes",
      "titulo": "Como chego mais rápido nas telas que mais uso?",
      "tags": [
        "atalho",
        "atalhos",
        "mais usadas",
        "mais acessadas",
        "favoritos",
        "raio",
        "acesso rápido",
        "telas frequentes"
      ],
      "passos": [
        "Olhe o **topo da tela**, ao lado do seu nome.",
        "No topo da tela, ao lado do seu nome, fica o ícone de **raio**.",
        "Passe o mouse por cima dele (no celular, toque) para ver as **3 telas que você mais acessa**.",
        "Clique em uma delas para ir direto.",
        "💡 A lista se monta sozinha conforme você usa o sistema e acompanha você em qualquer computador ou celular.",
        "💡 Cada empresa tem a sua lista: se você troca de empresa, os atalhos mudam junto.",
        "⚠️ O Início e as telas de um registro específico (por exemplo, uma venda aberta) não entram na lista."
      ]
    },
    {
      "id": "configuracoes-manual-usuario-pdf",
      "categoria": "configuracoes",
      "titulo": "Como baixar o manual completo do sistema em PDF?",
      "tags": [
        "manual",
        "manual do usuário",
        "pdf",
        "baixar manual",
        "treinamento",
        "imprimir",
        "capacitação"
      ],
      "passos": [
        "Clique no ícone de **interrogação (?)** para abrir a **Central de Ajuda**.",
        "Abra a Central de Ajuda (ícone de interrogação) e clique em **Baixar meu Manual do Usuário (PDF)**, no rodapé da lista de artigos.",
        "O PDF já vem filtrado sozinho: só entram os módulos que o **seu perfil de acesso** realmente usa. Um Vendedor recebe Orçamentos e Vendas, um Técnico recebe Ordens de Serviço, o RH recebe RH e eSocial, e assim por diante.",
        "O manual começa pelo capítulo **Primeiros passos** (entrar, menu do topo, cartões do Início, rascunho e onde pedir ajuda). O **sumário** mostra a página de cada capítulo.",
        "💡 Administrador da Empresa e Administrador do Sistema podem baixar o manual de qualquer perfil, não só o próprio. É útil para imprimir ou enviar para treinar um novo funcionário antes mesmo de criar o usuário dele."
      ]
    },
    {
      "id": "configuracoes-painel-inicial-usuarios",
      "categoria": "configuracoes",
      "titulo": "Como escolho o que cada funcionário vê na tela inicial?",
      "tags": [
        "painel inicial",
        "dashboard",
        "início",
        "personalizar painel",
        "esconder faturamento",
        "esconder financeiro",
        "tela inicial do funcionário"
      ],
      "passos": [
        "Abra **Configurações › Painel inicial** (ou clique em **Personalizar painel**, no alto do Início). Só o administrador vê essa opção.",
        "Clique no nome do funcionário na lista da esquerda.",
        "Desmarque o que ele não deve ver, por exemplo **Faturamento** ou **Fluxo de caixa**, e clique em **Salvar**.",
        "💡 Só aparecem as partes que fazem sentido para o ramo da sua empresa e para o perfil daquela pessoa.",
        "✅ Quem você não configurar continua vendo o Início completo do perfil. O botão **Voltar ao padrão do perfil** desfaz a escolha.",
        "⚠️ Vendedor e técnico já abrem numa tela própria (as vendas dele / as OS dele), por isso não aparecem com opções."
      ]
    },
    {
      "id": "configuracoes-escritorio-painel-inicial",
      "categoria": "configuracoes",
      "titulo": "Sou escritório de contabilidade: o que aparece no meu Início e como escolho o que cada pessoa vê?",
      "tags": [
        "contador",
        "escritório contábil",
        "painel inicial",
        "dashboard",
        "início",
        "meus clientes",
        "personalizar painel",
        "entrar na empresa do cliente"
      ],
      "passos": [
        "Acesse o menu **Configurações › Painel inicial**.",
        "Com o módulo **Escritório Contábil** liberado, o **Início** mostra os seus clientes em vez de vendas e estoque.",
        "A faixa **Temporada** mostra a obrigação grande que está chegando (13º, DEFIS, IR Pessoa Física, ECD, ECF…) e quantos dias faltam.",
        "A **Agenda** lista os prazos dos próximos 30 dias (DAS, eSocial, FGTS Digital, EFD-Reinf, PIS/COFINS…) e para quem vale cada um. Prazo que cai em feriado ou fim de semana já aparece no dia certo.",
        "💡 Prazo marcado como **previsto** ainda não tem data oficial (o IR Pessoa Física, por exemplo, sai em fevereiro ou março).",
        "O bloco **DAS do mês** soma o DAS estimado de todos os clientes no mês passado e mostra quantos tiveram movimento. Clique nele para ver cliente por cliente.",
        "No alto ficam os números do escritório: **Clientes ativos**, **Em teste grátis** (com os que vencem em até 3 dias), **Aviso não enviado** e **Contestações**.",
        "Na lista **Meus clientes**, clique em **Entrar** para abrir a empresa do cliente. Para voltar ao escritório, use o seletor de empresas do topo.",
        "Para escolher o que cada pessoa do escritório vê, o administrador abre **Configurações › Painel inicial**, clica no usuário, marca ou desmarca os blocos e muda a ordem com as setas.",
        "💡 Quem você não configurar vê o modelo padrão do perfil dele. O botão **Voltar ao padrão do perfil** desfaz a personalização.",
        "⚠️ Os números do escritório e o botão de cadastrar cliente aparecem só para o administrador."
      ]
    },
    {
      "id": "configuracoes-contador-cadastrar-empresa-cliente",
      "categoria": "configuracoes",
      "titulo": "Sou contador: como cadastro a empresa do meu cliente?",
      "tags": [
        "contador",
        "escritório contábil",
        "cadastrar cliente",
        "empresa do cliente",
        "cadastrar empresa",
        "teste grátis",
        "autorização do cliente",
        "avisar cliente",
        "e-mail do cliente",
        "CNPJ"
      ],
      "passos": [
        "No menu, abra **Escritório › Clientes** e clique em **Novo cliente**. (Disponível para escritórios com o módulo Escritório Contábil.)",
        "Escolha a situação: **Meu cliente já autorizou, eu cuido de tudo** (o cliente não precisa fazer nada) ou **Quero oferecer um teste grátis a este cliente** (7 dias para ele conhecer).",
        "Digite o **CNPJ** e clique em **Pesquisar**: a razão social, o endereço e a inscrição estadual são preenchidos sozinhos. Informe o **Nome do responsável**.",
        "💡 O **E-mail do responsável** é obrigatório: é por ele que o cliente recebe o aviso do cadastro e, se quiser, cria a senha dele.",
        "Quando o cliente já autorizou, escolha **Quem paga o plano** (a empresa do cliente ou o escritório) e marque a **declaração** de que o cliente autorizou o cadastro.",
        "✅ Clique em **Cadastrar empresa**. A empresa já aparece no seletor de empresas do topo para você configurar o certificado, as notas e a apuração. Nenhum e-mail é enviado nesse momento.",
        "💡 A empresa fica liberada para **toda a equipe do escritório**: quem tem login no escritório já vê o cliente no seletor, sem precisar cadastrar de novo. Se o cliente cancelar o acesso, ele sai para todos.",
        "Quando quiser avisar o cliente, clique em **Avisar por e-mail**. O e-mail traz o link para o cliente criar a senha dele, se ele quiser acompanhar. A senha é só dele: você continua entrando com o seu próprio login.",
        "💡 O cliente topou depois do teste grátis? Clique em **Cliente autorizou**, marque a declaração e pronto: a empresa deixa de ser teste, sem cadastrar de novo.",
        "⚠️ Se o cliente clicar em **Não reconheço este cadastro** no link do aviso, o seu acesso à empresa dele é suspenso na hora e a equipe KomTec é avisada."
      ]
    },
    {
      "id": "config-menu-topo",
      "categoria": "configuracoes",
      "titulo": "Como uso o menu de módulos no topo, ou volto para o menu lateral?",
      "tags": [
        "menu",
        "menu no topo",
        "menu lateral",
        "módulos",
        "barra de módulos",
        "onde fica",
        "voltar menu antigo",
        "navegação"
      ],
      "passos": [
        "Olhe o **menu do topo** da tela, onde ficam os módulos.",
        "Os módulos ficam numa faixa escura no topo, cada um com a cor do seu cartão. Clique num módulo para abrir os cartões dele.",
        "O módulo aberto fica com contorno branco e uma linha na cor dele embaixo da faixa.",
        "Módulos com seta, como **Configurações**, abrem uma lista. Escolha a tela, ou feche a lista clicando fora ou apertando **Esc**.",
        "💡 Prefere o menu antigo, na lateral? Clique na sua foto, no canto superior direito, e escolha **Usar o menu lateral**. Para voltar, escolha **Usar o menu no topo**.",
        "✅ A escolha vale só para você e fica guardada neste navegador.",
        "💡 No celular, o menu continua no botão de três linhas, no canto superior esquerdo."
      ]
    },
    {
      "id": "config-certificado-renovar",
      "categoria": "configuracoes",
      "titulo": "Meu certificado venceu ou vai vencer. Como troco pelo novo?",
      "tags": [
        "certificado vencido",
        "renovar certificado",
        "trocar certificado",
        "certificado novo",
        "validade do certificado",
        "vence em",
        "nota não sai",
        "certificado expirado"
      ],
      "passos": [
        "Acesse o menu **Configurações › Minha Empresa** e veja o quadro **Certificado Digital A1**.",
        "Quando faltam 30 dias ou menos, o quadro **Certificado Digital A1** em **Configurações** › **Minha Empresa** mostra **Vence em X dias** em amarelo. Depois de vencido, mostra **Vencido** em vermelho.",
        "⚠️ Com o certificado vencido, nenhuma nota é emitida (NF-e, NFS-e, CT-e e MDF-e). Renove antes do vencimento.",
        "Com o arquivo do certificado novo em mãos, clique em **Renovar** no quadro do certificado.",
        "Escolha o arquivo novo (**.pfx** ou **.p12**), digite a **Senha do certificado** e clique em **Instalar certificado**.",
        "✅ O certificado novo passa a valer na hora e o antigo é desligado sozinho. Não precisa remover o antigo antes.",
        "💡 Notas que já foram autorizadas continuam valendo. O certificado só é usado no momento de assinar uma nota nova.",
        "⚠️ Se você **excluir** o certificado sem instalar outro, o sistema para de assinar: nenhuma nota nova é emitida até instalar o certificado novo."
      ]
    },
    {
      "id": "config-certificado-erros",
      "categoria": "configuracoes",
      "titulo": "O certificado não instala ou dá erro. O que fazer?",
      "tags": [
        "senha incorreta",
        "certificado inválido",
        "erro certificado",
        "não contém chave privada",
        "arquivo pfx inválido",
        "certificado não instala",
        "a3",
        "token",
        "cartão"
      ],
      "passos": [
        "Acesse o menu **Configurações › Minha Empresa** e veja o quadro **Certificado Digital A1**.",
        "**Certificado inválido ou senha incorreta**: confira a senha, respeitando maiúsculas e minúsculas. Se não lembrar, só a certificadora ou quem exportou o arquivo pode ajudar. O sistema não tem como recuperar a senha.",
        "**Certificado não contém chave privada**: o arquivo foi exportado sem a chave. Exporte de novo pelo computador onde o certificado está instalado, marcando a opção **Sim, exportar a chave privada**, e salve como **.pfx**.",
        "**Arquivo PFX inválido**: o arquivo escolhido não é um certificado (por exemplo .cer, .crt ou .zip). Use o arquivo **.pfx** ou **.p12**.",
        "⚠️ Certificado **A3** (cartão ou token USB) não gera arquivo .pfx, por isso não funciona no sistema. É preciso um certificado **A1**.",
        "**Este certificado venceu**: o arquivo escolhido é o antigo. Use o certificado renovado, com a nova validade.",
        "**Este certificado é de outro CNPJ**: o arquivo é de outra empresa (por exemplo, de um cliente ou do contador). Use o certificado A1 da própria empresa. O certificado de uma filial da mesma empresa é aceito."
      ]
    },
    {
      "id": "nfe-configurar-ibs-cbs-reforma-tributaria",
      "categoria": "nfe",
      "titulo": "Como configurar o IBS e a CBS (fase de teste 2026)?",
      "tags": [
        "como configurar ibs e cbs",
        "como configurar cbs",
        "como configurar ibs",
        "parametrizar ibs cbs",
        "preencher ibs cbs",
        "ibs",
        "cbs",
        "iva",
        "iva dual",
        "reforma tributária",
        "reforma tributaria",
        "fase de teste",
        "2026",
        "2027",
        "configurar",
        "configuração",
        "imposto novo",
        "imposto seletivo",
        "cst",
        "classificação tributária",
        "cClassTrib",
        "nota fiscal",
        "nf-e",
        "nfs-e",
        "danfe",
        "simples nacional",
        "lucro presumido",
        "lucro real"
      ],
      "passos": [
        "Acesse **Configurações › Minha Empresa** (ou clique na sua foto, no canto superior direito, e em **Minha Empresa**) e clique em **Editar Dados**.",
        "Desça até a seção **Configuração de NF-e e Preços** e confira o **Regime Tributário** da empresa. É ele que define quando o IBS e a CBS entram na nota: **Lucro Presumido** e **Lucro Real** desde **03/08/2026**; **Simples Nacional** e **MEI** a partir de **04/01/2027**.",
        "Na **nota fiscal de produto (NF-e)** não é preciso configurar nada por produto: com o regime certo, o sistema calcula e informa o IBS e a CBS sozinho em cada item.",
        "Na fase de teste de 2026, a nota leva **CBS de 0,9%** e **IBS de 0,1%** (metade estadual, metade municipal), calculados sobre o valor dos produtos, com a classificação de tributação integral (CST 000), que é o caso comum.",
        "⚠️ A data do Simples Nacional e do MEI ainda pode mudar: o governo já adiou o prazo mais de uma vez. Quando mudar, o sistema é ajustado e você não precisa fazer nada.",
        "Para a **nota de serviço (NFS-e)**, na mesma seção, escolha em **Preencher IBS/CBS na NFS-e?** e, com **Sim**, informe os códigos padrão: **Cód. Indicador Operação IBS/CBS**, **CST IBS/CBS** (000 = tributação integral) e **Cód. Classificação Tributária IBS/CBS** (000001 = sem redução).",
        "Clique em **Salvar**. Toda nota nova já sai com essa configuração.",
        "💡 Nas **compras**, não há o que configurar: ao importar o XML de um fornecedor que já emite com IBS/CBS, os valores entram sozinhos na compra e nos itens.",
        "💡 Se a sua operação tem redução, isenção ou outra situação especial do IBS/CBS, confirme os códigos com o seu contador antes de emitir.",
        "✅ No PDF da nota (DANFE), cada item mostra o ICMS, o IBS/CBS, o Imposto Seletivo e o IPI, e o rodapé traz o quadro com o total do IBS/CBS."
      ]
    },
    {
      "id": "configuracoes-nomes-documentos",
      "categoria": "configuracoes",
      "titulo": "Como colocar o código e o nome da minha empresa nos documentos impressos?",
      "tags": [
        "código do documento",
        "nome do documento",
        "título",
        "formulário",
        "cabeçalho",
        "PDF",
        "inspeção",
        "movimentação de patrimônio"
      ],
      "passos": [
        "Acesse **Configurações → Nomes dos Documentos**.",
        "Em cada documento, preencha o **Código** (ex: F.01) e, se quiser, um **Título** diferente do padrão.",
        "Embaixo de cada um aparece como ele vai sair no topo do documento.",
        "Clique em **Salvar**.",
        "💡 Deixando o código em branco, o documento sai só com o título. Deixando o título em branco, ele usa o nome padrão do sistema."
      ]
    },
    {
      "id": "config-campos-por-ramo",
      "categoria": "configuracoes",
      "titulo": "Como esconder campos que minha empresa não usa?",
      "tags": [
        "esconder campo",
        "ocultar campo",
        "campos da tela",
        "ramo",
        "modelo do equipamento",
        "sinal",
        "prazo de entrega",
        "orçamento",
        "personalizar"
      ],
      "passos": [
        "Acesse **Configurações › Minha Empresa** e procure a seção **Campos que a empresa usa**.",
        "Desligue a chave do campo que não faz parte do seu ramo, por exemplo **Modelo do equipamento no orçamento** ou **Sinal % e prazo de entrega no orçamento**.",
        "✅ O campo some das telas na hora, para todos os usuários da empresa. Para voltar, é só ligar a chave de novo.",
        "💡 Somente o administrador da empresa pode mudar essa configuração."
      ]
    },
    {
      "id": "vendedor-acessos-extras",
      "categoria": "configuracoes",
      "titulo": "O que o vendedor pode acessar no menu?",
      "tags": [
        "vendedor",
        "menu",
        "acesso",
        "permissão",
        "serviços",
        "licitações",
        "contratos",
        "acessos extras"
      ],
      "passos": [
        "Acesse o menu **Configurações › Usuários** e abra o vendedor.",
        "O vendedor vê só o que é de venda: **Orçamentos / Vendas**, **Clientes**, **Produtos** (só consulta, sem custo) e **Importar Lista**.",
        "Financeiro, estoque, compras, regras fiscais, almoxarifado, patrimônio e frente de caixa não aparecem para ele.",
        "Para liberar mais, acesse **Configurações → Usuários**, abra o vendedor e marque em **Acessos extras**: **Vende serviços**, **Licitações** ou **Contratos com clientes**.",
        "✅ A liberação vale a partir do próximo login do vendedor.",
        "💡 Na lista de orçamentos e vendas, o vendedor escolhe entre ver só os **Meus** ou os de **Toda a equipe**."
      ]
    },
    {
      "id": "rh-esocial-retificar-folha",
      "categoria": "rh",
      "titulo": "Como retificar a folha de pagamento enviada ao eSocial?",
      "tags": [
        "retificar",
        "retificação",
        "retificacao",
        "corrigir",
        "folha de pagamento",
        "folha",
        "eSocial",
        "esocial",
        "S-1200",
        "S-1210",
        "S-1298",
        "S-1299",
        "reabrir",
        "reabertura",
        "fechamento",
        "enviada",
        "erro na folha",
        "pagamento",
        "holerite",
        "competência",
        "indRetif"
      ],
      "passos": [
        "Acesse o menu **RH › eSocial** e clique no cartão **Folha do mês**.",
        "Se o mês já foi fechado, no cartão **Fechamento do mês**, depois em **Reabrir** o mês e confirme em **Sim, gerar o S-1298**.",
        "⚠️ Se a folha que você vai corrigir já foi informada como paga, o eSocial não deixa retificar direto. Primeiro, no cartão **Pagamentos**, desmarque o pagamento dessa folha e clique em **Corrigir S-1210**. O sistema avisa quando isso é necessário.",
        "Corrija no RH o que estava errado (salário, faltas, horas extras, benefícios) em **RH › Movimento do mês** ou na ficha do funcionário.",
        "No cartão **Folha do mês**, depois em **Ver e corrigir** no funcionário, confira os valores e clique em **Corrigir S-1200**. O sistema envia a retificação ligada ao recibo do envio original.",
        "Volte em **Pagamentos (S-1210)**, marque de novo o pagamento e clique em **Corrigir S-1210**.",
        "Em **Fechamento do mês (S-1299)**, feche o mês de novo.",
        "💡 Para o 13º salário, o caminho é o mesmo, pelo cartão **13º salário** e **Corrigir S-1200 do 13º**.",
        "✅ Cada envio mostra a situação e o recibo. Quando o eSocial aceita, a folha fica corrigida e o mês pode ser fechado."
      ]
    },
    {
      "id": "financeiro-subcategorias",
      "categoria": "financeiro",
      "titulo": "Como separar uma categoria em partes (ex.: combustível de cada veículo)?",
      "tags": [
        "subcategoria",
        "detalhar",
        "separar",
        "veículo",
        "imóvel",
        "projeto",
        "categoria própria",
        "plano de contas"
      ],
      "passos": [
        "Ao lançar uma conta, depois de escolher a **Categoria**, use o campo **Subcategoria (opcional)**.",
        "Para criar uma nova, escolha **+ Nova subcategoria**, digite o nome (ex.: Caminhão ABC-1234) e clique em **Criar**.",
        "✅ No Resultado (DRE), a categoria mostra embaixo o valor de cada subcategoria e o que ficou **Sem subcategoria**.",
        "💡 Em **Financeiro › Subcategorias** você vê todas, renomeia e desativa as que não usa mais.",
        "⚠️ A subcategoria pertence a uma categoria. Se trocar a categoria da conta, escolha a subcategoria de novo."
      ]
    },
    {
      "id": "financeiro-centro-custo-lancamento",
      "categoria": "financeiro",
      "titulo": "Como ligar uma despesa a um centro de custo?",
      "tags": [
        "centro de custo",
        "setor",
        "filial",
        "departamento",
        "obra",
        "rateio",
        "separar despesas"
      ],
      "passos": [
        "Cadastre os centros de custo em **Cadastros › Centros de custo** (se ainda não tiver).",
        "Ao lançar a conta (ou em **Despesas por mês**), escolha o **Centro de custo**.",
        "💡 Também dá para mudar depois, pelo Resultado (DRE): clique num valor e troque o centro de custo da conta.",
        "✅ No **Resultado (DRE)**, escolha o centro de custo no topo para ver só as vendas dos produtos desse centro e as contas lançadas nele."
      ]
    },
    {
      "id": "relatorios-dre-competencia-caixa",
      "categoria": "relatorios",
      "titulo": "Qual a diferença entre ver o DRE por competência e por caixa?",
      "tags": [
        "competência",
        "caixa",
        "regime",
        "data do pagamento",
        "data de emissão",
        "dre",
        "entrou e saiu"
      ],
      "passos": [
        "No **Resultado (DRE)**, use a chave **Competência | Caixa** no topo.",
        "**Competência**: cada conta entra no mês a que ela se refere (data de emissão). As vendas entram no mês da venda e o custo do que foi vendido entra junto. Mostra se a empresa deu lucro no mês.",
        "**Caixa**: cada conta entra no mês em que foi paga ou recebida. Vendas entram quando o cliente paga e compras quando você paga o fornecedor. Mostra o que realmente entrou e saiu.",
        "💡 Use competência para saber se o negócio dá lucro e caixa para entender o dinheiro na conta.",
        "⚠️ No caixa não há estimativas (DAS, folha, taxas) nem custo médio: só o que foi pago e recebido de fato."
      ]
    },
    {
      "id": "relatorios-dre-excel",
      "categoria": "relatorios",
      "titulo": "Como mandar o DRE para o contador em planilha?",
      "tags": [
        "excel",
        "planilha",
        "exportar",
        "baixar",
        "xlsx",
        "contador",
        "dre"
      ],
      "passos": [
        "No **Resultado (DRE)**, escolha o período e o regime (competência ou caixa).",
        "Clique em **Excel**.",
        "✅ Baixa uma planilha com todas as linhas (grupos, categorias e subcategorias), um mês por coluna, o total e o % da receita.",
        "💡 O botão **PDF** gera o mesmo relatório para imprimir."
      ]
    },
    {
      "id": "financeiro-taxas-recebimento",
      "categoria": "financeiro",
      "titulo": "Como informar as taxas da maquininha, do Pix e do boleto?",
      "tags": [
        "taxa",
        "maquininha",
        "cartão",
        "crédito",
        "débito",
        "pix",
        "boleto",
        "tarifa",
        "operadora",
        "desconto do cartão",
        "dre"
      ],
      "passos": [
        "Acesse **Financeiro › Taxas de recebimento**.",
        "Em cada linha (**Cartão de crédito**, **Cartão de débito**, **Pix**, **Boleto**), informe o **Percentual** e/ou o **Valor fixo por recebimento**. Deixe em branco o que não cobra.",
        "Clique em **Salvar**.",
        "✅ O Resultado (DRE) passa a estimar as taxas de cada mês: valor recebido com aquela forma de pagamento × taxa.",
        "💡 Se você lançar as taxas reais (categoria **Taxas de cartão e maquininha** ou **Tarifas de boleto e Pix**), a estimativa do mês diminui ou some.",
        "⚠️ A forma de pagamento usada é a informada na baixa da conta a receber. Baixa sem forma de pagamento não gera taxa."
      ]
    },
    {
      "id": "relatorios-dre-estimativas",
      "categoria": "relatorios",
      "titulo": "O que são os valores estimados no DRE?",
      "tags": [
        "estimado",
        "estimativa",
        "das estimado",
        "folha estimada",
        "taxas estimadas",
        "não lançado",
        "dre"
      ],
      "passos": [
        "Quando uma despesa certa ainda não foi lançada no mês, o DRE coloca uma estimativa para o resultado não ficar maior do que é.",
        "**DAS estimado**: calculado pela apuração do Simples, nos meses sem guia de DAS lançada.",
        "**Folha estimada pelo RH**: salários e pró-labore do cadastro de funcionários + 8% de FGTS, menos o que já foi lançado em Salários, Pró-labore, INSS e FGTS.",
        "**Taxas estimadas**: recebimentos em cartão, Pix e boleto × as taxas de **Financeiro › Taxas de recebimento**.",
        "💡 Clique na linha para ver como cada estimativa foi calculada.",
        "✅ Lance a conta real em **Financeiro › Despesas por mês** e a estimativa daquele mês some sozinha.",
        "⚠️ Estimativa não é conta a pagar: ela não aparece no Financeiro nem no fluxo de caixa."
      ]
    },
    {
      "id": "relatorios-dre-destino-compra",
      "categoria": "relatorios",
      "titulo": "Comprei algo para usar na empresa (não para revender). Como aparece no DRE?",
      "tags": [
        "compra",
        "uso e consumo",
        "investimento",
        "imobilizado",
        "máquina",
        "equipamento",
        "material de consumo",
        "destino da compra",
        "estoque",
        "dre"
      ],
      "passos": [
        "Toda nota de compra vai, de início, para o **estoque**: ela só vira custo no DRE quando o produto é vendido.",
        "Se a compra foi para uso da empresa (material de limpeza, ferramentas pequenas, peças para a própria máquina) ou é um bem (máquina, computador, veículo), marque o destino.",
        "No **Resultado (DRE)**, no aviso das notas de compra, clique em **Marcar destino**.",
        "Em cada nota, escolha **Estoque**, **Uso e consumo** ou **Investimento**.",
        "✅ **Uso e consumo** entra como despesa no mês da nota. **Investimento** aparece abaixo do lucro, em Investimentos.",
        "💡 Também dá para mudar depois: clique na linha **Compras para uso e consumo** ou **Compras de bens para a empresa** e troque o destino."
      ]
    },
    {
      "id": "financeiro-categorias-despesas",
      "categoria": "financeiro",
      "titulo": "Qual categoria escolher para cada despesa?",
      "tags": [
        "categoria",
        "classificar despesa",
        "plano de contas",
        "tipo de despesa",
        "imposto",
        "guia",
        "investimento",
        "retirada",
        "pró-labore",
        "dre"
      ],
      "passos": [
        "Ao lançar uma conta, o campo **Categoria** mostra as opções agrupadas pela linha do resultado (DRE). Embaixo de cada uma há um exemplo do que ela cobre.",
        "**Impostos sobre vendas**: DAS do Simples, ICMS, ISS, PIS e COFINS.",
        "**Pessoal**: salários, pró-labore dos sócios, INSS, FGTS, benefícios (vale-transporte, refeição, plano de saúde) e outras (exames, uniformes, EPI).",
        "**Estrutura**: aluguel, energia, água, internet e telefone, IPTU e taxas da prefeitura.",
        "**Administrativas**: contabilidade, sistemas, material de escritório e limpeza, serviços de terceiros, manutenção, seguros, certificado digital e licenças.",
        "**Vendas e marketing**: propaganda, comissões, frete de entrega e tarifas de marketplace.",
        "**Taxas**: taxas de cartão e maquininha, tarifas de boleto e Pix, tarifas bancárias.",
        "**Veículos**: combustível, manutenção, IPVA e licenciamento, viagens e pedágio.",
        "**Investimentos**: compra de máquinas, veículos, computadores, móveis e reformas. Não entram como despesa do mês: aparecem abaixo do lucro.",
        "**Sócios e empréstimos**: retirada de lucros, dinheiro colocado pelos sócios, empréstimo recebido e parcela de empréstimo paga.",
        "💡 Pró-labore é despesa (Pessoal). Retirada de lucro não é despesa: fica abaixo do lucro.",
        "⚠️ No Simples Nacional, IRPJ e CSLL já estão dentro do DAS. Use **IRPJ e CSLL** só se a empresa for do Lucro Presumido ou Real."
      ]
    },
    {
      "id": "financeiro-lancar-guias-meses",
      "categoria": "financeiro",
      "titulo": "Como lançar as guias de impostos (DAS, INSS, FGTS) de vários meses, inclusive os que já passaram?",
      "tags": [
        "guia",
        "das",
        "inss",
        "fgts",
        "imposto",
        "lançar retroativo",
        "meses passados",
        "despesa fixa",
        "despesa mensal",
        "aluguel",
        "contador",
        "recorrente",
        "lançamento em lote"
      ],
      "passos": [
        "Acesse **Financeiro › Despesas por mês**.",
        "Escolha a **Categoria** (ex.: **DAS do Simples Nacional**) e o **Fornecedor** que recebe (ex.: Receita Federal, Caixa para o FGTS).",
        "💡 Se o órgão não estiver no cadastro, cadastre-o antes como fornecedor.",
        "Escolha o **ano** nas setinhas e digite o **valor** de cada mês. Mês em branco não é lançado.",
        "💡 Use **Repetir valor nos meses vazios** quando o valor é igual todo mês (aluguel, contador).",
        "Para meses já pagos, marque **Já pago?** e confira a data em **Pago em**. O botão **Marcar vencidos como pagos** marca de uma vez todos os meses vencidos.",
        "Se pagou com atraso, informe **Juros e multa**. Eles entram no DRE em Juros, separados do imposto.",
        "Clique em **Lançar**. Cada mês vira uma conta a pagar com o mês de referência, que é o mês em que ela aparece no DRE.",
        "✅ Se você repetir o lançamento, os meses que já existem para a mesma categoria e o mesmo fornecedor são pulados. Nada fica em dobro.",
        "⚠️ Para os próximos meses, você pode lançar o ano inteiro em aberto e só dar a baixa quando pagar."
      ]
    },
    {
      "id": "nfse-ligar-nota-a-os",
      "categoria": "nfse",
      "titulo": "Emiti a nota avulsa ou fora do sistema, mas ela é de uma OS. Como ligo?",
      "tags": [
        "ligar à os",
        "vincular nota",
        "nota avulsa",
        "nota sem os",
        "conta em dobro",
        "cobrança duplicada",
        "dois títulos",
        "emissor nacional",
        "nota fora do sistema",
        "juntar contas"
      ],
      "passos": [
        "Acesse **Serviços › Notas fiscais de serviço** e abra a nota.",
        "Se a nota está autorizada e sem OS, aparece o aviso com o botão **Ligar à OS**. Clique nele.",
        "Procure a OS pelo número ou pelo nome do cliente e marque-a.",
        "Deixe marcada a opção **Usar a conta a receber da venda da OS**: a conta que a nota criou é cancelada e fica valendo a conta da venda, com as parcelas dela.",
        "Clique em **Ligar à OS**.",
        "✅ A nota passa a aparecer na OS e na venda, a OS fica como faturada e o Financeiro fica com uma conta só.",
        "💡 Se a venda da OS tinha a conta cancelada, a conta da nota passa a ser a da venda.",
        "⚠️ Desmarcando a opção, as duas contas continuam. Aí cancele no **Financeiro** a que não vale, para não cobrar o cliente duas vezes."
      ]
    },
    {
      "id": "vendas-cancelar-venda-conta-receber",
      "categoria": "vendas",
      "titulo": "Como cancelar uma venda?",
      "tags": [
        "cancelar venda",
        "desfazer venda",
        "excluir venda",
        "estornar venda",
        "venda errada",
        "refazer venda",
        "conta a receber",
        "título",
        "os",
        "orçamento"
      ],
      "passos": [
        "Abra a venda. Venda de produto fica em **Vendas**; venda de serviço (gerada na OS) fica em **Serviços › Orçamentos de serviço**.",
        "Clique em **Cancelar Venda**, no rodapé da tela da venda.",
        "Na janela que abre, escolha o que fazer com a **conta a receber** da venda:",
        "**Cancelar a conta junto com a venda**: use quando a venda não vai ser refeita. A cobrança some do Financeiro.",
        "**Manter a conta e passar para a próxima venda**: use quando você vai refazer a venda da mesma OS ou do mesmo orçamento. A cobrança continua no Financeiro e passa sozinha para a nova venda, com o valor e as parcelas novas.",
        "Clique em **Cancelar venda** para confirmar.",
        "✅ Pronto: o estoque volta, e a OS ou o orçamento ficam livres para gerar a venda de novo.",
        "⚠️ Se o cliente já pagou alguma parcela, a conta é sempre mantida. O pagamento passa para a nova venda e nada se perde.",
        "⚠️ Venda com nota fiscal autorizada (NF-e ou NFS-e) não pode ser cancelada. Cancele a nota primeiro.",
        "⚠️ Não cancele só a conta no **Financeiro** achando que cancela a venda. A venda continua valendo e a OS não deixa gerar outra."
      ]
    },
    {
      "id": "os-refazer-venda",
      "categoria": "ordens-servico",
      "titulo": "Gerei a venda da OS com erro. Como refaço?",
      "tags": [
        "refazer venda",
        "venda errada",
        "corrigir venda",
        "valor errado",
        "forma de pagamento errada",
        "cancelar venda da os",
        "gerar venda de novo",
        "os"
      ],
      "passos": [
        "Na OS, clique no botão verde **Ver venda nº** para abrir a venda.",
        "💡 Se o erro for só no valor, no vencimento ou na forma de pagamento, nem precisa cancelar: clique em **Editar** na venda, corrija e salve. A conta a receber acompanha a mudança.",
        "Para refazer do zero, clique em **Cancelar Venda** e escolha **Manter a conta e passar para a próxima venda**.",
        "Volte para a OS e clique de novo em **Gerar Venda**.",
        "✅ A nova venda nasce já com a conta a receber da anterior, atualizada com o valor e as parcelas novas. Nada fica duplicado no Financeiro.",
        "⚠️ Se a venda já tem nota de serviço autorizada, cancele a nota antes de cancelar a venda."
      ]
    },
    {
      "id": "os-ja-tem-venda",
      "categoria": "ordens-servico",
      "titulo": "Aparece \"Esta OS já tem a venda de serviço\". O que faço?",
      "tags": [
        "já existe uma venda",
        "já tem a venda",
        "não deixa gerar venda",
        "gerar venda bloqueado",
        "os presa",
        "erro gerar venda",
        "venda de serviço",
        "ver venda"
      ],
      "passos": [
        "Essa mensagem quer dizer que a OS já foi vendida. Cada OS tem uma única venda de serviço, para o cliente não ser cobrado duas vezes.",
        "Na OS, clique no botão verde **Ver venda nº** para abrir a venda.",
        "Se a venda está certa, use ela mesma: é nela que fica o botão **Emitir NFS-e**.",
        "Se a venda está errada, clique em **Cancelar Venda** nela. Depois volte para a OS e gere a venda de novo.",
        "⚠️ Cancelar só a conta no **Financeiro** não libera a OS. É preciso cancelar a **venda**."
      ]
    },
    {
      "id": "nfse-emitir-da-venda-da-os",
      "categoria": "nfse",
      "titulo": "Gerei a venda da OS. Onde emito a nota de serviço?",
      "tags": [
        "emitir nfs-e",
        "emitir nota de serviço",
        "onde emitir nota",
        "botão emitir nfs-e",
        "nota da venda",
        "nota da os",
        "não acho o botão",
        "faturar os",
        "ver venda"
      ],
      "passos": [
        "A nota de serviço de uma OS é emitida **a partir da venda** dessa OS.",
        "Abra a OS. Depois que a venda é gerada, aparece na OS o botão verde **Ver venda nº** (com o número da venda). Clique nele.",
        "Na tela da venda, clique em **Emitir NFS-e**. O sistema cria a nota já preenchida com o cliente, o valor e a descrição da OS.",
        "Revise, clique em **Assinar DPS** e depois em **Enviar ao SEFIN**.",
        "✅ A nota fica ligada à venda e à OS, e a conta a receber continua uma só.",
        "💡 A venda também aparece em **Serviços › Orçamentos de serviço**.",
        "⚠️ Não use **Nova NFS-e › NFS-e Avulsa** para um serviço que já tem venda. A nota avulsa gera outra conta a receber, e o cliente fica cobrado em dobro no Financeiro.",
        "💡 Se a nota for rejeitada pela prefeitura, abra a nota pela própria venda (botão **Continuar NFS-e**), corrija o campo indicado e envie de novo. Não precisa criar outra nota."
      ]
    },
    {
      "id": "rh-esocial-organizacao",
      "categoria": "rh",
      "titulo": "Onde fica cada coisa na tela do eSocial?",
      "tags": [
        "eSocial",
        "esocial",
        "tela",
        "cartões",
        "onde fica",
        "organização",
        "enviar",
        "consultar",
        "primeiros passos",
        "rejeitado",
        "eventos",
        "envios"
      ],
      "passos": [
        "Acesse o menu **RH › eSocial**. A tela abre em cartões, separados em quatro grupos.",
        "**Cadastro inicial**: **Empresa** (dados do empregador) e **Tabelas e rubricas**. São enviados uma vez e de novo só quando algo da empresa mudar.",
        "**Pessoas**: **Trabalhadores** (admissão, dados pessoais, alteração e desligamento), **Sócios**, **Afastamentos** e **Exames (ASO)**.",
        "**Todo mês**: **Folha do mês**, **Pagamentos**, **Fechamento do mês** e **13º salário**, nessa ordem. Aparecem depois da primeira admissão aceita.",
        "**Acompanhamento**: **Envios e retornos** mostra todos os eventos, o que o eSocial respondeu e os lotes. Use os filtros **Pedem atenção** e **Rejeitados** para achar o que falta.",
        "💡 Embaixo de cada cartão aparece a situação do momento, por exemplo \"2 a enviar\" ou \"1 rejeitado\". Em branco é o que pede atenção.",
        "💡 Enquanto a empresa, as tabelas e as admissões não estão todas aceitas, o topo mostra os **Primeiros passos** na ordem certa. Clique no passo destacado para continuar.",
        "✅ Gerou um evento em qualquer cartão? A barra do topo da mesma tela mostra quantos estão esperando: clique em **Enviar** e, na hora marcada pelo relógio, em **Consultar resultado**. Não precisa voltar ao início."
      ]
    },
    {
      "id": "fiscal-reforma-o-que-muda",
      "categoria": "nfe",
      "titulo": "O que muda nas minhas notas com a Reforma Tributária?",
      "tags": [
        "reforma tributária",
        "IBS",
        "CBS",
        "o que muda",
        "nota fiscal",
        "CST",
        "classificação",
        "Simples Nacional",
        "imposto novo",
        "2027"
      ],
      "passos": [
        "A Reforma troca, aos poucos, PIS, COFINS, ICMS e ISS por dois impostos novos: a **CBS** (federal) e o **IBS** (estados e municípios).",
        "Cada produto da nota passa a levar uma **situação** (CST, ex.: 000 = tributação normal) e uma **classificação** de 6 números (ex.: 000001 = tributado integralmente), além do valor do IBS e da CBS.",
        "O sistema faz a conta sozinho. Você só precisa dizer, uma vez, como cada tipo de produto é tributado: em **Fiscal › Classificação da reforma**.",
        "Depois confira como a nota vai sair em **Fiscal › Conferência da reforma** — dá para simular qualquer nota numa data, sem gravar nada.",
        "✅ Empresa do Simples Nacional: o IBS e a CBS da nota **não são imposto a mais**. São a parte do próprio DAS que vai para esses impostos; a nota só passa a mostrar.",
        "💡 A data em que a sua empresa começa aparece no aviso azul da tela **Classificação da reforma**.",
        "✅ O cálculo usa a calculadora oficial da Receita Federal, instalada junto com o sistema. Se ela estiver fora do ar, o sistema faz a mesma conta e avisa."
      ]
    },
    {
      "id": "fiscal-reforma-perguntas",
      "categoria": "nfe",
      "titulo": "Dúvidas comuns sobre IBS e CBS na nota fiscal",
      "tags": [
        "reforma tributária",
        "IBS",
        "CBS",
        "dúvidas",
        "perguntas",
        "vou pagar mais",
        "devolução",
        "serviço",
        "NFS-e",
        "classificação errada"
      ],
      "passos": [
        "**Vou pagar mais imposto?** No Simples, não: o valor mostrado já está dentro do DAS. No Lucro Presumido e Real, a CBS substitui o PIS e a COFINS — converse com o seu contador sobre o efeito no preço.",
        "**Errei uma classificação. E agora?** Troque em **Fiscal › Classificação da reforma** a qualquer momento. Vale para as próximas notas; as já autorizadas não mudam.",
        "**Um produto é diferente dos outros do mesmo NCM.** No cadastro do produto, em **Dados fiscais**, preencha **Classificação da reforma**. Vale só para ele.",
        "**Produto sem classificação trava a nota?** Não. Sem classificação ele sai como tributação normal (000 / 000001).",
        "**Preciso classificar os serviços?** Não nesta tela. A nota de serviço (NFS-e) tem os campos de IBS e CBS na própria nota.",
        "**E a nota de devolução?** Por enquanto segue o cálculo anterior. A lei pede que a devolução repita a nota original; isso ficará automático numa próxima etapa.",
        "**De onde vem a alíquota do Simples na nota?** Do faturamento dos últimos 12 meses (RBT12): o sistema acha a faixa, calcula a alíquota efetiva e separa a parte da CBS e a do IBS. Veja e ajuste em **Fiscal › Conferência da reforma**.",
        "⚠️ Se faltar faturamento de algum mês no sistema, a alíquota fica menor que a do PGDAS-D. Informe em **Fiscal › Apuração do Simples › Receitas anteriores**."
      ]
    },
    {
      "id": "fiscal-conferencia-reforma",
      "categoria": "nfe",
      "titulo": "Como vejo o IBS e a CBS que vão sair na minha nota fiscal?",
      "tags": [
        "reforma tributária",
        "IBS",
        "CBS",
        "Simples Nacional",
        "alíquota efetiva",
        "pCBSSN",
        "pIBSSN",
        "conferência",
        "calculadora oficial",
        "Receita Federal",
        "2027",
        "nota fiscal"
      ],
      "passos": [
        "No menu, clique em **Fiscal** e abra o cartão **Conferência da reforma**.",
        "No alto aparecem as **alíquotas do Simples para IBS e CBS** do mês escolhido: o sistema pega o faturamento dos últimos 12 meses (RBT12), acha a faixa do Anexo I, calcula a alíquota efetiva e aplica a parte que vai para a CBS e para o IBS.",
        "Se o seu contador passar outro valor, clique em **Ajustar à mão**, digite as duas alíquotas e uma observação. Vale para todas as notas daquele mês. Para desfazer, clique em **Voltar ao cálculo**.",
        "Em **Simular uma nota**, escolha uma nota já emitida e a data **Como se fosse emitida em** e clique em **Conferir**. Aparece item por item a classificação, a base, o IBS e a CBS novos e, para comparar, o cálculo antigo.",
        "💡 A simulação não grava nada nem envia nada à SEFAZ. O selo verde **XML dentro do leiaute oficial** confirma que a nota passaria na validação do formato.",
        "⚠️ Se a nota for de um mês sem faturamento lançado (meses sem notas no sistema), a alíquota fica menor que a do PGDAS-D. Informe a receita em **Receitas anteriores** na apuração do Simples.",
        "✅ Os valores são calculados pela calculadora oficial da Receita Federal, instalada junto com o sistema. Se ela estiver fora do ar, o sistema faz a mesma conta sozinho e avisa."
      ]
    },
    {
      "id": "fiscal-classificacao-reforma",
      "categoria": "nfe",
      "titulo": "Como classifico meus produtos para a Reforma Tributária (IBS e CBS)?",
      "tags": [
        "reforma tributária",
        "reforma",
        "IBS",
        "CBS",
        "CST",
        "cClassTrib",
        "classificação tributária",
        "classificação da reforma",
        "NCM",
        "alíquota reduzida",
        "anexo",
        "LC 214",
        "calculadora",
        "Receita Federal"
      ],
      "passos": [
        "No menu, clique em **Fiscal** e abra o cartão **Classificação da reforma**. Aparece uma linha para cada NCM dos seus produtos ativos, com quantos produtos usam o NCM e quanto foi vendido nos últimos 12 meses.",
        "Cada linha tem uma situação: **Sugestão pronta** (o sistema já sabe o que sugerir), **Conferir** (precisa da sua decisão) ou **Classificado** (já definido).",
        "Para as sugestões prontas, marque as linhas (ou a caixa do cabeçalho para marcar todas) e clique em **Aceitar sugestões marcadas**. A sugestão vem do que o seu fornecedor usou na nota de compra ou, se o NCM não aparece em nenhum anexo de redução da lei, da **tributação integral** (CST 000, classificação 000001).",
        "Nas linhas **Conferir**, clique na linha para abrir. O NCM aparece num anexo da lei com redução, mas só para um produto específico (ex.: o NCM de filtros aparece só para filtro hospitalar). Leia o texto em **Vale só para** e clique em **Usar esta** apenas se o seu produto for exatamente aquilo; senão, clique em **Usar integral**.",
        "Para escolher outra classificação, abra a linha, busque em **Outra classificação** pelo código ou por uma palavra (ex.: alimentos, saúde, agro) e clique em **Salvar**.",
        "Se um produto for diferente dos outros do mesmo NCM, abra o cadastro do produto e preencha **Classificação da reforma** em **Dados fiscais**. Deixe vazio para seguir a do NCM.",
        "⚠️ Produto sem NCM não aparece nessa tela. O NCM costuma entrar sozinho quando você importa a nota de compra; o aviso no alto mostra só os produtos sem NCM que já foram vendidos nos últimos 12 meses.",
        "💡 O aviso azul do alto da tela mostra a partir de que data a classificação vai nas notas da sua empresa. Antes dessa data as notas saem como hoje, mas vale a pena já deixar tudo classificado.",
        "✅ A tabela de classificações usada é a oficial da Receita Federal; a versão aparece no aviso azul do alto da tela.",
        "💡 Exemplo: o NCM de filtros (8421.29.90) aparece na lei com desconto só para filtro hospitalar. Filtro de máquina, com o mesmo NCM, é tributado normalmente — escolha **Usar integral**."
      ]
    },
    {
      "id": "produtos-como-calcula-preco",
      "categoria": "produtos",
      "titulo": "Como o sistema calcula o preço de venda?",
      "tags": [
        "preço de venda",
        "margem",
        "lucro",
        "ipi",
        "frete",
        "custo",
        "recalcular preços",
        "cálculo"
      ],
      "passos": [
        "O sistema começa pelo **Preço de Custo** e soma o **IPI (%)** e o **Custo adicional**.",
        "Sobre esse valor, soma o **Frete (%)**.",
        "Por fim, multiplica pela **Margem de lucro**.",
        "Exemplo: custo de R$ 100,00 com IPI de 5,20% dá R$ 105,20. Com frete de 10%, dá R$ 115,72. Com margem 1,7, o preço fica em R$ 196,72.",
        "💡 Se o **Frete** ou a **Margem de lucro** do produto estiver em branco, o sistema usa o valor de **Configurações › Minha Empresa**.",
        "✅ A entrada de uma compra usa essa mesma conta para atualizar o preço.",
        "⚠️ O botão **Recalcular preços** aplica a margem e o frete da empresa a todos os produtos ativos, mesmo aos que têm valores próprios. Serviços não mudam."
      ]
    },
    {
      "id": "produtos-historico",
      "categoria": "produtos",
      "titulo": "Como ver tudo o que entrou e saiu de um produto?",
      "tags": [
        "histórico",
        "movimento",
        "entrada",
        "saída",
        "ajuste",
        "inventário",
        "quem alterou o estoque"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Produtos** e encontre o produto.",
        "Clique em **Histórico**.",
        "A lista mostra vendas, compras, devoluções, ajustes, inventários, produção, requisições e rotas.",
        "💡 Nos ajustes e inventários aparecem também o motivo e quem fez.",
        "⚠️ Produção e rotas aparecem somente a partir desta atualização. O que foi feito antes não entra na lista."
      ]
    },
    {
      "id": "clientes-bloquear-inativar-excluir",
      "categoria": "clientes",
      "titulo": "Qual a diferença entre bloquear, inativar e excluir um cliente?",
      "tags": [
        "bloquear cliente",
        "inativar",
        "excluir cliente",
        "apagar cliente",
        "cliente bloqueado",
        "desbloquear",
        "reativar",
        "fornecedor"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Clientes** e abra as ações do cliente.",
        "**Bloquear**: o cliente continua aparecendo nas buscas, mas o sistema não deixa fazer venda, NF-e nem NFS-e para ele. Informe o motivo: ele aparece na mensagem para quem tentar vender.",
        "**Inativar**: o cliente some das buscas de venda, orçamento, ordem de serviço e notas. O histórico continua guardado.",
        "**Excluir**: só funciona para cadastro sem nenhum movimento. Se houver venda, conta, nota ou OS, o sistema mostra o que está ligado; nesse caso use **Inativar**.",
        "💡 Para voltar a vender, use **Ativar** no cadastro.",
        "⚠️ Bloquear, inativar e reativar ficam com o administrador, ou com quem a empresa liberar em Permissões."
      ]
    },
    {
      "id": "compras-editar-excluir-financeiro",
      "categoria": "compras",
      "titulo": "O que acontece com a conta a pagar quando edito ou excluo uma compra?",
      "tags": [
        "editar compra",
        "excluir compra",
        "apagar compra",
        "conta a pagar",
        "trocar fornecedor",
        "mudar vencimento",
        "mudar parcelas"
      ],
      "passos": [
        "Acesse o menu **Compras › Notas de compra** e abra a compra.",
        "Ao trocar o **Fornecedor** ou o número da nota, a conta a pagar acompanha e as parcelas continuam como estão.",
        "Ao mudar o **Nº de Parcelas** ou o **1º Vencimento**, as parcelas da conta são refeitas.",
        "⚠️ Se alguma parcela já foi paga, não dá mais para mudar parcelas e vencimento, nem excluir a compra. Se o pagamento foi lançado por engano, estorne a baixa primeiro.",
        "⚠️ Itens, quantidades e preços não mudam depois que a compra entrou no estoque: na edição eles aparecem só para leitura. Para corrigir, exclua a compra e lance de novo, ou faça uma **devolução**.",
        "💡 Valor já abatido por **devolução** continua abatido depois da edição.",
        "Ao excluir, o estoque dos produtos volta e o custo e o preço voltam aos da compra anterior do mesmo produto. Se parte da mercadoria já foi vendida e o estoque ficar negativo, o sistema avisa para você conferir o saldo."
      ]
    },
    {
      "id": "relatorios-dre-sem-categoria",
      "categoria": "relatorios",
      "titulo": "O DRE mostra contas sem categoria. Como arrumo?",
      "tags": [
        "sem categoria",
        "classificar",
        "dre incompleto",
        "despesas sem categoria",
        "aviso dre",
        "reclassificar",
        "trocar categoria"
      ],
      "passos": [
        "No **Resultado (DRE)**, no aviso amarelo, clique em **Classificar**.",
        "Abre a lista das contas sem categoria. Em cada uma, escolha a categoria certa no campo logo abaixo dela.",
        "✅ A categoria é salva na hora. Ao fechar a lista, o DRE é recalculado.",
        "💡 Você pode trocar a categoria de qualquer conta: clique num valor do DRE para abrir os lançamentos e escolha outra categoria.",
        "⚠️ Contas a receber avulsas sem categoria ficam fora do DRE. Se forem venda, serviço ou outra receita, classifique para entrarem na receita."
      ]
    },
    {
      "id": "clientes-importar-planilha",
      "categoria": "clientes",
      "titulo": "Como trago os clientes do meu sistema antigo de uma vez?",
      "tags": [
        "importar",
        "importação",
        "planilha",
        "excel",
        "xlsx",
        "lista de clientes",
        "sistema antigo",
        "migrar",
        "migração",
        "trazer clientes",
        "cadastro em massa",
        "carga inicial"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Clientes** e clique em **Importar planilha**.",
        "Exporte a lista de clientes do sistema antigo em Excel (.xlsx ou .xls). A 1ª linha precisa ter os títulos das colunas, como **Nome**, **CPF**, **CNPJ**, **Endereço**, **Número**, **Bairro**, **Cidade**, **Estado** e **CEP**.",
        "Clique em **Escolher planilha**. O sistema lê o arquivo e mostra cada cliente com a situação: **Será importado**, **Já cadastrado**, **Repetido**, **Sem CPF/CNPJ**, **CPF/CNPJ inválido** ou **Sem CEP**.",
        "Clique nas etiquetas no alto da lista para ver só um grupo. A coluna **Observação** explica o motivo de cada um.",
        "Confira e clique em **Importar**. Só os marcados como **Será importado** entram no cadastro.",
        "✅ No fim aparece quantos clientes foram importados. Se algum der problema, o motivo aparece na linha dele, e os outros são gravados normalmente.",
        "💡 Clientes sem CPF/CNPJ ou sem CEP não entram. Cadastre esses pelo botão **Novo**, porque o CPF/CNPJ e o CEP são obrigatórios para emitir nota.",
        "💡 A **IE** e o **Indicador da IE** (contribuinte, isento ou não contribuinte) vêm como estão na planilha.",
        "⚠️ Clientes que já estão no cadastro não são alterados pela importação."
      ]
    },
    {
      "id": "clientes-indicador-ie-nao-contribuinte",
      "categoria": "clientes",
      "titulo": "Meu cliente tem Inscrição Estadual mas não é contribuinte. Como cadastro?",
      "tags": [
        "inscrição estadual",
        "IE",
        "indicador da IE",
        "não contribuinte",
        "contribuinte isento",
        "isento",
        "contribuinte do ICMS",
        "construtora",
        "prestador de serviço",
        "consumidor final",
        "rejeição 805",
        "indIEDest"
      ],
      "passos": [
        "Acesse o menu **Cadastros › Clientes** e abra o cliente em **Editar**.",
        "Em **Inscrição Estadual**, deixe o número da IE do cliente.",
        "Em **Indicador da IE**, escolha **Não contribuinte**. Use **Contribuinte do ICMS** só para quem compra para revender ou industrializar e tem IE.",
        "Clique em **Salvar**.",
        "✅ Na nota fiscal, o cliente sai como não contribuinte e consumidor final, sem a IE, mesmo com ela no cadastro.",
        "💡 Isso é comum em construtoras e prestadores de serviço, que têm IE mas compram só para uso próprio.",
        "💡 **Contribuinte isento** vale para quem é dispensado de ter IE. Em Goiás, São Paulo, Minas e outros estados a nota não aceita esse código, então o sistema manda como não contribuinte.",
        "⚠️ Para **Contribuinte do ICMS**, a IE é obrigatória."
      ]
    },
    {
      "id": "nfe-inutilizar-numeracao",
      "categoria": "nfe",
      "titulo": "Ficou número de nota sem usar. Como inutilizo?",
      "tags": [
        "inutilizar",
        "inutilização",
        "numeração",
        "número pulado",
        "buraco na numeração",
        "nota rejeitada",
        "nota descartada",
        "sequência",
        "SEFAZ",
        "numero sem nota"
      ],
      "passos": [
        "Acesse o menu **Fiscal › Notas fiscais de produto** e clique em **Numeração**.",
        "Em **Números sem nota**, aparecem os números que ficaram sem nota autorizada.",
        "⚠️ Antes de inutilizar, confira no portal da SEFAZ se nenhum desses números foi autorizado. A inutilização é definitiva.",
        "Clique na faixa que quer inutilizar. Os campos **Número inicial** e **Número final** se preenchem sozinhos.",
        "Escreva o **Motivo**, com pelo menos 15 caracteres. Exemplo: numeração não utilizada por falha na emissão.",
        "Clique em **Inutilizar na SEFAZ**.",
        "✅ Aceita a inutilização, o protocolo aparece em **Inutilizações feitas** e a faixa sai da lista.",
        "💡 A regra da NF-e manda inutilizar o número sem uso até o dia 10 do mês seguinte.",
        "💡 Nota rejeitada que você descarta deixa o número sem uso. Ele aparece nesta tela para inutilizar."
      ]
    },
    {
      "id": "nfe-venda-internet-marketplace",
      "categoria": "nfe",
      "titulo": "Como emito a nota de uma venda pela internet ou pelo Mercado Livre?",
      "tags": [
        "internet",
        "site",
        "marketplace",
        "Mercado Livre",
        "intermediador",
        "presença do comprador",
        "venda online",
        "loja virtual",
        "plataforma"
      ],
      "passos": [
        "Acesse o menu **Fiscal › Notas fiscais de produto** e abra a nota em edição.",
        "Na seção **Dados da Venda — Indicador de Presença**, em **Indicador de presença**, escolha **Operação não presencial, pela Internet**.",
        "Em **Como a operação ocorreu**, escolha se a venda foi no seu próprio site ou em site ou plataforma de terceiros (marketplace).",
        "Se foi em marketplace, preencha o **CNPJ do site ou plataforma** e a **Identificação da sua loja na plataforma**.",
        "Salve e transmita a nota.",
        "⚠️ Sem o CNPJ e a identificação da loja, a venda em marketplace não é transmitida.",
        "💡 Venda presencial não leva marketplace na nota."
      ]
    }
  ]
};
