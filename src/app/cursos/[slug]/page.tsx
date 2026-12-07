import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsappFloatingButton } from "@/components/WhatsappFloatingButton";
import { BotaoCondicoes, CapaCurso, CartaoPequeno } from "@/components/CursosSection";
import { Container } from "@/components/shared";
import { AUTOR, CURSOS, CURSOS_ORDENADOS, GARANTIA_DIAS, NOME_CATEGORIA, cursoPorSlug } from "@/lib/cursos";


export function generateStaticParams() {
  return CURSOS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const curso = cursoPorSlug(slug);
  if (!curso) return {};
  return {
    title: `${curso.tituloCurto}: curso do Eng. Diógenes Suhett`,
    description: curso.chamada,
    openGraph: {
      title: curso.titulo,
      description: curso.chamada,
      images: [{ url: curso.capa }],
    },
  };
}

export default async function PaginaCurso({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const curso = cursoPorSlug(slug);
  if (!curso) notFound();

  const outros = CURSOS_ORDENADOS.filter((c) => c.slug !== curso.slug).slice(0, 4);

  return (
    <main className="min-h-screen bg-white text-tinta">
      <Navbar />

      <section className="bg-obra pt-32 pb-16 text-white sm:pt-36 sm:pb-20">
        <Container>
          <nav aria-label="Caminho" className="mb-8 text-base text-slate-300">
            <Link href="/#cursos" className="underline decoration-white/40 underline-offset-4 hover:text-white">
              Cursos
            </Link>
            <span className="mx-2" aria-hidden>/</span>
            <span>{curso.tituloCurto}</span>
          </nav>

          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
            <CapaCurso curso={curso} sizes="(min-width: 1024px) 480px, 100vw" className="aspect-square rounded-3xl" />
            <div className="space-y-6">
              <p className="text-base font-semibold text-orange-300">{NOME_CATEGORIA[curso.categoria]} on-line</p>
              <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">{curso.titulo}</h1>
              <p className="max-w-[60ch] text-xl leading-relaxed text-slate-200">{curso.chamada}</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {curso.ficha.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-base text-slate-100">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-orange-300" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <BotaoCondicoes curso={curso} />
                <p className="text-base text-slate-300">Pagamento seguro pela Hotmart</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div className="space-y-10">
            <div className="space-y-4">
              <h2 className="text-2xl font-extrabold sm:text-3xl">Sobre o curso</h2>
              {curso.sobre.map((p) => (
                <p key={p} className="max-w-[68ch] text-lg leading-relaxed text-slate-700">
                  {p}
                </p>
              ))}
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-extrabold sm:text-3xl">
                {curso.categoria === "material" ? "O que você recebe" : "O que você aprende"}
              </h2>
              <ul className="space-y-3">
                {curso.itens.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-lg leading-relaxed text-slate-800">
                    <Check className="mt-1.5 h-5 w-5 shrink-0 text-laranja" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl font-extrabold sm:text-3xl">Para quem é</h2>
              <p className="max-w-[68ch] text-lg leading-relaxed text-slate-700">{curso.paraQuem}</p>
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
            <div className="space-y-4 rounded-3xl bg-concreto p-7">
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full">
                  <Image
                    src="/assets/institutional/diogenes-suhett-oficial.jpg"
                    alt="Eng. Diógenes Suhett"
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Professor</p>
                  <p className="text-lg font-bold">{AUTOR.nome}</p>
                </div>
              </div>
              <p className="text-base leading-relaxed text-slate-700">{AUTOR.bio}</p>
            </div>

            <div className="space-y-4 rounded-3xl border-2 border-obra p-7">
              <p className="flex items-start gap-2.5 text-base leading-relaxed text-slate-700">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden />
                Garantia de {GARANTIA_DIAS} dias. Se não gostar, peça o reembolso pela Hotmart.
              </p>
              <BotaoCondicoes curso={curso} className="w-full" />
            </div>
          </aside>
        </Container>
      </section>

      <section className="bg-concreto py-16 sm:py-20">
        <Container className="space-y-8">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Outros cursos</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {outros.map((c) => (
              <CartaoPequeno key={c.slug} curso={c} />
            ))}
          </div>
        </Container>
      </section>

      <Footer />
      <WhatsappFloatingButton />
    </main>
  );
}
