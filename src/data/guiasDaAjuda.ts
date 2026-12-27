// Artigo curto da Central de Ajuda → guia completo da Central de Informações (27/12/2026).
// Link interno: ajuda o Google a entender que o guia é a página de referência do assunto.
import { DEFAULT_INFORMACOES } from './defaultContent';

const MAPA: Record<string, string> = {
  'fiscal-classificacao-reforma': 'como-classificar-produtos-reforma-tributaria-ibs-cbs',
  'fiscal-reforma-o-que-muda': 'como-classificar-produtos-reforma-tributaria-ibs-cbs',
  'fiscal-reforma-perguntas': 'cst-cclasstrib-ibs-cbs-o-que-e',
  'fiscal-conferencia-reforma': 'ibs-cbs-simples-nacional-nota-fiscal-2027',
  'nfe-configurar-ibs-cbs-reforma-tributaria': 'cst-cclasstrib-ibs-cbs-o-que-e',
  'rh-esocial-retificar-folha': 'como-retificar-folha-pagamento-esocial-s1200',
  'rh-esocial-folha-mes': 'como-informar-remuneracao-esocial-manualmente',
  'rh-esocial-fechamento': 'como-reabrir-folha-pagamento-esocial-s1298',
  'rh-esocial-excluir-evento': 'retificacao-esocial-gera-multa',
};

export function guiaDaAjuda(artigoId: string): { slug: string; titulo: string } | null {
  const slug = MAPA[artigoId];
  const g = slug ? DEFAULT_INFORMACOES.items.find(i => i.slug === slug && i.publicado) : undefined;
  return g ? { slug: g.slug, titulo: g.titulo } : null;
}
