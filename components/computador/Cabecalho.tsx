import { Tela } from "@/dominio/enums";
import { NomeDoIcone } from "@/lib/enums";
import { Icone } from "../comuns/Icones";
import type { PropsDaMoldura } from "../paginas";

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

/** O menu no topo de todas as páginas. */
export function Cabecalho({
  tela,
  aoNavegar,
}: Pick<PropsDaMoldura, "tela" | "aoNavegar">) {
  // As outras páginas já têm um título próprio.
  const Titulo = tela === Tela.Jogo ? "h1" : "p";

  return (
    <header className="flex h-[72px] shrink-0 items-center justify-between px-8">
      <Titulo className="font-placa text-[32px] font-bold">Entusiasta</Titulo>
      <nav className="flex gap-7">
        {MENU.map(({ destino, nome, icone, paginas }) => {
          const atual = paginas.includes(tela);
          return (
            <button
              key={destino}
              type="button"
              aria-current={atual ? "page" : undefined}
              onClick={() => aoNavegar(destino)}
              className={`flex h-11 min-w-11 items-center justify-center gap-2 border-y-3 border-t-transparent font-placa text-xl font-bold ${
                atual
                  ? "border-b-tinta"
                  : "border-b-transparent hover:border-b-chumbo"
              }`}
            >
              {icone && <Icone nome={icone} />}
              {nome}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
