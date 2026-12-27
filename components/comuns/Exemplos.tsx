import { EXEMPLOS } from "@/dominio/regras/como-jogar";
import type { TamanhoDaPlaca } from "@/lib/enums";
import { Placa } from "./Placa";

/** Os exemplos de cores e o botão para começar. */
export function Exemplos({
  tamanho,
  aoJogar,
}: {
  tamanho: TamanhoDaPlaca;
  aoJogar: () => void;
}) {
  return (
    <>
      {EXEMPLOS.map(({ letras, marcas, texto }) => (
        <div key={letras}>
          <Placa
            letras={letras}
            quantidade={letras.length}
            faixa="EXEMPLO"
            marcas={marcas}
            tamanho={tamanho}
          />
          <p className="mt-1.5 text-center text-[17px] font-medium">
            {texto.antes} <strong>{texto.letra}</strong> {texto.depois}
          </p>
        </div>
      ))}
      <p className="text-center text-[17px] leading-6 font-medium text-balance">
        Acertou? O carro vai para a sua garagem. Amanhã tem outro.
      </p>
      <button
        type="button"
        onClick={aoJogar}
        className="h-[54px] rounded-lg bg-azul font-placa text-2xl font-bold text-white"
      >
        Jogar
      </button>
    </>
  );
}
