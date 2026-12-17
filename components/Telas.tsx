import Link from "next/link";
import { atualizarWrapped } from "@/lib/actions";
import { Reacoes } from "./Reacoes";
import type { Contagem, WrappedRow } from "@/lib/tipos";
import s from "@/app/estilos.module.css";

const numero = (n: number) => n.toLocaleString("pt-BR");

export function TelaNumeros({ w }: { w: WrappedRow }) {
  const m = w.data;
  return (
    <>
      <p className={s.rotulo}>Seus números em {w.year}</p>
      <div>
        <div className={s.gigante}>{numero(m.perfil.reposPublicos)}</div>
        <p className={s.texto}>repositórios públicos</p>
      </div>
      <div>
        <div className={s.gigante}>{numero(m.perfil.seguidores)}</div>
        <p className={s.texto}>seguidores</p>
      </div>
      <div>
        <div className={s.gigante}>{numero(m.estrelas)}</div>
        <p className={s.texto}>estrelas recebidas</p>
      </div>
      <p className={s.nota}>Estrelas somam só os repositórios próprios (forks não contam).</p>
    </>
  );
}

export function TelaLinguagens({ w }: { w: WrappedRow }) {
  const { linguagens } = w.data;
  return (
    <>
      <p className={s.rotulo}>Suas linguagens</p>
      {linguagens.length === 0 ? (
        <p className={s.texto}>Nenhum repositório com linguagem identificada.</p>
      ) : (
        <>
          <p className={s.texto}>
            Sua linguagem número 1 foi <strong>{linguagens[0].nome}</strong>.
          </p>
          {linguagens.map((l) => (
            <div key={l.nome} className={s.linhaLing}>
              <div className={s.linhaLingTopo}>
                <span>{l.nome}</span>
                <span>
                  {l.repos} {l.repos === 1 ? "repositório" : "repositórios"} · {l.percentual}%
                </span>
              </div>
              <div className={s.trilho}>
                <div className={s.nivel} style={{ width: `${l.percentual}%` }} />
              </div>
            </div>
          ))}
          <p className={s.nota}>Conta a linguagem principal de cada repositório.</p>
        </>
      )}
    </>
  );
}

export function TelaDestaque({ w }: { w: WrappedRow }) {
  const d = w.data.destaque;
  return (
    <>
      <p className={s.rotulo}>Repositório destaque</p>
      {!d ? (
        <p className={s.texto}>Ainda não há repositórios próprios para destacar.</p>
      ) : (
        <>
          <div className={s.nomeRepo}>{d.nome}</div>
          <div className={s.gigante}>⭐ {numero(d.estrelas)}</div>
          <p className={s.texto}>{d.descricao ?? "Sem descrição."}</p>
          {d.linguagem && <p className={s.nota}>Linguagem principal: {d.linguagem}</p>}
          <div>
            <a className={s.botaoSec} href={d.url} target="_blank" rel="noopener noreferrer">
              Abrir no GitHub ↗
            </a>
          </div>
        </>
      )}
    </>
  );
}

export function TelaRitmo({ w }: { w: WrappedRow }) {
  const r = w.data.ritmo;
  return (
    <>
      <p className={s.rotulo}>Seu ritmo</p>
      {r.totalEventos === 0 ? (
        <p className={s.texto}>Nenhuma atividade pública nos últimos 30 dias.</p>
      ) : (
        <>
          <div>
            <p className={s.texto}>Dia mais ativo</p>
            <div className={s.nomeRepo}>{r.diaSemana}</div>
          </div>
          <div>
            <p className={s.texto}>Faixa de horário mais ativa</p>
            <div className={s.nomeRepo}>{r.faixa}</div>
          </div>
          <p className={s.texto}>Base: {numero(r.totalEventos)} eventos públicos.</p>
        </>
      )}
      <p className={s.nota}>
        Atenção: a API de eventos do GitHub só devolve os últimos 30 dias (até 300 eventos), então
        esta tela não cobre o ano inteiro. Horários em Brasília.
      </p>
    </>
  );
}

export function TelaResumo({ w, reacoes }: { w: WrappedRow; reacoes: Contagem }) {
  const m = w.data;
  return (
    <>
      <p className={s.rotulo}>Resumo de @{m.perfil.login}</p>
      <div className={s.cartaoResumo}>
        <div className={s.linhaResumo}>
          <span>Repositórios</span>
          <span className={s.valorResumo}>{numero(m.perfil.reposPublicos)}</span>
        </div>
        <div className={s.linhaResumo}>
          <span>Seguidores</span>
          <span className={s.valorResumo}>{numero(m.perfil.seguidores)}</span>
        </div>
        <div className={s.linhaResumo}>
          <span>Estrelas</span>
          <span className={s.valorResumo}>{numero(m.estrelas)}</span>
        </div>
        <div className={s.linhaResumo}>
          <span>Linguagem nº 1</span>
          <span className={s.valorResumo}>{m.linguagens[0]?.nome ?? "—"}</span>
        </div>
        <div className={s.linhaResumo}>
          <span>Destaque</span>
          <span className={s.valorResumo}>{m.destaque?.nome ?? "—"}</span>
        </div>
        <div className={s.linhaResumo}>
          <span>Mais ativo</span>
          <span className={s.valorResumo}>
            {m.ritmo.diaSemana ? `${m.ritmo.diaSemana}, ${m.ritmo.faixa}` : "—"}
          </span>
        </div>
      </div>

      <Reacoes usuario={w.username} contagem={reacoes} />

      <div className={s.acoesResumo}>
        <Link href={`/${w.username}/compartilhar`} className={s.botao}>
          Compartilhar
        </Link>
        <form action={atualizarWrapped}>
          <input type="hidden" name="usuario" value={w.username} />
          <button type="submit" className={s.botaoSec}>
            Atualizar dados
          </button>
        </form>
      </div>
    </>
  );
}
