import { EXPLICACAO } from "@/dominio/regras/como-jogar";
import { TamanhoDaPlaca } from "@/lib/enums";
import { Exemplos } from "../comuns/Exemplos";
import type { PropsDeComoJogar } from "../paginas";

export function ComoJogar({ aoJogar }: PropsDeComoJogar) {
  return (
    <main className="mx-auto flex w-full max-w-[480px] flex-1 flex-col">
      <header className="bg-azul px-5 pt-6 pb-5 text-white">
        <h1 className="font-placa text-[44px] leading-[46px] font-bold text-balance">
          {EXPLICACAO.titulo}
        </h1>
        <p className="mt-2 text-lg leading-[25px] font-medium text-pretty">
          {EXPLICACAO.texto}
        </p>
      </header>
      <div className="flex flex-1 flex-col justify-between gap-5 px-4 pt-5 pb-4">
        <Exemplos tamanho={TamanhoDaPlaca.Compacta} aoJogar={aoJogar} />
      </div>
    </main>
  );
}
