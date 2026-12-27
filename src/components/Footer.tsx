import { Mail } from 'lucide-react';
import { RedesSociais } from './RedesSociais';
import { NewsletterRodape } from './NewsletterRodape';

/*
 * Rodapé claro, com os links em colunas (14/12/2026, pedido do Roberson, no espírito do rodapé do Tron).
 * A coluna da direita tem a Newsletter (15/12/2026) e o contato.
 */
const COLUNAS: { titulo: string; links: [string, string][] }[] = [
  {
    titulo: 'KomTec',
    links: [
      ['Nossa História', '/nossa-historia'],
      ['Missão e Valores', '/nossa-historia#missao'],
      ['Portfólio', '/portfolio'],
      ['Planos', '/#planos'],
      ['Contato', '/#contato'],
      ['Política de Privacidade', '/privacidade'],
    ],
  },
  {
    titulo: 'Aprenda',
    links: [
      ['Central de Ajuda', '/ajuda'],
      ['Dicas e Novidades', '/dicas'],
      ['Central de Informações', '/informacoes'],
      ['Consulta de NCM na Reforma', '/reforma-tributaria/consulta-ncm'],
      ['Perguntas frequentes', '/#faq'],
      ['Diferenciais', '/#diferenciais'],
    ],
  },
  {
    titulo: 'Módulos',
    links: [
      ['Vendas e Orçamentos', '/#modulos'],
      ['Ordens de Serviço', '/#modulos'],
      ['Gestão de Equipamentos', '/#modulos'],
      ['NF-e e NFS-e', '/#modulos'],
      ['CT-e e MDF-e', '/#modulos'],
      ['Recursos Humanos e eSocial', '/#modulos'],
      ['Contabilidade', '/#modulos'],
      ['Financeiro e Boletos', '/#modulos'],
      ['Ver todos os módulos', '/#modulos'],
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 text-gray-500">
      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-14 md:pt-16">
        <div className="grid grid-cols-2 md:grid-cols-[1fr_1fr_1.4fr_1.3fr] gap-x-8 gap-y-10">
          {COLUNAS.map(c => (
            <nav key={c.titulo} aria-label={c.titulo}>
              <p className="text-gray-900 font-bold text-[15px] mb-4">
                <span className="border-b-2 border-orange-500 pb-1">{c.titulo}</span>
              </p>
              <ul className="space-y-2.5">
                {c.links.map(([nome, href]) => (
                  <li key={nome}>
                    <a href={href} className="text-sm hover:text-orange-600 transition-colors">{nome}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 md:col-span-1">
            <p className="text-gray-900 font-bold text-[15px] mb-4">
              <span className="border-b-2 border-orange-500 pb-1">Newsletter</span>
            </p>
            <NewsletterRodape />
            <p className="text-gray-900 font-bold text-[15px] mt-8 mb-4">
              <span className="border-b-2 border-orange-500 pb-1">Fale com a gente</span>
            </p>
            <a href="mailto:contato@erpkomtec.com.br" className="inline-flex items-center gap-2 text-sm hover:text-orange-600 transition-colors">
              <Mail className="w-4 h-4" /> contato@erpkomtec.com.br
            </a>
            <a
              href="/#planos"
              className="mt-5 flex items-center justify-center rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-5 py-3 transition-colors"
            >
              Falar com um especialista
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-100 py-6 flex flex-col md:flex-row items-center gap-5 md:gap-8">
          <a href="/" className="flex items-center gap-2 shrink-0">
            <img src="/logo.png" alt="ERP KomTec Pro" className="h-8 w-auto" />
            <span className="font-bold text-gray-900 text-base leading-none flex items-center gap-1">
              ERP <span className="text-orange-500">KomTec</span><span className="text-orange-400 text-xs font-semibold self-center">Pro</span>
            </span>
          </a>
          <RedesSociais className="text-gray-400 [&_a:hover]:text-orange-600" />
          <p className="md:ml-auto text-xs text-gray-400 text-center md:text-right">
            © {new Date().getFullYear()} ERP KomTec Pro · Sistema de Gestão Empresarial. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
