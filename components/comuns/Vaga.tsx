import { TipoDePlaca } from "@/dominio/enums";
import { nomeNaPlaca } from "@/dominio/nome";
import type { CarroNaGaragem } from "@/dominio/regras/garagem";
import { DesenhoCarro } from "./DesenhoCarro";

const ESTILO_DA_PLACA: Record<
  TipoDePlaca,
  { placa: string; borda: string; faixa: string }
> = {
  [TipoDePlaca.Comum]: {
    placa: "bg-white text-tinta",
    borda: "border-tinta",
    faixa: "bg-azul text-white",
  },
  [TipoDePlaca.Colecao]: {
    placa: "bg-colecao text-colecao-letra",
    borda: "border-colecao-borda",
    faixa: "",
  },
};

/** Ícones mantêm a cor da placa e ganham borda e faixa douradas. */
const DESTAQUE_DO_ICONE = {
  borda: "border-ouro",
  faixa: "bg-ouro text-tinta",
};

/** Um carro da coleção, com a placa e a curiosidade. */
export function Vaga({ carro, icone, placa, faixa }: CarroNaGaragem) {
  const estilo = { ...ESTILO_DA_PLACA[placa], ...(icone && DESTAQUE_DO_ICONE) };
  const fonte =
    carro.letras.length > 9
      ? "text-[21px]"
      : carro.letras.length > 8
        ? "text-[24px]"
        : "text-[27px]";

  return (
    <li className="flex flex-col gap-0.5">
      <DesenhoCarro carro={carro} />
      <div
        className={`h-12 overflow-hidden rounded-md border-2 text-center font-placa font-bold ${estilo.placa} ${estilo.borda}`}
      >
        <div className={`h-4 text-[13px] leading-[17px] font-semibold ${estilo.faixa}`}>
          {faixa}
        </div>
        <div className={`leading-[27px] tracking-[.03em] ${fonte}`}>
          {nomeNaPlaca(carro.nome)}
        </div>
      </div>
      <details className="text-sm leading-5 font-medium">
        <summary className="flex min-h-11 cursor-pointer items-center font-placa text-base font-semibold underline underline-offset-3">
          Curiosidade
        </summary>
        <p className="pb-2">{carro.curiosidade}</p>
      </details>
    </li>
  );
}
