import { redirect } from "next/navigation";

// A vitrine completa fica na pagina inicial.
export default function Cursos() {
  redirect("/#cursos");
}
