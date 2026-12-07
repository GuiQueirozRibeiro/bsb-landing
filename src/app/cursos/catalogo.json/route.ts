import { AUTOR, CURSOS_ORDENADOS, GARANTIA_DIAS } from "@/lib/cursos";

// Catalogo lido pelo app SGP Sindico. Gerado no build a partir de src/lib/cursos.ts.

export function GET() {
  return Response.json({
    versao: 1,
    garantiaDias: GARANTIA_DIAS,
    autor: AUTOR,
    cursos: CURSOS_ORDENADOS.map((c) => ({
      ...c,
      pagina: `/cursos/${c.slug}`,
    })),
  });
}
