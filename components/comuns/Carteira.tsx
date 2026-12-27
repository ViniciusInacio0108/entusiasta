import { NomeDoIcone } from "@/lib/enums";
import type { Carteira as DadosDaCarteira } from "@/dominio/regras/garagem";
import { DesenhoCarro } from "./DesenhoCarro";
import { Icone } from "./Icones";

function Campo({ titulo, valor }: { titulo: string; valor: string }) {
  return (
    <div className="font-placa">
      <dt className="text-sm leading-4 font-medium text-carteira-titulo">{titulo}</dt>
      <dd className="text-[21px] leading-[23px] font-bold">{valor}</dd>
    </div>
  );
}

export function Carteira({ carteira }: { carteira: DadosDaCarteira }) {
  return (
    <section className="overflow-hidden rounded-xl bg-carteira">
      <h2 className="bg-carteira-escura px-3.5 py-1.5 font-placa text-lg font-bold text-white">
        Carteira de motorista
      </h2>
      <div className="flex gap-3.5 px-3.5 pt-3 pb-3.5">
        <div className="flex w-[92px] shrink-0 items-center justify-center rounded-md bg-carteira-clara text-carteira-escura">
          {carteira.ultimoCarro ? (
            <DesenhoCarro carro={carteira.ultimoCarro} />
          ) : (
            <Icone nome={NomeDoIcone.Garagem} tamanho={44} />
          )}
        </div>
        <div className="flex-1">
          <dl className="grid grid-cols-2 gap-2">
            <Campo titulo="Categoria" valor={carteira.nivel} />
            <Campo titulo="Estepe" valor={carteira.estepe} />
            <Campo titulo="Dias jogados" valor={carteira.diasJogados} />
            <Campo titulo="Maior sequência" valor={carteira.maiorSequencia} />
          </dl>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-carteira-barra">
            <div
              className="h-full bg-carteira-escura"
              style={{ width: `${carteira.avanco}%` }}
            />
          </div>
          <p className="mt-1 font-placa text-[15px] font-semibold">
            {carteira.mensagem}
          </p>
        </div>
      </div>
    </section>
  );
}
