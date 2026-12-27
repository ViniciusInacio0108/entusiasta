import { DesenhoCarro } from "../comuns/DesenhoCarro";
import { DetalhesDoResultado } from "../comuns/DetalhesDoResultado";
import { PlacaDoResultado } from "../comuns/PlacaDoResultado";
import type { PropsDoResultado } from "../paginas";

export function Resultado(props: PropsDoResultado) {
  const { carro, resultado } = props;

  return (
    <main className="mx-auto flex w-full max-w-[480px] flex-1 flex-col">
      <header
        className={`relative h-[clamp(250px,38dvh,322px)] px-5 pt-7 text-white ${
          resultado.acertou ? "bg-azul" : "bg-asfalto"
        }`}
      >
        <h1 className="font-placa text-[42px] leading-[44px] font-bold">
          {resultado.titulo}
        </h1>
        <div className="absolute inset-x-0 bottom-0 h-[62px] bg-tinta" />
        <div className="absolute inset-x-0 bottom-[26px] mx-auto w-[min(87%,42dvh,340px)]">
          <DesenhoCarro carro={carro} estado={resultado.estadoDoDesenho} />
        </div>
      </header>

      <div className="relative -mt-5 px-4">
        <PlacaDoResultado carro={carro} resultado={resultado} />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3.5 px-4 pt-3.5 pb-4">
        <p className="text-lg leading-[25px] font-semibold text-pretty">
          {carro.curiosidade}
        </p>
        <DetalhesDoResultado {...props} />
      </div>
    </main>
  );
}
