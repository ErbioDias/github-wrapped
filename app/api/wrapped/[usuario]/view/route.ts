import { supabase } from "@/lib/supabase";
import { USUARIO_RE } from "@/lib/validacao";
import { getWrapped } from "@/lib/wrapped";

// Recurso 10: POST /api/wrapped/[usuario]/view registra uma visualização.
// O incremento é feito no banco pela função increment_views (sem condição de corrida).
export async function POST(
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

  const { error } = await supabase().rpc("increment_views", { w: wrapped.id });
  if (error) {
    return Response.json({ erro: "Falha ao registrar a visualização." }, { status: 500 });
  }

  return Response.json({ ok: true });
}
