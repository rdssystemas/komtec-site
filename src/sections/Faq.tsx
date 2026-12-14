import { useLayoutEffect, useRef, useState } from 'react';
import { RotateCw, Undo2 } from 'lucide-react';
import type { FaqContent } from '../data/defaultContent';

/*
 * Perguntas frequentes em cards que viram (14/12/2026, pedido do Roberson: as perguntas estavam pequenas na página).
 * Frente: número e pergunta em letra grande. Ao clicar, o card gira (3D) e mostra a resposta, crescendo até a altura
 * que ela precisa. Quem pede menos animação no sistema vê a troca sem o giro.
 */
function CardPergunta({ pergunta, resposta }: { pergunta: string; resposta: string }) {
  const [virado, setVirado] = useState(false);
  const frente = useRef<HTMLDivElement>(null);
  const verso = useRef<HTMLDivElement>(null);
  const [alturas, setAlturas] = useState<[number, number]>([0, 0]);

  useLayoutEffect(() => {
    const medir = () => setAlturas([frente.current?.offsetHeight ?? 0, verso.current?.offsetHeight ?? 0]);
    medir();
    const ro = new ResizeObserver(medir);
    if (frente.current) ro.observe(frente.current);
    if (verso.current) ro.observe(verso.current);
    return () => ro.disconnect();
  }, []);

  const altura = virado ? alturas[1] : alturas[0];

  return (
    <div className="[perspective:1600px]">
      <button
        type="button"
        onClick={() => setVirado(v => !v)}
        aria-expanded={virado}
        className="relative block w-full text-left transition-[height] duration-500 ease-out motion-reduce:transition-none"
        style={{ height: altura || undefined }}
      >
        <div
          className="absolute inset-x-0 top-0 transition-transform duration-700 ease-out [transform-style:preserve-3d] motion-reduce:transition-none"
          style={{ transform: virado ? 'rotateY(180deg)' : 'none' }}
        >
          {/* frente */}
          <div
            ref={frente}
            className="[backface-visibility:hidden] bg-white border border-gray-200 rounded-2xl p-6 md:p-7 shadow-sm hover:shadow-md hover:border-orange-200 transition-shadow"
          >
            <p className="text-lg md:text-xl font-semibold text-gray-900 leading-snug">{pergunta}</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-orange-600">
              <RotateCw className="w-4 h-4" /> Ver a resposta
            </span>
          </div>
          {/* verso */}
          <div
            ref={verso}
            className="absolute inset-x-0 top-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl p-6 md:p-7 shadow-lg text-white"
            style={{ background: 'linear-gradient(135deg, #ea580c 0%, #9a3412 100%)' }}
          >
            <p className="text-base md:text-lg font-semibold leading-snug text-white/95">{pergunta}</p>
            <p className="mt-3 text-base md:text-[17px] leading-relaxed text-orange-50">{resposta}</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-orange-100">
              <Undo2 className="w-4 h-4" /> Voltar à pergunta
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}

export function Faq({ content }: { content: FaqContent }) {
  return (
    <section id="faq" className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="max-w-2xl mb-12 md:mb-14">
          <span className="inline-flex items-center gap-2 text-orange-600 text-xs font-bold uppercase tracking-[0.2em]">
            <span className="w-8 h-px bg-orange-500" /> Perguntas frequentes
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 leading-tight">{content.titulo}</h2>
          <p className="text-gray-500 mt-4 text-base md:text-lg">{content.subtitulo} Clique numa pergunta para ver a resposta.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
          {content.items.map((item, i) => (
            <CardPergunta key={i} pergunta={item.pergunta} resposta={item.resposta} />
          ))}
        </div>
      </div>
    </section>
  );
}
