"use client";

import Link from "next/link";
import React from "react";
import Image from "next/image";
import { StoreBadges } from "./StoreBadges";
import { ShieldCheck, Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { LINK_ADMIN, WHATSAPP_NUMERO, linkWhatsApp } from "./shared";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-obra-fundo text-white pt-20 pb-12 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-obra-linha">
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-6">
            {/* Logo em cartão claro: as letras escuras somem no fundo do rodapé */}
            <div className="inline-flex rounded-xl bg-white px-4 py-3 shadow-sm">
              <div className="relative h-12 w-44">
                <Image
                  src="/brand/logo.png"
                  alt="BSB Engenharia Condominial"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Vistorias, laudos, fiscalização de obras e manutenção predial pelas normas
              da ABNT, para síndicos, conselheiros e moradores do Distrito Federal.
            </p>
            <div className="pt-1">
              <StoreBadges />
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-4 text-sm">
            <h4 className="font-bold text-white text-base">Plataforma</h4>
            <ul className="space-y-3 text-slate-400 font-medium">
              <li>
                <Link
 href="/#recursos" className="hover:text-orange-400 transition-colors">
                  O aplicativo
                </Link>
              </li>
              <li>
                <Link
 href="/#normas" className="hover:text-orange-400 transition-colors">
                  Normas e laudos
                </Link>
              </li>
              <li>
                <Link
 href="/#comparativo" className="hover:text-orange-400 transition-colors">
                  Antes e depois do SGP
                </Link>
              </li>
              <li>
                <Link
 href="/#cursos" className="hover:text-orange-400 transition-colors">
                  Cursos
                </Link>
              </li>
              <li>
                <Link
 href="/#faq" className="hover:text-orange-400 transition-colors">
                  Dúvidas
                </Link>
              </li>
              <li>
                <a
                  href={LINK_ADMIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-400 hover:text-orange-300 font-bold flex items-center gap-1"
                >
                  Portal do síndico
                </a>
              </li>
            </ul>
          </div>

          {/* Contato e endereco */}
          <div className="lg:col-span-4 space-y-4 text-sm text-slate-400">
            <h4 className="font-bold text-white text-base">BSB Engenharia Condominial</h4>
            <div className="space-y-3">
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-orange-400 shrink-0 mt-0.5" />
                <span>Setor Central C 1, 1/12 - Sala 429, Taguatinga Centro, Brasília - DF</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-orange-400 shrink-0" />
                <span>(61) 99698-9009</span>
              </p>
              <p className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 text-emerald-400 shrink-0" />
                <a
                  href={linkWhatsApp("footer")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Atendimento pelo WhatsApp
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Empresa registrada no CREA-DF</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {currentYear} BSB Engenharia Condominial. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <Link
 href="/privacidade" className="hover:text-slate-400">
              Política de privacidade
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
