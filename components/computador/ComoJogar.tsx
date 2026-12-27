import { EXPLICACAO } from "@/dominio/regras/como-jogar";
import { TamanhoDaPlaca } from "@/lib/enums";
import { Exemplos } from "../comuns/Exemplos";
import type { PropsDeComoJogar } from "../paginas";

export function ComoJogar({ aoJogar }: PropsDeComoJogar) {
  return (
    <main className="grid flex-1 grid-cols-2">
      <header className="flex flex-col justify-center bg-azul px-[max(32px,5vw)] py-10 text-white">
        <h1 className="font-placa text-[clamp(64px,7vw,112px)] leading-[1.02] font-bold text-balance">
          {EXPLICACAO.titulo}
        </h1>
        <p className="mt-6 max-w-[520px] text-2xl leading-9 font-medium text-pretty">
          {EXPLICACAO.texto}
        </p>
      </header>
      <div className="ampliar mx-auto flex w-full max-w-[480px] flex-col justify-center gap-[clamp(16px,3.5dvh,36px)] px-4 py-6">
        <Exemplos tamanho={TamanhoDaPlaca.Normal} aoJogar={aoJogar} />
      </div>
    </main>
  );
}
