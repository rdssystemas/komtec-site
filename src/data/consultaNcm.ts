// Perguntas frequentes da Consulta de NCM na Reforma Tributária (página e dados estruturados) — 27/12/2026
export const PERGUNTAS_CONSULTA_NCM: { pergunta: string; resposta: string }[] = [
  {
    pergunta: 'O NCM do meu produto apareceu num anexo. Ele tem redução de IBS e CBS?',
    resposta: 'Só se o seu produto for exatamente o que o item do anexo descreve. O anexo da LC 214/2025 fala de um produto específico; outros produtos com o mesmo NCM continuam com tributação integral.',
  },
  {
    pergunta: 'O NCM não apareceu em nenhum anexo. Qual código uso na nota?',
    resposta: 'A regra geral: tributação integral, CST 000 com a classificação tributária (cClassTrib) 000001.',
  },
  {
    pergunta: 'De onde vêm essas informações?',
    resposta: 'Das tabelas oficiais da calculadora da Reforma Tributária da Receita Federal: classificações tributárias, ligações de NCM com os anexos da Lei Complementar 214/2025 e descrições do NCM.',
  },
  {
    pergunta: 'A consulta substitui o meu contador?',
    resposta: 'Não. Ela mostra o que a tabela oficial diz para cada NCM. A decisão sobre a classificação de cada produto deve ser conferida com um profissional de contabilidade.',
  },
];
