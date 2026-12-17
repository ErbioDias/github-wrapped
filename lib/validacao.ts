// Regra oficial de nomes de usuário do GitHub: letras, números e hífens (sem hífen no início/fim
// nem hífens seguidos), até 39 caracteres.
export const USUARIO_RE = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;

export const REACOES = ["fogo", "palmas", "uau"] as const;

export function limparUsuario(valor: FormDataEntryValue | null): string {
  return String(valor ?? "")
    .trim()
    .replace(/^@/, "");
}
