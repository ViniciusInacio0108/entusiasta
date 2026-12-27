import { TamanhoDaPlaca } from "@/lib/enums";
import { Aviso } from "../comuns/Aviso";
import { Dicas } from "../comuns/Dicas";
import { Palpites } from "../comuns/Palpites";
import { Sequencias } from "../comuns/Sequencias";
import { Teclado } from "../comuns/Teclado";
import type { PropsDoJogoDoDia } from "../paginas";

/** Dicas de um lado, placas e teclado do outro. */
export function JogoDoDia({
  jogo,
  aviso,
  chutouAgora,
  digitar,
  apagar,
  chutar,
}: PropsDoJogoDoDia) {
  return (
    <>
      <Aviso texto={aviso?.texto} />
      <main className="ampliar mx-auto flex w-full max-w-[1120px] flex-1 items-center justify-center gap-16 px-2 pb-8">
        <section className="flex max-w-[500px] flex-1 flex-col gap-7 px-2">
          <h2 className="font-placa text-[46px] leading-[50px] font-bold text-pretty">
            {jogo.dica}
          </h2>
          <Dicas dicas={jogo.dicas} />
          <Sequencias
            dias={jogo.diasSeguidos}
            recordeAcertos={jogo.recordeAcertos}
          />
        </section>
        <div className="flex max-w-[420px] flex-none basis-[420px] flex-col justify-between gap-4">
          <Palpites
            jogo={jogo}
            aviso={aviso}
            chutouAgora={chutouAgora}
            tamanho={TamanhoDaPlaca.Normal}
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
