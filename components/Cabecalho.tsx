import { Tela } from "@/dominio/enums";
import { NomeDoIcone } from "@/lib/enums";
import { Icone } from "./Icones";

const MENU = [
  {
    destino: Tela.Jogo,
    nome: "Carro do dia",
    icone: null,
    paginas: [Tela.Jogo, Tela.Resultado],
  },
  {
    destino: Tela.ComoJogar,
    nome: "Como jogar",
    icone: NomeDoIcone.Ajuda,
    paginas: [Tela.ComoJogar],
  },
  {
    destino: Tela.Garagem,
    nome: "Garagem",
    icone: NomeDoIcone.Garagem,
    paginas: [Tela.Garagem],
  },
];

/** No computador aparece em todas as páginas. No celular, só na do jogo. */
export function Cabecalho({
  tela,
  aoNavegar,
}: {
  tela: Tela;
  aoNavegar: (destino: Tela) => void;
}) {
  const noJogo = tela === Tela.Jogo;
  // As outras páginas já têm um título próprio.
  const Titulo = noJogo ? "h1" : "p";

  return (
    <header
      className={`flex h-12 shrink-0 items-center justify-between pr-1.5 pl-4 lg:h-[72px] lg:px-8 ${
        noJogo ? "" : "max-lg:hidden"
      }`}
    >
      <Titulo className="font-placa text-[26px] font-bold lg:text-[32px]">
        Entusiasta
      </Titulo>
      <nav className="flex lg:gap-7">
        {MENU.map(({ destino, nome, icone, paginas }) => {
          const atual = paginas.includes(tela);
          return (
            <button
              key={destino}
              type="button"
              aria-current={atual ? "page" : undefined}
              onClick={() => aoNavegar(destino)}
              className={`flex h-11 min-w-11 items-center justify-center gap-2 font-placa text-xl font-bold lg:border-y-3 lg:border-t-transparent ${
                atual
                  ? "lg:border-b-tinta"
                  : "lg:border-b-transparent lg:hover:border-b-chumbo"
              } ${icone ? "" : "max-lg:hidden"}`}
            >
              {icone && <Icone nome={icone} />}
              <span className="max-lg:sr-only">{nome}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
