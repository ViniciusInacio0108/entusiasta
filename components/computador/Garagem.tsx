import { Carteira } from "../comuns/Carteira";
import { Colecao } from "../comuns/Colecao";
import { Conquistas } from "../comuns/Conquistas";
import type { PropsDaGaragem } from "../paginas";

/** Carteira e conquistas de um lado, coleção do outro. A volta é pelo menu. */
export function Garagem({ garagem }: PropsDaGaragem) {
  return (
    <main className="ampliar mx-auto w-full max-w-[1264px] flex-1 px-8 pt-4 pb-12">
      <h1 className="mb-6 font-placa text-[52px] leading-12 font-bold">
        Garagem
      </h1>
      <div className="grid grid-cols-[360px_1fr] items-start gap-x-12">
        <div className="flex flex-col gap-8">
          <Carteira carteira={garagem.carteira} />
          <Conquistas garagem={garagem} />
        </div>
        <section>
          <Colecao
            garagem={garagem}
            colunas="grid-cols-3 gap-x-7 gap-y-4 xl:grid-cols-4"
            espacoVazio="py-28 text-xl leading-6"
          />
        </section>
      </div>
    </main>
  );
}
