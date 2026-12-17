import type { GitHubEvento, GitHubRepo, GitHubUser, Metricas } from "./tipos";

const DIAS = [
  "domingo",
  "segunda-feira",
  "terça-feira",
  "quarta-feira",
  "quinta-feira",
  "sexta-feira",
  "sábado",
];

const FAIXAS = [
  "madrugada (0h às 6h)",
  "manhã (6h às 12h)",
  "tarde (12h às 18h)",
  "noite (18h às 24h)",
];

const MAPA_DIA: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

// Horário de Brasília (o GitHub devolve datas em UTC)
const formatador = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Sao_Paulo",
  weekday: "short",
  hour: "2-digit",
  hourCycle: "h23",
});

function indiceDoMaior(valores: number[]): number {
  let melhor = 0;
  valores.forEach((v, i) => {
    if (v > valores[melhor]) melhor = i;
  });
  return melhor;
}

export function calcularMetricas(
  perfil: GitHubUser,
  repos: GitHubRepo[],
  eventos: GitHubEvento[],
): Metricas {
  // Forks não contam: estrelas e linguagens são do que a pessoa criou.
  const proprios = repos.filter((r) => !r.fork);

  const estrelas = proprios.reduce((soma, r) => soma + r.stargazers_count, 0);

  // Linguagem principal de cada repositório
  const contagem = new Map<string, number>();
  for (const r of proprios) {
    if (r.language) contagem.set(r.language, (contagem.get(r.language) ?? 0) + 1);
  }
  const totalComLinguagem = [...contagem.values()].reduce((a, b) => a + b, 0);
  const linguagens = [...contagem.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([nome, qtd]) => ({
      nome,
      repos: qtd,
      percentual: totalComLinguagem ? Math.round((qtd / totalComLinguagem) * 100) : 0,
    }));

  // Repositório com mais estrelas
  const topo = [...proprios].sort((a, b) => b.stargazers_count - a.stargazers_count)[0];
  const destaque = topo
    ? {
        nome: topo.name,
        descricao: topo.description,
        url: topo.html_url,
        estrelas: topo.stargazers_count,
        linguagem: topo.language,
      }
    : null;

  // Ritmo: dia da semana e faixa de horário
  const porDia = new Array<number>(7).fill(0);
  const porFaixa = new Array<number>(4).fill(0);
  for (const e of eventos) {
    const partes = formatador.formatToParts(new Date(e.created_at));
    const dia = MAPA_DIA[partes.find((p) => p.type === "weekday")?.value ?? ""];
    const hora = Number(partes.find((p) => p.type === "hour")?.value ?? "0");
    if (dia === undefined) continue;
    porDia[dia]++;
    porFaixa[Math.min(3, Math.floor(hora / 6))]++;
  }

  return {
    perfil: {
      login: perfil.login,
      nome: perfil.name || perfil.login,
      avatar: perfil.avatar_url,
      bio: perfil.bio,
      url: perfil.html_url,
      seguidores: perfil.followers,
      reposPublicos: perfil.public_repos,
    },
    estrelas,
    linguagens,
    destaque,
    ritmo: {
      totalEventos: eventos.length,
      diaSemana: eventos.length ? DIAS[indiceDoMaior(porDia)] : null,
      faixa: eventos.length ? FAIXAS[indiceDoMaior(porFaixa)] : null,
      porDia,
      porFaixa,
    },
    geradoEm: new Date().toISOString(),
  };
}
