import type { AjudaArtigo } from './ajudaContent';

// Artigos relacionados ("Veja também") — 15/12/2026. Usado na página do artigo (React) e no HTML
// gerado para o Google (seo-paginas.ts), para os dois mostrarem os mesmos links. Antes era sempre
// os 5 primeiros do módulo: os mesmos 5 recebiam link de todo lugar e o resto ficava sem nenhum.

const PALAVRAS_VAZIAS = new Set([
  'como', 'para', 'que', 'uma', 'com', 'sem', 'por', 'pelo', 'pela', 'dos', 'das', 'nos', 'nas', 'meu', 'minha',
  'seu', 'sua', 'este', 'esta', 'isso', 'qual', 'quais', 'quando', 'onde', 'posso', 'faço', 'faco', 'sistema',
  'mais', 'muito', 'também', 'tambem', 'depois', 'antes', 'entre', 'sobre', 'cada', 'todo', 'toda', 'todos',
]);

const normalizar = (t: string) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

function palavras(t: string): Set<string> {
  return new Set(normalizar(t).split(/[^a-z0-9]+/).filter(p => p.length > 3 && !PALAVRAS_VAZIAS.has(p)));
}

export function artigosRelacionados(artigo: AjudaArtigo, todos: AjudaArtigo[], quantos = 5): AjudaArtigo[] {
  const tags = new Set(artigo.tags.map(normalizar));
  const titulo = palavras(artigo.titulo);
  return todos
    .filter(a => a.id !== artigo.id)
    .map(a => {
      let pontos = 0;
      for (const t of a.tags) if (tags.has(normalizar(t))) pontos += 2;
      for (const p of palavras(a.titulo)) if (titulo.has(p)) pontos += 1;
      if (a.categoria === artigo.categoria) pontos += 1;
      return { a, pontos };
    })
    .filter(x => x.pontos > 1)
    .sort((x, y) => y.pontos - x.pontos || x.a.titulo.localeCompare(y.a.titulo, 'pt-BR'))
    .slice(0, quantos)
    .map(x => x.a);
}
