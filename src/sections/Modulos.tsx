import { useLayoutEffect, useRef, useState } from 'react';
import { getIcon } from '../data/iconMap';
import type { ModulosContent } from '../data/defaultContent';

/*
 * Explorador de módulos (14/12/2026, pedido do Roberson: "moderno, bonito, limpo e diferente dos demais da área").
 * Antes: 22 faixas de largura total com foto de até 480 px e texto sobre a imagem (a foto tirava a atenção).
 * Agora: lista numerada por grupo à esquerda e um painel com UM módulo por vez à direita (foto, ícone, nome e texto
 * escuro sobre fundo claro). Troca ao passar o mouse ou clicar. No celular, a lista abre o módulo ali mesmo.
 * Os slides (Gestão de Equipamentos) usam só a primeira imagem.
 */

type Item = ModulosContent['items'][0];

const GRUPOS: { nome: string; modulos: string[] }[] = [
  { nome: 'Vendas e clientes', modulos: ['Vendas e Orçamentos', 'Clientes e Fornecedores', 'Marketplace', 'Rotas e Venda Externa', 'Boletos'] },
  { nome: 'Notas e impostos', modulos: ['Nota Fiscal Eletrônica', 'Nota Fiscal de Serviço', 'Transporte de Cargas', 'Simples Nacional'] },
  { nome: 'Operação', modulos: ['Gestão de Equipamentos', 'Ordens de Serviço', 'Compras', 'Estoque', 'Almoxarifado', 'Ficha Técnica / Produção', 'Patrimônio'] },
  { nome: 'Gestão e pessoas', modulos: ['Financeiro', 'Recursos Humanos', 'Contabilidade', 'Escritório Contábil', 'Licitações', 'Dashboard e Relatórios'] },
];

/** Agrupa os módulos do conteúdo; o que não estiver em nenhum grupo vai para "Mais recursos". */
function agrupar(items: Item[]): { nome: string; itens: Item[] }[] {
  const usados = new Set<string>();
  const grupos = GRUPOS.map(g => {
    const itens = g.modulos.map(n => items.find(i => i.nome === n)).filter((i): i is Item => !!i);
    itens.forEach(i => usados.add(i.nome));
    return { nome: g.nome, itens };
  }).filter(g => g.itens.length > 0);
  const resto = items.filter(i => !usados.has(i.nome));
  if (resto.length) grupos.push({ nome: 'Mais recursos', itens: resto });
  return grupos;
}

function Painel({ m }: { m: Item }) {
  const Icon = getIcon(m.icone);
  return (
    <div key={m.nome} className="animate-[aparecer_.45s_ease-out]">
      {/* 14/12/2026: altura presa à da janela (no máx. 52%), para o painel fixo caber inteiro na tela até o último módulo */}
      <div className="relative w-full rounded-3xl overflow-hidden bg-gray-100 shadow-xl shadow-orange-900/10"
           style={{ aspectRatio: '16 / 10', maxHeight: '52vh' }}>
        <img src={m.imagem} alt={m.nome} decoding="async" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/50 via-transparent to-transparent" />
        <div className="absolute left-6 bottom-6 flex items-center gap-3">
          <span className="w-12 h-12 rounded-2xl bg-white/95 text-orange-600 flex items-center justify-center shadow-lg">
            <Icon className="w-6 h-6" />
          </span>
          <span className="text-white text-xl md:text-2xl font-bold drop-shadow">{m.nome}</span>
        </div>
      </div>
      <p className="mt-5 text-gray-700 text-base leading-relaxed max-w-2xl">{m.descricao}</p>
    </div>
  );
}

/** Um bloco = dois grupos com o próprio painel ao lado (14/12/2026: a imagem acompanha cada par de grupos). */
function Bloco({ grupos, inicio, aberto, setAberto }: {
  grupos: { nome: string; itens: Item[] }[]; inicio: number;
  aberto: string | null; setAberto: (f: (a: string | null) => string | null) => void;
}) {
  const todos = grupos.flatMap(g => g.itens);
  const [ativo, setAtivo] = useState<string>(todos[0]?.nome ?? '');
  // 14/12/2026: o painel desce acompanhando o módulo escolhido (desliza até a altura da linha, sem sair do bloco)
  const blocoRef = useRef<HTMLDivElement>(null);
  const painelRef = useRef<HTMLDivElement>(null);
  const [linhaTop, setLinhaTop] = useState(0);
  const [y, setY] = useState(0);
  const escolher = (nome: string, el: HTMLElement) => {
    setAtivo(nome);
    const b = blocoRef.current;
    if (b) setLinhaTop(el.getBoundingClientRect().top - b.getBoundingClientRect().top + el.offsetHeight / 2);
  };
  useLayoutEffect(() => {
    const b = blocoRef.current, p = painelRef.current;
    if (!b || !p) return;
    const alturaBloco = b.offsetHeight, alturaPainel = p.offsetHeight;
    // centro da imagem perto da linha escolhida; nunca acima do bloco nem passando do fim
    const alvo = linhaTop - alturaPainel * 0.35;
    setY(Math.max(0, Math.min(alvo, alturaBloco - alturaPainel)));
  }, [linhaTop, ativo]);
  const atual = todos.find(i => i.nome === ativo) ?? todos[0];
  let n = inicio;
  return (
    <div ref={blocoRef} className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
      <div className="space-y-8">
        {grupos.map(g => (
          <div key={g.nome}>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gray-400 mb-2">{g.nome}</p>
            <ul className="border-t border-gray-100">
              {g.itens.map(m => {
                n += 1;
                const num = String(n).padStart(2, '0');
                const sel = atual?.nome === m.nome;
                const Icon = getIcon(m.icone);
                return (
                  <li key={m.nome} className="border-b border-gray-100">
                    <button
                      type="button"
                      onMouseEnter={e => escolher(m.nome, e.currentTarget)}
                      onFocus={e => escolher(m.nome, e.currentTarget)}
                      onClick={e => { escolher(m.nome, e.currentTarget); setAberto(a => (a === m.nome ? null : m.nome)); }}
                      className={`w-full flex items-center gap-4 py-3 text-left transition-colors ${sel ? 'text-orange-600' : 'text-gray-800 hover:text-orange-600'}`}
                      aria-expanded={aberto === m.nome}
                    >
                      <span className={`font-mono text-xs w-6 ${sel ? 'text-orange-500' : 'text-gray-300'}`}>{num}</span>
                      <Icon className={`w-4 h-4 shrink-0 ${sel ? 'text-orange-500' : 'text-gray-400'}`} />
                      <span className="flex-1 font-semibold text-[15px]">{m.nome}</span>
                      <span className={`hidden lg:block h-px transition-all duration-300 ${sel ? 'w-10 bg-orange-500' : 'w-0 bg-transparent'}`} />
                    </button>
                    {/* celular: abre o módulo ali mesmo */}
                    {aberto === m.nome && (
                      <div className="lg:hidden pb-5">
                        <Painel m={m} />
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      {/* painel do bloco (computador) */}
      <div className="hidden lg:block relative">
        <div ref={painelRef} className="absolute inset-x-0 top-0 transition-transform duration-500 ease-out will-change-transform"
             style={{ transform: `translateY(${y}px)` }}>
          {atual && <Painel m={atual} />}
        </div>
      </div>
    </div>
  );
}

export function Modulos({ content }: { content: ModulosContent }) {
  const grupos = agrupar(content.items);
  const total = grupos.reduce((t, g) => t + g.itens.length, 0);
  const [aberto, setAberto] = useState<string | null>(null); // celular
  const blocos: { nome: string; itens: Item[] }[][] = [];
  for (let k = 0; k < grupos.length; k += 2) blocos.push(grupos.slice(k, k + 2));
  let inicio = 0;

  return (
    <section id="modulos" className="relative bg-white py-20 md:py-28 overflow-hidden">
      <style>{`@keyframes aparecer{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}`}</style>
      {/* detalhe de fundo discreto */}
      <div className="pointer-events-none absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-orange-100/60 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <div className="max-w-2xl mb-12 md:mb-16">
          <span className="inline-flex items-center gap-2 text-orange-600 text-xs font-bold uppercase tracking-[0.2em]">
            <span className="w-8 h-px bg-orange-500" /> Módulos
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 leading-tight">{content.titulo}</h2>
          <p className="text-gray-500 mt-4 text-base md:text-lg">
            {content.subtitulo} <span className="text-gray-900 font-semibold">{total} módulos</span>, um só sistema.
          </p>
        </div>

        <div className="space-y-12 lg:space-y-20">
          {blocos.map(b => {
            const ini = inicio;
            inicio += b.reduce((t, g) => t + g.itens.length, 0);
            return <Bloco key={b[0].nome} grupos={b} inicio={ini} aberto={aberto} setAberto={setAberto} />;
          })}
        </div>
      </div>
    </section>
  );
}
