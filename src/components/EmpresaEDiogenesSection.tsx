"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Award, BookOpen, CheckCircle2, Compass, GraduationCap, ShieldCheck, Sparkles, Building2, Users } from "lucide-react";
import { Container, Kicker, Botao, LINK_SITE_INSTITUCIONAL, LINK_CURSO_SINDICO, linkWhatsApp } from "./shared";
import { Revelar } from "./animacoes";

export function EmpresaEDiogenesSection() {
  return (
    <section id="sobre" className="relative overflow-hidden bg-obra py-24 sm:py-32 text-white">
      {/* Background blueprint subtle pattern */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />

      {/* Decorative gradient glow */}
      <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-[#F0582C]/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />

      <Container className="relative z-10 space-y-24">
        {/* PARTE 1: A BSB ENGENHARIA CONDOMINIAL */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-6">
            <Revelar>
              <Kicker claro>BSB Engenharia Condominial, desde 2014</Kicker>
            </Revelar>

            <Revelar>
              <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
                Mais de dez anos cuidando de prédios em Brasília.
              </h2>
            </Revelar>

            <Revelar atraso={0.1}>
              <p className="text-lg leading-relaxed text-slate-200">
                A <strong className="text-white">BSB Engenharia</strong> faz vistorias, laudos, fiscalização de obras e planos de manutenção para condomínios residenciais e comerciais. O SGP reúne no celular do síndico as mesmas rotinas que a equipe usa nos prédios atendidos.
              </p>
            </Revelar>

            {/* Credenciais e Números */}
            <Revelar atraso={0.2}>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-obra-linha">
                <div className="p-3 rounded-2xl bg-obra-fundo/60 border border-obra-linha">
                  <div className="text-2xl font-black text-[#F0582C]">+150.000 m²</div>
                  <div className="text-sm text-slate-300 mt-0.5">de área fiscalizada</div>
                </div>
                <div className="p-3 rounded-2xl bg-obra-fundo/60 border border-obra-linha">
                  <div className="text-2xl font-black text-white">ART</div>
                  <div className="text-sm text-slate-300 mt-0.5">em todos os laudos</div>
                </div>
                <div className="p-3 rounded-2xl bg-obra-fundo/60 border border-obra-linha col-span-2 sm:col-span-1">
                  <div className="text-2xl font-black text-orange-300">Desde 2014</div>
                  <div className="text-sm text-slate-300 mt-0.5">no Distrito Federal</div>
                </div>
              </div>
            </Revelar>

            {/* Botões de Ação */}
            <Revelar atraso={0.3}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={LINK_SITE_INSTITUCIONAL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#F0582C] to-[#e0451a] px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-orange-950/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  Site da BSB Engenharia
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href={linkWhatsApp("sobre-empresa")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-obra-linha bg-obra-fundo/60 px-6 py-3.5 text-base font-bold text-slate-200 hover:bg-slate-700 hover:text-white transition-all"
                >
                  Falar com um engenheiro
                </a>
              </div>
            </Revelar>
          </div>

          {/* Card Visual BSB Engenharia */}
          <div className="lg:col-span-5">
            <Revelar>
              <div className="relative rounded-3xl border border-slate-700/80 bg-gradient-to-br from-obra-linha/60 to-obra-fundo p-8 shadow-2xl overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-10">
                  <Building2 className="w-36 h-36 text-white" />
                </div>

                <div className="relative z-10 space-y-6">
                  <div className="inline-flex items-center gap-2 rounded-full bg-orange-500/10 border border-orange-500/20 px-3.5 py-1 text-xs font-semibold text-orange-400">
                    <ShieldCheck className="h-4 w-4" /> Equipe técnica
                  </div>

                  <h3 className="text-2xl font-bold text-white">
                    Equipe própria
                  </h3>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    Engenharia civil, elétrica, segurança do trabalho, perícias e manutenção predial.
                  </p>

                  <ul className="space-y-3 pt-2 text-sm text-slate-200">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#F0582C] shrink-0" />
                      <span>Fiscalização de reformas e obras</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#F0582C] shrink-0" />
                      <span>Inspeção predial e laudos periciais</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#F0582C] shrink-0" />
                      <span>Recuperação estrutural e impermeabilização</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#F0582C] shrink-0" />
                      <span>Auditoria para prestação de contas</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Revelar>
          </div>
        </div>

        {/* DIVISOR DE ALTO PADRÃO */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-700 to-transparent" />

        {/* PARTE 2: o criador, Eng. Diogenes Suhett */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Foto Oficial Imponente do Diógenes */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <Revelar>
              <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border-2 border-slate-700 bg-slate-800 shadow-2xl group">
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src="/assets/institutional/diogenes-suhett-oficial.jpg"
                    alt="Eng. Diógenes Suhett - Fundador da BSB Engenharia e Criador do Método SGP"
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 450px"
                    priority
                  />
                  {/* Subtle vignette shadow gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-obra-fundo via-transparent to-transparent opacity-80" />
                  
                  {/* Badge flutuante sobre a foto */}
                  <div className="absolute bottom-5 inset-x-5 p-4 rounded-2xl bg-obra-fundo/90 backdrop-blur-md border border-obra-linha">
                    <p className="text-sm text-orange-300 font-semibold">
                      Engenheiro, autor e professor
                    </p>
                    <p className="text-base font-extrabold text-white mt-0.5">
                      Eng. Diógenes Suhett
                    </p>
                    <p className="text-xs text-slate-400">
                      Criador do Método SGP
                    </p>
                  </div>
                </div>
              </div>
            </Revelar>
          </div>

          {/* Conteúdo sobre o Autor, Mentorias, Palestras e Livro */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <Revelar>
              <Kicker claro>Quem criou o método</Kicker>
            </Revelar>

            <Revelar>
              <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
                Eng. Diógenes Suhett
              </h2>
            </Revelar>

            <Revelar atraso={0.1}>
              <p className="text-lg leading-relaxed text-slate-200">
                Engenheiro civil e escritor, especializado em Engenharia Condominial. Atua em obras, perícias, inspeções prediais e gestão preventiva, e desde 2014 orienta síndicos a proteger o patrimônio do condomínio. Já são mais de 3 mil alunos e participantes de palestras. Criou o Método Síndico Gestor de Patrimônio, que deu origem a este aplicativo.
              </p>
            </Revelar>

            {/* Destaques do criador */}
            <Revelar atraso={0.2}>
              <div className="grid gap-4 sm:grid-cols-2 pt-2">
                <div className="flex items-start gap-3.5 rounded-2xl bg-obra-fundo/60 border border-obra-linha p-4">
                  <BookOpen className="h-6 w-6 text-[#F0582C] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-white text-base">Autor do livro</h4>
                    <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                      Engenharia Condominial: como fiscalizar as obras do seu condomínio mesmo sem ser engenheiro.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl bg-obra-fundo/60 border border-obra-linha p-4">
                  <GraduationCap className="h-6 w-6 text-orange-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-white text-base">Formação e mentoria</h4>
                    <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                      Cursos on-line para síndicos, com certificado reconhecido pelo MEC no Método SGP.
                    </p>
                  </div>
                </div>
              </div>
            </Revelar>

            {/* Botões do Diógenes */}
            <Revelar atraso={0.3}>
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <a
                  href={LINK_CURSO_SINDICO}
                  className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-base font-bold text-slate-900 shadow-md hover:bg-slate-100 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  Ver os cursos
                  <ArrowUpRight className="h-4 w-4 text-[#F0582C]" />
                </a>

                <a
                  href={linkWhatsApp("palestras-mentorias")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-obra-linha bg-obra-fundo/60 px-6 py-3.5 text-base font-bold text-slate-200 hover:bg-slate-700 hover:text-white transition-all"
                >
                  Convidar para palestra
                </a>
              </div>
            </Revelar>
          </div>
        </div>
      </Container>
    </section>
  );
}
