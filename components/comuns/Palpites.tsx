import type { TamanhoDaPlaca } from "@/lib/enums";
import type { PropsDoJogoDoDia } from "../paginas";
import { Placa } from "./Placa";

/** As cinco placas, com os palpites feitos e o que está sendo digitado. */
export function Palpites({
  jogo,
  aviso,
  chutouAgora,
  tamanho,
}: Pick<PropsDoJogoDoDia, "jogo" | "aviso" | "chutouAgora"> & {
  tamanho: TamanhoDaPlaca;
}) {
  const ultimoPalpite = jogo.linhas.findLastIndex((linha) => linha.marcas);

  return (
    <section aria-label="Palpites" className="flex flex-col gap-1.5 px-2">
      {jogo.linhas.map((linha, i) => (
        <Placa
          // Mudar a chave repete o tremor a cada aviso.
          key={linha.atual ? `${i}-${aviso?.vez ?? 0}` : i}
          letras={linha.letras}
          quantidade={jogo.tamanho}
          separadores={jogo.separadores}
          marcas={linha.marcas}
          faixa={linha.faixa}
          estado={linha.estado}
          tamanho={tamanho}
          revelar={chutouAgora && i === ultimoPalpite}
          tremer={linha.atual && aviso !== null}
        />
      ))}
    </section>
  );
}
