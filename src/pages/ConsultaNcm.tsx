// Consulta gratuita: o NCM tem redução de IBS/CBS na Reforma Tributária? (27/12/2026)
// Dados: public/dados/reforma-ncm.json, gerado da tabela oficial da Receita (scripts/gerar-reforma-ncm.py).
import { useEffect, useMemo, useState } from 'react';
import { Search, CheckCircle2, AlertTriangle, ArrowRight, Info } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { BackToTop } from '../components/BackToTop';
import { PERGUNTAS_CONSULTA_NCM } from '../data/consultaNcm';

type Classif = [cst: string, cstDesc: string, descricao: string, redIbs: number, redCbs: number];
type Ligacao = [prefixo: string, codigo: string, anexo: string | null, item: string | null, texto: string | null, excecoes: string[]];
interface Dados { v: string; c: Record<string, Classif>; a: Ligacao[]; n: Record<string, string> }

const fmtNcm = (n: string) => (n.length === 8 ? `${n.slice(0, 4)}.${n.slice(4, 6)}.${n.slice(6)}` : n);
const semAcento = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const reducao = (r: number) => (r >= 100 ? 'alíquota zero (redução de 100%)' : r > 0 ? `redução de ${r.toLocaleString('pt-BR')}%` : 'sem redução');


export function ConsultaNcm() {
  const [dados, setDados] = useState<Dados | null>(null);
  const [erro, setErro] = useState(false);
  const [busca, setBusca] = useState(() => new URLSearchParams(window.location.search).get('ncm') ?? '');
  const [escolhido, setEscolhido] = useState<string | null>(null);

  useEffect(() => {
    fetch('/dados/reforma-ncm.json').then(r => r.json()).then(setDados).catch(() => setErro(true));
  }, []);

  // Lista de NCM que combinam com o que foi digitado (número ou palavra)
  const opcoes = useMemo(() => {
    if (!dados) return [];
    const t = busca.trim();
    if (!t) return [];
    const dig = t.replace(/\D/g, '');
    if (dig.length >= 2 && dig.length === t.replace(/[.\s-]/g, '').length) {
      return Object.keys(dados.n).filter(k => k.startsWith(dig)).slice(0, 60);
    }
    const termos = semAcento(t).split(/\s+/).filter(x => x.length >= 3);
    if (!termos.length) return [];
    return Object.entries(dados.n).filter(([, d]) => { const s = semAcento(d); return termos.every(x => s.includes(x)); })
      .map(([k]) => k).slice(0, 60);
  }, [dados, busca]);

  const ncm = escolhido ?? (opcoes.length === 1 ? opcoes[0] : (busca.replace(/\D/g, '').length === 8 ? busca.replace(/\D/g, '') : null));

  const resultado = useMemo(() => {
    if (!dados || !ncm) return null;
    const ligs = dados.a.filter(([p, , , , , exc]) => ncm.startsWith(p) && !exc.some(e => ncm.startsWith(e)));
    const porCodigo = new Map<string, Ligacao[]>();
    ligs.forEach(l => porCodigo.set(l[1], [...(porCodigo.get(l[1]) ?? []), l]));
    // maior benefício primeiro (ex.: arroz → cesta básica com alíquota zero antes das reduções de 60%)
    const red = (c: string) => (dados.c[c]?.[3] ?? 0) + (dados.c[c]?.[4] ?? 0);
    return { descricao: dados.n[ncm] ?? null, grupos: [...porCodigo.entries()].sort((x, y) => red(y[0]) - red(x[0])) };
  }, [dados, ncm]);

  useEffect(() => {
    if (!ncm) return;
    const url = new URL(window.location.href);
    url.searchParams.set('ncm', ncm);
    window.history.replaceState(null, '', url.toString());
  }, [ncm]);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <header className="bg-gradient-to-br from-orange-950 via-orange-900 to-orange-800 pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-orange-200 bg-white/10 rounded-full px-3 py-1 mb-4">
            Ferramenta gratuita · Reforma Tributária
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight">
            Consulta de NCM na Reforma Tributária
          </h1>
          <p className="mt-4 text-lg text-orange-100 max-w-2xl mx-auto">
            Digite o NCM do produto e veja se ele aparece em algum anexo de redução do IBS e da CBS da Lei Complementar 214/2025,
            com o texto da lei e a classificação tributária (cClassTrib).
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            value={busca}
            onChange={e => { setBusca(e.target.value); setEscolhido(null); }}
            placeholder="Ex.: 8421.29.90, 1006 ou uma palavra (arroz, filtro, cadeira de rodas)"
            className="w-full pl-12 pr-4 py-4 text-lg rounded-xl border-2 border-orange-200 focus:border-orange-500 outline-none shadow-sm"
            inputMode="search"
            autoFocus
          />
        </div>
        {!dados && !erro && <p className="mt-4 text-gray-500">Carregando a tabela oficial…</p>}
        {erro && <p className="mt-4 text-red-600">Não foi possível carregar a tabela. Atualize a página.</p>}
        {dados && <p className="mt-2 text-xs text-gray-400">Tabela oficial da Receita Federal, versão {dados.v}.</p>}

        {dados && !ncm && opcoes.length > 1 && (
          <div className="mt-6 border border-gray-200 rounded-xl divide-y divide-gray-100 max-h-96 overflow-y-auto">
            {opcoes.map(k => (
              <button key={k} onClick={() => setEscolhido(k)}
                className="w-full text-left px-4 py-3 hover:bg-orange-50 flex gap-4 items-start">
                <span className="font-mono font-semibold text-orange-700 shrink-0">{fmtNcm(k)}</span>
                <span className="text-gray-700 text-sm">{dados.n[k]}</span>
              </button>
            ))}
          </div>
        )}
        {dados && busca.trim() && !ncm && opcoes.length === 0 && (
          <p className="mt-6 text-gray-600">Nenhum NCM encontrado. Confira o número (8 dígitos) ou tente outra palavra.</p>
        )}

        {dados && ncm && resultado && (
          <section className="mt-8">
            <div className="flex flex-wrap items-baseline gap-3">
              <h2 className="text-2xl font-bold text-gray-900 font-mono">NCM {fmtNcm(ncm)}</h2>
              {escolhido && opcoes.length > 1 && (
                <button onClick={() => setEscolhido(null)} className="text-sm text-orange-600 hover:underline">← voltar à lista</button>
              )}
            </div>
            <p className="mt-1 text-gray-600">{resultado.descricao ?? 'NCM fora da tabela oficial atual — confira o código.'}</p>

            {resultado.grupos.length === 0 ? (
              <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-6">
                <div className="flex gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900">Este NCM não aparece em nenhum anexo de redução.</p>
                    <p className="mt-1 text-gray-700">
                      Regra geral: <strong>tributação integral</strong> — CST <strong>000</strong> com a classificação <strong>000001</strong>{' '}
                      (situações tributadas integralmente pelo IBS e pela CBS).
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5 flex gap-3">
                  <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0" />
                  <p className="text-amber-900">
                    Este NCM aparece em <strong>{resultado.grupos.length === 1 ? '1 classificação' : `${resultado.grupos.length} classificações`}</strong> com
                    benefício. Atenção: o benefício vale <strong>só se o seu produto for exatamente o que o item da lei descreve</strong>.
                    Se não for, a tributação é integral (000 / 000001).
                  </p>
                </div>
                <div className="mt-5 space-y-4">
                  {resultado.grupos.map(([codigo, ligs]) => {
                    const cl = dados.c[codigo];
                    const textos = [...new Set(ligs.map(l => l[4]).filter(Boolean))] as string[];
                    const itens = [...new Set(ligs.map(l => l[3]).filter(Boolean))].join(', ');
                    return (
                      <div key={codigo} className="rounded-xl border border-gray-200 p-5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono font-bold text-orange-700 text-lg">{codigo}</span>
                          <span className="text-xs font-semibold bg-gray-100 text-gray-700 rounded-full px-2 py-0.5">CST {cl?.[0]} · {cl?.[1]}</span>
                          {cl && <span className="text-xs font-semibold bg-green-100 text-green-800 rounded-full px-2 py-0.5">IBS: {reducao(cl[3])} · CBS: {reducao(cl[4])}</span>}
                        </div>
                        <p className="mt-2 font-semibold text-gray-900">{cl?.[2]}</p>
                        <p className="mt-1 text-sm text-gray-500">
                          Anexo {ligs[0][2]}{itens ? `, ${itens.includes(',') ? 'itens' : 'item'} ${itens}` : ''} da LC 214/2025
                          {ligs[0][0] !== ncm ? ` (vale para NCM começando com ${fmtNcm(ligs[0][0])})` : ''}
                        </p>
                        {textos.length > 0 && (
                          <div className="mt-3 text-sm text-gray-700 bg-gray-50 rounded-lg p-3">
                            <span className="font-semibold">Vale só para: </span>{textos.join('; ')}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </section>
        )}

        <section className="mt-14 rounded-2xl bg-orange-50 border border-orange-100 p-6 md:p-8">
          <h2 className="text-xl font-bold text-gray-900">No ERP KomTec Pro isso é automático</h2>
          <p className="mt-2 text-gray-700">
            O sistema lista os NCM de todos os seus produtos, sugere a classificação (pela tabela oficial e pelo que o seu fornecedor
            usou na nota de compra), avisa quando o NCM aparece num anexo e monta o IBS e a CBS da nota pela calculadora oficial da Receita.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href="/informacoes/como-classificar-produtos-reforma-tributaria-ibs-cbs"
              className="inline-flex items-center gap-2 text-orange-700 font-semibold hover:underline">
              Guia: como classificar produtos na Reforma <ArrowRight className="w-4 h-4" />
            </a>
            <a href="/#contato" className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg px-4 py-2">
              Conhecer o sistema
            </a>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold text-gray-900 mb-5">Perguntas frequentes</h2>
          <div className="space-y-3">
            {PERGUNTAS_CONSULTA_NCM.map((q, i) => (
              <details key={i} className="group border border-gray-200 rounded-lg p-4 open:bg-orange-50/40">
                <summary className="cursor-pointer font-semibold text-gray-900 list-none flex justify-between gap-4">
                  {q.pergunta}<span className="text-orange-600 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-gray-700 leading-relaxed">{q.resposta}</p>
              </details>
            ))}
          </div>
        </section>

        <p className="mt-10 text-xs text-gray-400 flex gap-2">
          <Info className="w-4 h-4 shrink-0" />
          Consulta informativa com base nas tabelas oficiais da calculadora da Reforma Tributária (Receita Federal). Não substitui a
          orientação do seu contador.
        </p>
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </div>
  );
}
