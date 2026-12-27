import { Tela } from "@/dominio/enums";
import { NomeDoIcone } from "@/lib/enums";
import type { JogoDoDia as DadosDoJogo } from "@/dominio/regras/jogo-do-dia";
import { Dicas } from "./Dicas";
import { Icone } from "./Icones";
import { Placa } from "./Placa";
import { Sequencias } from "./Sequencias";
import { Teclado } from "./Teclado";

const MENU = [
  { tela: Tela.ComoJogar, nome: "Como jogar", icone: NomeDoIcone.Ajuda },
  { tela: Tela.Garagem, nome: "Garagem", icone: NomeDoIcone.Garagem },
];

export function JogoDoDia({
  jogo,
  aviso,
  chutouAgora,
  digitar,
  apagar,
  chutar,
  aoNavegar,
}: {
  jogo: DadosDoJogo;
  aviso: { texto: string; vez: number } | null;
  chutouAgora: boolean;
  digitar: (letra: string) => void;
  apagar: () => void;
  chutar: () => void;
  aoNavegar: (tela: Tela) => void;
}) {
  const ultimoPalpite = jogo.linhas.findLastIndex((linha) => linha.marcas);
  const sequencias = (
    <Sequencias dias={jogo.diasSeguidos} recordeAcertos={jogo.recordeAcertos} />
  );

  return (
    <div className="flex min-h-dvh flex-col">
      <p
        role="status"
        className="fixed inset-x-4 top-3 z-10 mx-auto w-fit rounded-lg bg-tinta px-4 py-2.5 text-center text-base leading-5 font-semibold text-balance text-white empty:hidden"
      >
        {aviso?.texto}
      </p>
      <header className="flex h-12 items-center justify-between pr-1.5 pl-4 lg:h-[72px] lg:px-8">
        <h1 className="font-placa text-[26px] font-bold lg:text-[32px]">
          Entusiasta
        </h1>
        <nav className="flex lg:gap-6">
          {MENU.map(({ tela, nome, icone }) => (
            <button
              key={tela}
              type="button"
              onClick={() => aoNavegar(tela)}
              className="flex h-11 min-w-11 items-center justify-center gap-2 font-placa text-xl font-bold"
            >
              <Icone nome={icone} />
              <span className="max-lg:sr-only">{nome}</span>
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-[480px] flex-1 flex-col justify-between gap-2.5 px-2 pb-3 lg:max-w-[1120px] lg:flex-row lg:items-center lg:justify-center lg:gap-16 lg:pb-8">
        <section className="flex flex-col gap-3 px-2 lg:max-w-[500px] lg:flex-1 lg:gap-7">
          <div className="lg:hidden">{sequencias}</div>
          <h2 className="text-xl leading-[25px] font-semibold text-pretty lg:font-placa lg:text-[46px] lg:leading-[50px] lg:font-bold">
            {jogo.dica}
          </h2>
          <Dicas dicas={jogo.dicas} />
          <div className="max-lg:hidden">{sequencias}</div>
        </section>

        <div className="flex flex-1 flex-col justify-between gap-2.5 lg:max-w-[420px] lg:flex-none lg:basis-[420px] lg:gap-4">
          <section aria-label="Palpites" className="flex flex-col gap-1.5 px-2">
            {jogo.linhas.map((linha, i) => (
              <Placa
                // Mudar a chave repete o tremor a cada aviso.
                key={linha.atual ? `${i}-${aviso?.vez ?? 0}` : i}
                letras={linha.letras}
                quantidade={jogo.tamanho}
                marcas={linha.marcas}
                faixa={linha.faixa}
                estado={linha.estado}
                revelar={chutouAgora && i === ultimoPalpite}
                tremer={linha.atual && aviso !== null}
              />
            ))}
          </section>
          <Teclado
            marcas={jogo.teclas}
            aoDigitar={digitar}
            aoApagar={apagar}
            aoChutar={chutar}
          />
        </div>
      </main>
    </div>
  );
}
