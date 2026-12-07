import Image from "next/image";
import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";
import { CURSOS_ORDENADOS, GARANTIA_DIAS, NOME_CATEGORIA, type Curso } from "@/lib/cursos";
import { Container } from "./shared";

const principal = CURSOS_ORDENADOS.find((c) => c.destaque)!;
const formacoes = CURSOS_ORDENADOS.filter((c) => !c.destaque && (c.categoria === "formacao" || c.categoria === "curso"));
const avulsos = CURSOS_ORDENADOS.filter((c) => c.categoria === "aula" || c.categoria === "material");

/** Botao "Ver condições": abre o pagamento do curso na Hotmart. */
export function BotaoCondicoes({ curso, claro = false, className = "" }: { curso: Curso; claro?: boolean; className?: string }) {
  return (
    <a
      href={curso.checkout}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-[52px] items-center justify-center rounded-xl px-6 text-base font-bold transition-colors ${
        claro
          ? "bg-white text-obra hover:bg-concreto"
          : "bg-laranja text-white hover:bg-laranja-escuro"
      } ${className}`}
    >
      Ver condições e comprar
    </a>
  );
}

export function CapaCurso({ curso, className = "", sizes }: { curso: Curso; className?: string; sizes: string }) {
  return (
    <div className={`relative overflow-hidden bg-obra ${className}`}>
      <Image
        src={curso.capa}
        alt={`Capa do curso ${curso.titulo}`}
        fill
        sizes={sizes}
        className="object-cover"
      />
    </div>
  );
}

function Destaque() {
  const c = principal;
  return (
    <article className="grid overflow-hidden rounded-3xl bg-obra text-white lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <CapaCurso curso={c} sizes="(min-width: 1024px) 500px, 100vw" className="aspect-square lg:aspect-auto lg:min-h-full" />
      <div className="flex flex-col gap-6 p-7 sm:p-10 lg:p-12">
        <p className="text-base font-semibold text-orange-300">Curso principal</p>
        <h3 className="text-3xl font-extrabold leading-tight sm:text-4xl">{c.titulo}</h3>
        <p className="max-w-[60ch] text-lg leading-relaxed text-slate-200">{c.chamada}</p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {c.ficha.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-base text-slate-100">
              <Check className="mt-1 h-5 w-5 shrink-0 text-orange-300" aria-hidden />
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-col gap-3 pt-2 sm:flex-row">
          <BotaoCondicoes curso={c} />
          <Link
            href={`/cursos/${c.slug}`}
            className="inline-flex min-h-[52px] items-center justify-center rounded-xl border-2 border-white/40 px-6 text-base font-bold text-white transition-colors hover:border-white hover:bg-white/10"
          >
            Ver o que você aprende
          </Link>
        </div>
      </div>
    </article>
  );
}

function CartaoMedio({ curso }: { curso: Curso }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white sm:flex-row">
      <CapaCurso curso={curso} sizes="(min-width: 640px) 220px, 100vw" className="aspect-square sm:aspect-auto sm:w-[220px] sm:shrink-0" />
      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="text-sm font-semibold text-laranja-texto">{NOME_CATEGORIA[curso.categoria]}</p>
        <h3 className="text-xl font-extrabold leading-snug text-tinta">{curso.titulo}</h3>
        <p className="text-base leading-relaxed text-slate-600">{curso.chamada}</p>
        <Link
          href={`/cursos/${curso.slug}`}
          className="mt-auto inline-flex min-h-[48px] items-center self-start rounded-xl bg-obra px-5 text-base font-bold text-white transition-colors hover:bg-obra-fundo"
        >
          Ver detalhes
        </Link>
      </div>
    </article>
  );
}

export function CartaoPequeno({ curso }: { curso: Curso }) {
  return (
    <Link
      href={`/cursos/${curso.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-laranja"
    >
      <CapaCurso curso={curso} sizes="(min-width: 1024px) 240px, 50vw" className="aspect-square" />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="text-sm font-semibold text-laranja-texto">{NOME_CATEGORIA[curso.categoria]}</p>
        <h3 className="text-lg font-bold leading-snug text-tinta">{curso.tituloCurto}</h3>
        <p className="text-[0.95rem] leading-relaxed text-slate-600">{curso.chamada}</p>
        <span className="mt-auto pt-2 text-base font-bold text-obra underline decoration-laranja decoration-2 underline-offset-4 group-hover:text-laranja-texto">
          Ver detalhes
        </span>
      </div>
    </Link>
  );
}

export function CursosSection() {
  return (
    <section id="cursos" className="scroll-mt-24 bg-concreto py-20 sm:py-28">
      <Container className="space-y-10">
        <div className="max-w-3xl space-y-4">
          <h2 className="text-3xl font-extrabold leading-tight text-tinta sm:text-5xl">
            Cursos do Eng. Diógenes Suhett
          </h2>
          <p className="text-lg leading-relaxed text-slate-700">
            O mesmo conteúdo que está por trás do SGP, ensinado por quem criou o método. Todos os cursos são on-line,
            com acesso pela Hotmart e garantia de {GARANTIA_DIAS} dias.
          </p>
        </div>

        <Destaque />

        <div className="grid gap-6 lg:grid-cols-2">
          {formacoes.map((c) => (
            <CartaoMedio key={c.slug} curso={c} />
          ))}
        </div>

        <div className="space-y-5">
          <h3 className="text-2xl font-extrabold text-tinta">Aulas e materiais avulsos</h3>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {avulsos.map((c) => (
              <CartaoPequeno key={c.slug} curso={c} />
            ))}
          </div>
        </div>

        <p className="flex items-start gap-2.5 text-base text-slate-700">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden />
          O pagamento é feito na Hotmart, que libera o acesso no e-mail da compra. Se não gostar, você pede o dinheiro de
          volta em até {GARANTIA_DIAS} dias.
        </p>
      </Container>
    </section>
  );
}
