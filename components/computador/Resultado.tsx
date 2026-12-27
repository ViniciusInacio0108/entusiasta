import { DesenhoCarro } from "../comuns/DesenhoCarro";
import { DetalhesDoResultado } from "../comuns/DetalhesDoResultado";
import { PlacaDoResultado } from "../comuns/PlacaDoResultado";
import type { PropsDoResultado } from "../paginas";

export function Resultado(props: PropsDoResultado) {
  const { carro, resultado } = props;

  return (
    <main className="grid flex-1 grid-cols-[11fr_10fr]">
      <div className="relative">
        <header
          className={`relative h-full px-8 pt-10 text-white ${
            resultado.acertou ? "bg-azul" : "bg-asfalto"
          }`}
        >
          <h1 className="text-center font-placa text-[clamp(56px,5vw,84px)] leading-none font-bold">
            {resultado.titulo}
          </h1>
          <div className="absolute inset-x-0 bottom-0 h-[200px] bg-tinta" />
          <div className="absolute inset-x-0 bottom-[142px] mx-auto w-[min(84%,90dvh)]">
            <DesenhoCarro carro={carro} estado={resultado.estadoDoDesenho} />
          </div>
        </header>

        <div className="absolute inset-x-0 bottom-9 px-4">
          <PlacaDoResultado carro={carro} resultado={resultado} />
        </div>
      </div>

      <div className="ampliar mx-auto flex w-full max-w-[560px] flex-col justify-center gap-[clamp(14px,2.8dvh,28px)] px-4 py-6">
        <p className="text-[26px] leading-[35px] font-semibold text-pretty">
          {carro.curiosidade}
        </p>
        <DetalhesDoResultado {...props} />
      </div>
    </main>
  );
}
