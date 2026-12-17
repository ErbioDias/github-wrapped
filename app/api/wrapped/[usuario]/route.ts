import { USUARIO_RE } from "@/lib/validacao";
import { getWrapped } from "@/lib/wrapped";

// Recurso 10: GET /api/wrapped/[usuario] devolve o JSON salvo (404 se não existir).
export async function GET(
  _req: Request,
  ctx: { params: Promise<{ usuario: string }> },
) {
  const { usuario } = await ctx.params;

  if (!USUARIO_RE.test(usuario)) {
    return Response.json({ erro: "Usuário inválido." }, { status: 400 });
  }

  const wrapped = await getWrapped(usuario.toLowerCase());
  if (!wrapped) {
    return Response.json({ erro: "Wrapped não encontrado." }, { status: 404 });
  }

  return Response.json(wrapped);
}
