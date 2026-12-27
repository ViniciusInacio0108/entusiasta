import { TipoDePlaca } from "@/dominio/enums";
import { NomeDoIcone } from "@/lib/enums";
import type {
  CarroNaGaragem,
  Carteira as DadosDaCarteira,
  montarGaragem,
} from "@/dominio/regras/garagem";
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

function Carteira({ carteira }: { carteira: DadosDaCarteira }) {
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

function Vaga({ carro, icone, placa, faixa }: CarroNaGaragem) {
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
          {carro.letras}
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

export function Garagem({
  garagem,
  aoVoltar,
}: {
  garagem: ReturnType<typeof montarGaragem>;
  aoVoltar: () => void;
}) {
  return (
    <main className="ampliar mx-auto w-full max-w-[480px] flex-1 pb-6 lg:max-w-[1264px] lg:pb-12">
      <header className="flex h-12 items-center pr-4 pl-1 lg:mt-4 lg:mb-6 lg:px-8">
        <button
          type="button"
          aria-label="Voltar"
          onClick={aoVoltar}
          className="flex size-11 items-center justify-center lg:hidden"
        >
          <Icone nome={NomeDoIcone.Voltar} />
        </button>
        <h1 className="font-placa text-[26px] font-bold lg:text-[52px]">Garagem</h1>
      </header>
      <div className="flex flex-col gap-6 px-4 lg:grid lg:grid-cols-[360px_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-8 lg:px-8">
        <Carteira carteira={garagem.carteira} />

        <section className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="mb-2.5 flex items-baseline justify-between font-placa">
            <h2 className="text-[26px] leading-8 font-bold">
              {garagem.titulo}
            </h2>
            <span className="text-[17px] font-semibold">
              de {garagem.totalDeCarros}
            </span>
          </div>
          {garagem.carros.length > 0 ? (
            <>
              <ul className="grid grid-cols-2 gap-x-5 gap-y-2 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-4 xl:grid-cols-4">
                {garagem.carros.map((vaga) => (
                  <Vaga key={vaga.carro.id} {...vaga} />
                ))}
              </ul>
              <p className="mt-2 text-[15px] leading-[21px] font-medium">
                Ícones têm desenho próprio e faixa dourada. Clássicos ganham
                placa preta.
              </p>
            </>
          ) : (
            <p className="rounded-lg border-2 border-dashed border-chumbo px-4 py-8 text-center text-[17px] lg:py-28 lg:text-xl leading-6 font-medium text-balance">
              Sua garagem está vazia. Acerte o carro do dia para estacionar o
              primeiro.
            </p>
          )}
        </section>

        <section>
          <h2 className="mb-2.5 font-placa text-[26px] leading-8 font-bold">
            Conquistas
          </h2>
          <ul className="grid grid-cols-3 gap-2">
            {garagem.conquistas.map(({ nome, ganhou }) => (
              <li
                key={nome}
                className={`min-h-[66px] rounded-lg p-2.5 font-placa text-[19px] leading-[22px] font-bold ${
                  ganhou ? "bg-ouro" : "bg-cinza text-asfalto"
                }`}
              >
                {nome}
                <span className="sr-only">
                  {ganhou ? ", conquistada" : ", ainda não"}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
