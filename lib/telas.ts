// Constantes das telas da retrospectiva (usadas no servidor e no player)

export const TELAS = ["numeros", "linguagens", "destaque", "ritmo", "resumo"] as const;
export type Tela = (typeof TELAS)[number];

export const TITULOS: Record<Tela, string> = {
  numeros: "Números do ano",
  linguagens: "Linguagens",
  destaque: "Repositório destaque",
  ritmo: "Ritmo",
  resumo: "Resumo",
};

// [N] segundos do avanço automático
export const DURACAO_SEGUNDOS = 7;

export function ehTela(valor: string): valor is Tela {
  return (TELAS as readonly string[]).includes(valor);
}
