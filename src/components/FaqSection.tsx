"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "O aplicativo funciona no iPhone e no Android?",
      a: "Sim. O SGP Condomínios está na App Store e no Google Play. O síndico também pode usar o portal no computador para cadastrar orçamentos, lançar contas e tirar relatórios em PDF e Excel.",
    },
    {
      q: "O que é a regra dos três orçamentos?",
      a: "Antes de aprovar uma obra ou contratação, o sistema pede três orçamentos de fornecedores diferentes, comparados lado a lado. Isso dá transparência ao conselho e à assembleia.",
    },
    {
      q: "Por que a NBR 5674 protege o síndico?",
      a: "O Código Civil (art. 1.348) torna o síndico responsável pela conservação das áreas comuns. A NBR 5674 diz como fazer a manutenção preventiva. No SGP, cada inspeção, laudo e serviço fica guardado com data, foto e ART, e isso serve de prova se alguém alegar omissão.",
    },
    {
      q: "Como coloco o meu condomínio no sistema?",
      a: "Fale com a equipe da BSB pelo WhatsApp. Nós cadastramos o prédio, montamos o plano de manutenção e liberamos o acesso do síndico, do conselho e dos moradores.",
    },
    {
      q: "Como compro um curso do Eng. Diógenes?",
      a: "Na página do curso, toque em Ver condições e comprar. O pagamento é feito na Hotmart, e o acesso chega no e-mail usado na compra.",
    },
    {
      q: "Os cursos têm garantia e certificado?",
      a: "Todos têm garantia de 7 dias: se não gostar, você pede o reembolso pela Hotmart. O Método SGP e a Formação + Mentoria têm certificado reconhecido pelo MEC.",
    },
  ];

  return (
    <section id="faq" className="py-24 sm:py-32 bg-slate-50 relative">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-tinta">
            Dúvidas frequentes
          </h2>
          <p className="text-slate-700 text-lg">
            Sobre o aplicativo, a BSB Engenharia e os cursos.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = openIdx === i;
            return (
              <div
                key={i}
                className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all shadow-xs"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  className="flex w-full items-center justify-between p-6 text-left font-bold text-slate-900 transition-colors hover:text-[#F0582C]"
                >
                  <span className="text-lg">{faq.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 text-slate-500 transition-transform duration-200 shrink-0 ${
                      isOpen ? "rotate-180 text-[#F0582C]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-4 text-base text-slate-700 leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

