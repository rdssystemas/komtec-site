import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { origemVisita } from '../lib/origemVisita';

const API_URL = (import.meta.env.VITE_API_URL as string | undefined) ?? 'https://api.erpkomtec.com.br';

/** Newsletter do rodapé (15/12/2026): só o e-mail, gravado no ERP (public.site_newsletter). */
export function NewsletterRodape() {
  const [email, setEmail] = useState('');
  const [estado, setEstado] = useState<'livre' | 'enviando' | 'ok' | 'ja' | 'erro'>('livre');
  const [erro, setErro] = useState('');

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (estado === 'enviando') return;
    setEstado('enviando');
    setErro('');
    try {
      const r = await fetch(`${API_URL}/api/v1/public/site/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), origem: origemVisita() }),
      });
      const corpo = await r.json().catch(() => ({}));
      if (r.ok) { setEstado(corpo.resultado === 'JA_INSCRITO' ? 'ja' : 'ok'); return; }
      setErro(r.status === 400 ? 'Confira o e-mail digitado.' : 'Muitas tentativas. Tente de novo mais tarde.');
      setEstado('erro');
    } catch {
      setErro('Não foi possível enviar agora. Tente de novo em instantes.');
      setEstado('erro');
    }
  };

  if (estado === 'ok' || estado === 'ja') {
    return (
      <div className="flex items-start gap-2 rounded-xl bg-green-50 border border-green-100 px-4 py-3 text-sm text-green-800">
        <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
        <span>{estado === 'ok' ? 'Pronto! Você vai receber nossas dicas e novidades.' : 'Este e-mail já está inscrito. Obrigado!'}</span>
      </div>
    );
  }

  return (
    <form onSubmit={enviar} className="space-y-2">
      <p className="text-sm">Receba dicas do sistema e novidades da legislação no seu e-mail.</p>
      <div className="flex rounded-xl border border-gray-200 bg-white focus-within:border-orange-400 overflow-hidden">
        <label htmlFor="newsletter-email" className="sr-only">Seu e-mail</label>
        <input
          id="newsletter-email"
          type="email"
          required
          maxLength={160}
          autoComplete="email"
          placeholder="seu@email.com.br"
          value={email}
          onChange={e => { setEmail(e.target.value); if (estado === 'erro') setEstado('livre'); }}
          className="min-w-0 flex-1 px-3 py-2.5 text-sm text-gray-900 outline-none bg-transparent"
        />
        <button
          type="submit"
          disabled={estado === 'enviando'}
          aria-label="Inscrever"
          className="flex items-center gap-1.5 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white text-sm font-semibold px-4 transition-colors"
        >
          <Send className="w-4 h-4" /> <span className="hidden sm:inline">Inscrever</span>
        </button>
      </div>
      {estado === 'erro' && <p className="text-xs text-red-600">{erro}</p>}
      <p className="text-[11px] text-gray-400 leading-snug">
        Usamos seu e-mail só para enviar a newsletter. Você pode sair quando quiser.{' '}
        <a href="/privacidade" className="underline hover:text-orange-600">Privacidade</a>
      </p>
    </form>
  );
}
