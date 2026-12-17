// Tipos compartilhados (apenas tipos: nada aqui vai para o bundle do navegador)

export type GitHubUser = {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  followers: number;
  public_repos: number;
};

export type GitHubRepo = {
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  fork: boolean;
};

export type GitHubEvento = {
  type: string;
  created_at: string;
};

export type Metricas = {
  perfil: {
    login: string;
    nome: string;
    avatar: string;
    bio: string | null;
    url: string;
    seguidores: number;
    reposPublicos: number;
  };
  estrelas: number;
  linguagens: { nome: string; repos: number; percentual: number }[];
  destaque: {
    nome: string;
    descricao: string | null;
    url: string;
    estrelas: number;
    linguagem: string | null;
  } | null;
  ritmo: {
    totalEventos: number;
    diaSemana: string | null;
    faixa: string | null;
    porDia: number[];
    porFaixa: number[];
  };
  geradoEm: string;
};

export type WrappedRow = {
  id: string;
  username: string;
  year: number;
  data: Metricas;
  views: number;
  created_at: string;
  updated_at: string;
};

export type Contagem = { fogo: number; palmas: number; uau: number };
export type TipoReacao = keyof Contagem;

export type RankingItem = {
  id: string;
  username: string;
  year: number;
  views: number;
  nome: string | null;
  avatar: string | null;
  reacoes: number;
};

export type EstadoGerar = { erro?: string; usuario?: string };
export type EstadoReacao = { ok?: boolean; erro?: string };
