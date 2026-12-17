import { notFound } from "next/navigation";
import {
  TelaDestaque,
  TelaLinguagens,
  TelaNumeros,
  TelaRitmo,
  TelaResumo,
} from "@/components/Telas";
import { ehTela } from "@/lib/telas";
import { USUARIO_RE } from "@/lib/validacao";
import { getReacoes, getWrapped } from "@/lib/wrapped";

// Server Component: lê o Wrapped do banco (já calculado) e renderiza a tela pedida.
// O loading.tsx do segmento cobre a espera.
export default async function Tela({
  params,
}: {
  params: Promise<{ usuario: string; tela: string }>;
}) {
  const { usuario, tela } = await params;
  if (!ehTela(tela) || !USUARIO_RE.test(usuario)) notFound();

  const u = usuario.toLowerCase();
  const wrapped = await getWrapped(u);
  if (!wrapped) notFound();

  switch (tela) {
    case "numeros":
      return <TelaNumeros w={wrapped} />;
    case "linguagens":
      return <TelaLinguagens w={wrapped} />;
    case "destaque":
      return <TelaDestaque w={wrapped} />;
    case "ritmo":
      return <TelaRitmo w={wrapped} />;
    case "resumo": {
      const reacoes = await getReacoes(wrapped.id, wrapped.username);
      return <TelaResumo w={wrapped} reacoes={reacoes} />;
    }
  }
}
