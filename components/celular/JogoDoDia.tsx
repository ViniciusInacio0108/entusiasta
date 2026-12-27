import { Tela } from "@/dominio/enums";
import { NomeDoIcone, TamanhoDaPlaca } from "@/lib/enums";
import { Aviso } from "../comuns/Aviso";
import { Dicas } from "../comuns/Dicas";
import { Icone } from "../comuns/Icones";
import { Palpites } from "../comuns/Palpites";
import { Sequencias } from "../comuns/Sequencias";
import { Teclado } from "../comuns/Teclado";
import type { PropsDoJogoDoDia } from "../paginas";

const MENU = [
  { destino: Tela.ComoJogar, nome: "Como jogar", icone: NomeDoIcone.Ajuda },
  { destino: Tela.Garagem, nome: "Garagem", icone: NomeDoIcone.Garagem },
];

export function JogoDoDia({
  jogo,
  aviso,
  chutouAgora,
  digitar,
  apagar,
  chutar,
  aoNavegar,
}: PropsDoJogoDoDia) {
  return (
    <>
      <Aviso texto={aviso?.texto} />
      <header className="flex h-12 shrink-0 items-center justify-between pr-1.5 pl-4">
        <h1 className="font-placa text-[26px] font-bold">Entusiasta</h1>
        <nav className="flex">
          {MENU.map(({ destino, nome, icone }) => (
            <button
              key={destino}
              type="button"
              aria-label={nome}
              onClick={() => aoNavegar(destino)}
              className="flex size-11 items-center justify-center"
            >
              <Icone nome={icone} />
            </button>
          ))}
        </nav>
      </header>
      <main className="mx-auto flex w-full max-w-[480px] flex-1 flex-col justify-between gap-2.5 px-2 pb-3">
        <section className="flex flex-col gap-3 px-2">
          <Sequencias
            dias={jogo.diasSeguidos}
            recordeAcertos={jogo.recordeAcertos}
          />
          <h2 className="text-xl leading-[25px] font-semibold text-pretty">
            {jogo.dica}
          </h2>
          <Dicas dicas={jogo.dicas} />
        </section>
        <div className="flex flex-1 flex-col justify-between gap-2.5">
          <Palpites
            jogo={jogo}
            aviso={aviso}
            chutouAgora={chutouAgora}
            tamanho={TamanhoDaPlaca.Compacta}
          />
          <Teclado
            marcas={jogo.teclas}
            aoDigitar={digitar}
            aoApagar={apagar}
            aoChutar={chutar}
          />
        </div>
      </main>
    </>
  );
}
