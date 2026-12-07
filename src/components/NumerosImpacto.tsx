"use client";

import React from "react";
import { Contador, Revelar } from "./animacoes";

// Numeros publicados pelo Eng. Diogenes Suhett (bio da Hotmart e site do Metodo SGP).
const NUMEROS = [
  { alvo: 2014, prefixo: "", sufixo: "", rotulo: "ano em que começou a formar síndicos", semAnimar: true },
  { alvo: 3000, prefixo: "+", sufixo: "", rotulo: "alunos e participantes de palestras" },
  { alvo: 4800, prefixo: "", sufixo: " h", rotulo: "de fiscalização de obras" },
  { alvo: 12, prefixo: "R$ ", sufixo: " mi", rotulo: "em indenizações garantidas a condomínios" },
];

export function NumerosImpacto() {
  return (
    <section className="bg-obra py-14 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Revelar>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {NUMEROS.map((n) => (
              <div key={n.rotulo} className="space-y-2 border-l-2 border-laranja pl-4">
                <dt className="sr-only">{n.rotulo}</dt>
                <dd className="font-display text-3xl font-extrabold sm:text-5xl">
                  {n.semAnimar ? n.alvo : <Contador alvo={n.alvo} prefixo={n.prefixo} sufixo={n.sufixo} />}
                </dd>
                <dd className="text-base leading-snug text-slate-300">{n.rotulo}</dd>
              </div>
            ))}
          </dl>
        </Revelar>
      </div>
    </section>
  );
}
