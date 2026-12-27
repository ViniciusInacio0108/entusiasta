import { Marca } from "@/dominio/enums";
import { separadoresDoNome } from "@/dominio/nome";
import { TamanhoDaPlaca } from "@/lib/enums";
import type { PropsDoResultado } from "../paginas";
import { Placa } from "./Placa";

/** O nome do carro do dia, em verde para quem acertou. */
export function PlacaDoResultado({
  carro,
  resultado,
}: Pick<PropsDoResultado, "carro" | "resultado">) {
  return (
    <Placa
      tamanho={TamanhoDaPlaca.Grande}
      letras={carro.letras}
      quantidade={carro.letras.length}
      separadores={separadoresDoNome(carro.nome)}
      marcas={
        resultado.acertou
          ? Array.from(carro.letras, () => Marca.Certa)
          : undefined
      }
      faixa={resultado.faixa}
    />
  );
}
