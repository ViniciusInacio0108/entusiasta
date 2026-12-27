import { NomeDoIcone } from "@/lib/enums";
import type { Dica } from "@/dominio/regras/partida";
import { Icone } from "./Icones";

export function Dicas({ dicas }: { dicas: Dica[] }) {
  return (
    <dl className="grid grid-cols-4 gap-1.5 font-placa">
      {dicas.map(({ titulo, valor }) => (
        <div
          key={titulo}
          className={`min-w-0 rounded-md px-2 py-[5px] ${
            valor ? "bg-azul text-white" : "bg-cinza text-asfalto"
          }`}
        >
          <dt className="text-sm leading-[17px] font-medium">{titulo}</dt>
          <dd
            className={`flex min-h-[21px] items-center font-bold ${
              valor && valor.length > 9
                ? "text-[15px] leading-[16px]"
                : "text-lg leading-[21px]"
            }`}
          >
            {valor ?? (
              <>
                <Icone nome={NomeDoIcone.Cadeado} tamanho={18} />
                <span className="sr-only">Ainda fechada</span>
              </>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
