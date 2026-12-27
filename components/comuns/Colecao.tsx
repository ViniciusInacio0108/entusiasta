import type { PropsDaGaragem } from "../paginas";
import { Vaga } from "./Vaga";

/** Os carros ganhos. Cada versão diz quantas colunas cabem. */
export function Colecao({
  garagem,
  colunas,
  espacoVazio,
}: Pick<PropsDaGaragem, "garagem"> & {
  colunas: string;
  espacoVazio: string;
}) {
  return (
    <>
      <div className="mb-2.5 flex items-baseline justify-between font-placa">
        <h2 className="text-[26px] leading-8 font-bold">{garagem.titulo}</h2>
        <span className="text-[17px] font-semibold">
          de {garagem.totalDeCarros}
        </span>
      </div>
      {garagem.carros.length > 0 ? (
        <>
          <ul className={`grid ${colunas}`}>
            {garagem.carros.map((vaga) => (
              <Vaga key={vaga.carro.id} {...vaga} />
            ))}
          </ul>
          <p className="mt-2 text-[15px] leading-[21px] font-medium">
            Ícones têm desenho próprio e faixa dourada. Clássicos ganham placa
            preta.
          </p>
        </>
      ) : (
        <p
          className={`rounded-lg border-2 border-dashed border-chumbo px-4 text-center font-medium text-balance ${espacoVazio}`}
        >
          Sua garagem está vazia. Acerte o carro do dia para estacionar o
          primeiro.
        </p>
      )}
    </>
  );
}
