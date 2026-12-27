import { NomeDoIcone } from "@/lib/enums";
import { Carteira } from "../comuns/Carteira";
import { Colecao } from "../comuns/Colecao";
import { Conquistas } from "../comuns/Conquistas";
import { Icone } from "../comuns/Icones";
import type { PropsDaGaragem } from "../paginas";

export function Garagem({ garagem, aoVoltar }: PropsDaGaragem) {
  return (
    <main className="mx-auto w-full max-w-[480px] flex-1 pb-6">
      <header className="flex h-12 items-center pr-4 pl-1">
        <button
          type="button"
          aria-label="Voltar"
          onClick={aoVoltar}
          className="flex size-11 items-center justify-center"
        >
          <Icone nome={NomeDoIcone.Voltar} />
        </button>
        <h1 className="font-placa text-[26px] font-bold">Garagem</h1>
      </header>
      <div className="flex flex-col gap-6 px-4">
        <Carteira carteira={garagem.carteira} />
        <section>
          <Colecao
            garagem={garagem}
            colunas="grid-cols-2 gap-x-5 gap-y-2"
            espacoVazio="py-8 text-[17px] leading-6"
          />
        </section>
        <Conquistas garagem={garagem} />
      </div>
    </main>
  );
}
