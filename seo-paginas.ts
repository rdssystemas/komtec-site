// Gera, no fim do build, um HTML por página (dist/<rota>.html) com título, descrição,
// canonical e Open Graph próprios. WhatsApp, Facebook e Google não executam o React:
// leem só o HTML que o nginx entrega, e sem isso toda URL se apresentava como a home.
//
// O nginx precisa procurar o .html: try_files $uri $uri.html $uri/ /index.html;
// (pasta com index.html não serve — o nginx redireciona /rota para http://.../rota/).
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import { DEFAULT_INFORMACOES } from './src/data/defaultContent';
import { DEFAULT_DICAS } from './src/data/dicasContent';
import { AJUDA_CONTENT } from './src/data/ajudaContent';
import { artigosRelacionados } from './src/data/ajudaRelacionados';
import { guiaDaAjuda } from './src/data/guiasDaAjuda';
import { PERGUNTAS_CONSULTA_NCM } from './src/data/consultaNcm';

const SITE = 'https://erpkomtec.com.br';

interface Pagina {
  rota: string;
  titulo: string;
  descricao: string;
  imagem?: string; // caminho em /public; vazio = og-image.png padrão
  artigo?: boolean;
  // 14/12/2026: texto da página dentro do <div id="root"> (o Google lê; o React troca ao carregar)
  corpo?: string;
  // dados estruturados (HowTo, Article, BreadcrumbList)
  jsonLd?: object[];
}

const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = (t: string) => esc(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
// passo da Central de Ajuda: o emoji do começo vira palavra (⚠️ Atenção, 💡 Dica, ✅ sem prefixo)
function passoTexto(p: string): { html: string; texto: string } {
  let pre = '';
  let t = p;
  if (/^⚠️/u.test(t)) { pre = 'Atenção: '; t = t.replace(/^⚠️\s*/u, ''); }
  else if (/^💡/u.test(t)) { pre = 'Dica: '; t = t.replace(/^💡\s*/u, ''); }
  else if (/^✅/u.test(t)) { t = t.replace(/^✅\s*/u, ''); }
  return { html: (pre ? `<strong>${pre}</strong>` : '') + inline(t), texto: (pre + t).replace(/\*\*/g, '') };
}
// markdown leve do site: "## " título, "- " lista, linha em branco = parágrafo
function mdHtml(md: string): string {
  const out: string[] = [];
  let lista: string[] = [];
  const fecha = () => { if (lista.length) { out.push(`<ul>${lista.join('')}</ul>`); lista = []; } };
  for (const bloco of md.split(/\n\s*\n/)) {
    for (const linha of bloco.split('\n')) {
      const l = linha.trim();
      if (!l) continue;
      if (l.startsWith('## ')) { fecha(); out.push(`<h2>${inline(l.slice(3))}</h2>`); }
      else if (l.startsWith('- ')) lista.push(`<li>${inline(l.slice(2))}</li>`);
      else { fecha(); out.push(`<p>${inline(l)}</p>`); }
    }
    fecha();
  }
  return out.join('');
}
const migalhas = (itens: [string, string][]) =>
  `<nav aria-label="Você está em">${itens.map(([n, r]) => `<a href="${r}">${esc(n)}</a>`).join(' › ')}</nav>`;
const breadcrumbLd = (itens: [string, string][]) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: itens.map(([n, r], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + r })),
});
const dataIso = (d: string) => { const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(d.trim()); return m ? `${m[3]}-${m[2]}-${m[1]}` : undefined; };

function textoCurto(md: string, max = 160): string {
  const t = md
    .replace(/\*\*/g, '')
    .replace(/^(##\s|-\s)/gm, '')
    .replace(/^[⚠️💡✅]+\s*/u, '')
    .replace(/\s+/g, ' ')
    .trim();
  return t.length <= max ? t : t.slice(0, max - 1).replace(/\s+\S*$/, '') + '…';
}

function paginas(): Pagina[] {
  const lista: Pagina[] = [
    { rota: '/nossa-historia', titulo: 'Nossa História — ERP KomTec Pro', descricao: 'Conheça a trajetória da KomTec, nossa missão, visão e valores, e como nasceu o ERP KomTec Pro.' },
    { rota: '/portfolio', titulo: 'Portfólio — ERP KomTec Pro', descricao: 'Veja as telas e os recursos do ERP KomTec Pro: vendas, estoque, financeiro, ordens de serviço, NF-e e NFS-e.' },
    { rota: '/privacidade', titulo: 'Política de Privacidade — ERP KomTec Pro', descricao: 'Como o ERP KomTec Pro coleta, usa e protege os seus dados pessoais, conforme a LGPD.' },
    { rota: '/informacoes', titulo: 'Central de Informações — ERP KomTec Pro', descricao: 'Artigos sobre Reforma Tributária, NF-e, NFS-e e gestão empresarial explicados em linguagem simples.' },
    { rota: '/dicas', titulo: 'Dicas & Novidades — ERP KomTec Pro', descricao: 'Dicas práticas por módulo para tirar mais proveito do ERP KomTec Pro no dia a dia da sua empresa.' },
    { rota: '/ajuda', titulo: 'Central de Ajuda — ERP KomTec Pro', descricao: 'Passo a passo para usar o ERP KomTec Pro: vendas, NF-e, NFS-e, estoque, financeiro, ordens de serviço e mais.' },
    { rota: '/panfleto', titulo: 'ERP KomTec Pro — Panfleto', descricao: 'Sistema de gestão empresarial online: vendas, estoque, financeiro, ordens de serviço, NF-e e NFS-e.' },
    { rota: '/panfleto-os', titulo: 'ERP KomTec Pro — Ordens de Serviço', descricao: 'Controle suas ordens de serviço do início ao fim: peças, horas, técnico, fotos e emissão de NFS-e.' },
    { rota: '/panfleto-parceiros', titulo: 'ERP KomTec Pro — Programa de Parceiros', descricao: 'Seja parceiro KomTec: indique o ERP KomTec Pro e receba comissão recorrente mensal.' },
  ];

  for (const a of DEFAULT_INFORMACOES.items.filter(i => i.publicado)) {
    const cam: [string, string][] = [['Início', '/'], ['Central de Informações', '/informacoes'], [a.titulo, `/informacoes/${a.slug}`]];
    lista.push({ rota: `/informacoes/${a.slug}`, titulo: `${a.titulo} — ERP KomTec Pro`, descricao: textoCurto(a.resumo), imagem: a.imagem, artigo: true,
      corpo: `<main>${migalhas(cam)}<article><h1>${esc(a.titulo)}</h1><p>${inline(a.resumo)}</p>${mdHtml(a.conteudo)}`
        + (a.perguntas?.length ? `<h2>Perguntas frequentes</h2>${a.perguntas.map(q => `<h3>${esc(q.pergunta)}</h3><p>${inline(q.resposta)}</p>`).join('')}` : '')
        + (a.fontes?.length ? `<h2>Fontes</h2><ul>${a.fontes.map(f => `<li><a href="${attr(f.url)}">${esc(f.label)}</a></li>`).join('')}</ul>` : '')
        + `</article></main>`,
      jsonLd: [{ '@context': 'https://schema.org', '@type': 'Article', headline: a.titulo, description: textoCurto(a.resumo, 300),
        datePublished: dataIso(a.data), author: { '@type': 'Organization', name: 'KomTec' }, publisher: { '@type': 'Organization', name: 'KomTec' },
        mainEntityOfPage: SITE + `/informacoes/${a.slug}` }, breadcrumbLd(cam),
        ...(a.perguntas?.length ? [{ '@context': 'https://schema.org', '@type': 'FAQPage',
          mainEntity: a.perguntas.map(q => ({ '@type': 'Question', name: q.pergunta, acceptedAnswer: { '@type': 'Answer', text: q.resposta } })) }] : [])] });
  }

  for (const m of DEFAULT_DICAS.modulos) {
    const publicadas = m.dicas.filter(d => d.publicado);
    if (publicadas.length === 0) continue;
    lista.push({ rota: `/dicas/${m.id}`, titulo: `Dicas de ${m.nome} — ERP KomTec Pro`, descricao: textoCurto(m.descricao), imagem: m.imagem,
      corpo: `<main>${migalhas([['Início', '/'], ['Dicas', '/dicas']])}<h1>Dicas de ${esc(m.nome)}</h1><p>${inline(m.descricao)}</p><ul>`
        + publicadas.map(d => `<li><a href="/dicas/${m.id}/${d.slug}">${esc(d.titulo)}</a> — ${inline(d.resumo)}</li>`).join('') + `</ul></main>` });
    for (const d of publicadas) {
      const cam: [string, string][] = [['Início', '/'], ['Dicas', '/dicas'], [m.nome, `/dicas/${m.id}`], [d.titulo, `/dicas/${m.id}/${d.slug}`]];
      lista.push({ rota: `/dicas/${m.id}/${d.slug}`, titulo: `${d.titulo} — ERP KomTec Pro`, descricao: textoCurto(d.resumo), imagem: d.imagem, artigo: true,
        corpo: `<main>${migalhas(cam)}<article><h1>${esc(d.titulo)}</h1><p>${inline(d.resumo)}</p>${mdHtml(d.conteudo)}</article></main>`,
        jsonLd: [{ '@context': 'https://schema.org', '@type': 'Article', headline: d.titulo, description: textoCurto(d.resumo, 300),
          datePublished: dataIso(d.data), author: { '@type': 'Organization', name: 'KomTec' }, mainEntityOfPage: SITE + `/dicas/${m.id}/${d.slug}` },
          breadcrumbLd(cam)] });
    }
  }

  {
    const cam: [string, string][] = [['Início', '/'], ['Central de Informações', '/informacoes'], ['Consulta de NCM na Reforma Tributária', '/reforma-tributaria/consulta-ncm']];
    lista.push({ rota: '/reforma-tributaria/consulta-ncm',
      titulo: 'Consulta de NCM na Reforma Tributária: o produto tem redução de IBS e CBS? — ERP KomTec Pro',
      descricao: 'Ferramenta gratuita: digite o NCM e veja se ele aparece nos anexos de redução do IBS e da CBS da LC 214/2025, com o texto da lei e a classificação tributária (cClassTrib).',
      imagem: '/guia-cst-cclasstrib.webp',
      corpo: `<main>${migalhas(cam)}<h1>Consulta de NCM na Reforma Tributária</h1>`
        + `<p>Digite o NCM do produto e veja se ele aparece em algum anexo de redução do IBS e da CBS da Lei Complementar 214/2025, `
        + `com o texto da lei e a classificação tributária (cClassTrib). Quando o NCM não aparece em nenhum anexo, a regra geral é a `
        + `tributação integral: CST 000 com a classificação 000001.</p>`
        + `<p>Os anexos de benefício incluem a cesta básica (Anexo I, alíquota zero), dispositivos médicos (Anexo IV, redução de 60%), `
        + `dispositivos de acessibilidade (Anexo V, redução de 60%) e insumos agropecuários (Anexo IX, redução de 60%), entre outros. `
        + `O benefício só vale quando o produto é exatamente o que o item da lei descreve.</p>`
        + `<h2>Perguntas frequentes</h2>${PERGUNTAS_CONSULTA_NCM.map(q => `<h3>${esc(q.pergunta)}</h3><p>${esc(q.resposta)}</p>`).join('')}`
        + `<p><a href="/informacoes/como-classificar-produtos-reforma-tributaria-ibs-cbs">Guia: como classificar produtos na Reforma Tributária</a></p></main>`,
      jsonLd: [
        { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Consulta de NCM na Reforma Tributária',
          url: SITE + '/reforma-tributaria/consulta-ncm', applicationCategory: 'BusinessApplication', operatingSystem: 'Web',
          inLanguage: 'pt-BR', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
          publisher: { '@type': 'Organization', name: 'KomTec' } },
        { '@context': 'https://schema.org', '@type': 'FAQPage',
          mainEntity: PERGUNTAS_CONSULTA_NCM.map(q => ({ '@type': 'Question', name: q.pergunta, acceptedAnswer: { '@type': 'Answer', text: q.resposta } })) },
        breadcrumbLd(cam)] });
  }

  const ajudaIdx = lista.find(p => p.rota === '/ajuda');
  if (ajudaIdx) ajudaIdx.corpo = `<main><h1>Central de Ajuda do ERP KomTec Pro</h1><p>${esc(ajudaIdx.descricao)}</p><ul>`
    + AJUDA_CONTENT.categorias.filter(c => AJUDA_CONTENT.artigos.some(a => a.categoria === c.id))
      .map(c => `<li><a href="/ajuda/${c.id}">${esc(c.label)}</a> — ${inline(c.descricao)}</li>`).join('') + `</ul></main>`;

  for (const c of AJUDA_CONTENT.categorias) {
    const artigos = AJUDA_CONTENT.artigos.filter(a => a.categoria === c.id);
    if (artigos.length === 0) continue;
    lista.push({ rota: `/ajuda/${c.id}`, titulo: `Ajuda: ${c.label} — ERP KomTec Pro`, descricao: textoCurto(c.descricao),
      corpo: `<main>${migalhas([['Início', '/'], ['Central de Ajuda', '/ajuda']])}<h1>${esc(c.label)}</h1><p>${inline(c.descricao)}</p><ul>`
        + artigos.map(a => `<li><a href="/ajuda/${c.id}/${a.id}">${esc(a.titulo)}</a></li>`).join('') + `</ul></main>` });
    for (const a of artigos) {
      const cam: [string, string][] = [['Início', '/'], ['Central de Ajuda', '/ajuda'], [c.label, `/ajuda/${c.id}`], [a.titulo, `/ajuda/${c.id}/${a.id}`]];
      const passos = a.passos.map(passoTexto);
      const relacionados = artigosRelacionados(a, AJUDA_CONTENT.artigos);
      const vejaTambem = relacionados.length === 0 ? '' : `<section><h2>Veja também</h2><ul>`
        + relacionados.map(r => `<li><a href="/ajuda/${r.categoria}/${r.id}">${esc(r.titulo)}</a></li>`).join('') + `</ul></section>`;
      lista.push({ rota: `/ajuda/${c.id}/${a.id}`, titulo: `${a.titulo} — Ajuda ERP KomTec Pro`, descricao: textoCurto(a.passos.join(' ')), artigo: true,
        corpo: `<main>${migalhas(cam)}<article><h1>${esc(a.titulo)}</h1><ol>${passos.map(x => `<li>${x.html}</li>`).join('')}</ol>`
          + ((g => g ? `<p><strong>Guia completo:</strong> <a href="/informacoes/${g.slug}">${esc(g.titulo)}</a></p>` : '')(guiaDaAjuda(a.id)))
          + `<p>Passo a passo do ERP KomTec Pro, sistema de gestão online com ${esc(c.label.toLowerCase())}. <a href="/">Conheça o sistema</a>.</p></article>${vejaTambem}</main>`,
        jsonLd: [{ '@context': 'https://schema.org', '@type': 'HowTo', name: a.titulo, inLanguage: 'pt-BR',
          step: passos.map((x, i) => ({ '@type': 'HowToStep', position: i + 1, text: x.texto })) }, breadcrumbLd(cam)] });
    }
  }
  return lista;
}

// A capa original não serve para prévia: WebP não aparece no WhatsApp do iPhone e os
// PNG/JPG têm vários MB (o WhatsApp ignora imagem grande). Usa a cópia 1200x630 em
// public/og/<nome>.jpg, se existir; senão cai na imagem padrão do site.
function imagemOg(publicDir: string, imagem?: string): string | null {
  if (!imagem) return null;
  const jpg = `/og/${path.basename(imagem).replace(/\.[^.]+$/, '')}.jpg`;
  return fs.existsSync(path.join(publicDir, jpg)) ? jpg : null;
}

const attr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function trocaMeta(html: string, chave: string, valor: string): string {
  const re = new RegExp(`(<meta\\s+(?:property|name)="${chave.replace(/:/g, '\\:')}"\\s+content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`seo-paginas: meta ${chave} não encontrada no index.html`);
  return html.replace(re, `$1${attr(valor)}$2`);
}

export function seoPaginas(): Plugin {
  let outDir = 'dist';
  let publicDir = 'public';
  return {
    name: 'komtec-seo-paginas',
    apply: 'build',
    configResolved(c) {
      outDir = path.resolve(c.root, c.build.outDir);
      publicDir = c.publicDir;
    },
    closeBundle() {
      const base = fs.readFileSync(path.join(outDir, 'index.html'), 'utf-8');
      const lista = paginas();
      for (const p of lista) {
        const url = SITE + p.rota;
        const img = imagemOg(publicDir, p.imagem);
        let html = base
          .replace(/<title>[^<]*<\/title>/, `<title>${attr(p.titulo)}</title>`)
          .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
          // FAQ e dados do software valem só para a home
          .replace(/\s*<!-- ── Dados estruturados[\s\S]*?<\/script>/, '');
        html = trocaMeta(html, 'description', p.descricao);
        html = trocaMeta(html, 'og:url', url);
        html = trocaMeta(html, 'og:title', p.titulo);
        html = trocaMeta(html, 'og:description', p.descricao);
        html = trocaMeta(html, 'twitter:title', p.titulo);
        html = trocaMeta(html, 'twitter:description', p.descricao);
        if (p.artigo) html = trocaMeta(html, 'og:type', 'article');
        if (img) {
          html = trocaMeta(html, 'og:image', SITE + img);
          html = trocaMeta(html, 'twitter:image', SITE + img);
        }
        if (p.corpo) {
          if (!html.includes('<div id="root"></div>')) throw new Error('seo-paginas: <div id="root"></div> não encontrado');
          html = html.replace('<div id="root"></div>', `<div id="root">${p.corpo}</div>`);
        }
        if (p.jsonLd?.length) {
          const ld = p.jsonLd.map(o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n    ');
          html = html.replace('</head>', `    ${ld}\n  </head>`);
        }
        const destino = path.join(outDir, `${p.rota.slice(1)}.html`);
        fs.mkdirSync(path.dirname(destino), { recursive: true });
        fs.writeFileSync(destino, html);
      }

      // Panfletos são peças de impressão, não conteúdo para busca.
      // <lastmod> de verdade: cada rota guarda o hash do conteúdo em sitemap-datas.json (versionado);
      // a data só muda quando o texto da página muda — o Google ignora lastmod que muda a cada build.
      const arqDatas = path.resolve(process.cwd(), 'sitemap-datas.json');
      let datas: Record<string, { hash: string; data: string }> = {};
      try { datas = JSON.parse(fs.readFileSync(arqDatas, 'utf8')); } catch { /* primeira vez */ }
      const hoje = new Date().toISOString().slice(0, 10);
      const doSitemap: Pagina[] = [{ rota: '/', titulo: 'home', descricao: '' },
        ...lista.filter(p => !p.rota.startsWith('/panfleto') && p.rota !== '/')];
      const novasDatas: typeof datas = {};
      for (const p of doSitemap) {
        const hash = crypto.createHash('sha1').update(`${p.titulo}\n${p.descricao}\n${p.corpo ?? ''}`).digest('hex').slice(0, 16);
        const antes = datas[p.rota];
        novasDatas[p.rota] = antes && antes.hash === hash ? antes : { hash, data: hoje };
      }
      fs.writeFileSync(arqDatas, JSON.stringify(novasDatas, null, 1) + '\n');
      const urls = doSitemap.map(p => SITE + p.rota);
      const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n'
        + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + doSitemap.map(p => `  <url><loc>${attr(SITE + p.rota)}</loc><lastmod>${novasDatas[p.rota].data}</lastmod></url>`).join('\n')
        + '\n</urlset>\n';
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap);
      console.log(`seo-paginas: ${lista.length} páginas com título e prévia próprios; sitemap com ${urls.length} endereços`);
    },
  };
}
