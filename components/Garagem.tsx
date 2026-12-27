import { carroPorId, type Carro, type Categoria } from "@/lib/carros";
import {
  conquistas,
  diasSeguidosAte,
  nivelDaCarteira,
  TOTAL_DE_CARROS,
  type Progresso,
} from "@/lib/progresso";
import { plural } from "@/lib/textos";
import { DesenhoCarro, ehIcone } from "./DesenhoCarro";
import { Icone } from "./Icones";

const CATEGORIAS: Record<Categoria, string> = {
  esportivo: "Esportivo",
  sedan: "Sedã",
  hatch: "Hatch",
  suv: "SUV",
  perua: "Perua",
  picape: "Picape",
  conversivel: "Conversível",
  jipe: "Jipe",
  van: "Van",
  micro: "Microcarro",
};

function Campo({ titulo, valor }: { titulo: string; valor: string }) {
  return (
    <div className="font-placa">
      <dt className="text-sm leading-4 font-medium text-[#1d4a36]">{titulo}</dt>
      <dd className="text-[21px] leading-[23px] font-bold">{valor}</dd>
    </div>
  );
}

function Carteira({ progresso, dia }: { progresso: Progresso; dia: number }) {
  const total = progresso.garagem.length;
  const { atual, proximo } = nivelDaCarteira(total);
  const ultimo = carroPorId(progresso.garagem[0]?.id ?? "");
  const dias = diasSeguidosAte(progresso, dia);
  const { recordeAcertos, estepes } = progresso;
  const faltam = proximo ? proximo.carros - total : 0;

  return (
    <section className="overflow-hidden rounded-xl bg-[#bfe0cc]">
      <h2 className="bg-[#14553a] px-3.5 py-1.5 font-placa text-lg font-bold text-white">
        Carteira de motorista
      </h2>
      <div className="flex gap-3.5 px-3.5 pt-3 pb-3.5">
        <div className="flex w-[92px] shrink-0 items-center justify-center rounded-md bg-[#eaf6ee] text-[#14553a]">
          {ultimo ? (
            <DesenhoCarro carro={ultimo} />
          ) : (
            <Icone nome="garagem" tamanho={44} />
          )}
        </div>
        <div className="flex-1">
          <dl className="grid grid-cols-2 gap-2">
            <Campo titulo="Categoria" valor={atual.nome} />
            <Campo
              titulo="Estepe"
              valor={estepes > 0 ? `${estepes} guardado` : "Usado"}
            />
            <Campo
              titulo="Dias jogados"
              valor={`${dias} ${plural(dias, "seguido", "seguidos")}`}
            />
            <Campo
              titulo="Maior sequência"
              valor={`${recordeAcertos} ${plural(recordeAcertos, "acerto", "acertos")}`}
            />
          </dl>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#8fc3a4]">
            <div
              className="h-full bg-[#14553a]"
              style={{
                width: `${proximo ? (total / proximo.carros) * 100 : 100}%`,
              }}
            />
          </div>
          <p className="mt-1 font-placa text-[15px] font-semibold">
            {proximo
              ? `${plural(faltam, "Falta 1 carro", `Faltam ${faltam} carros`)} para virar ${proximo.nome}`
              : "Você chegou ao nível máximo"}
          </p>
        </div>
      </div>
    </section>
  );
}

function CarroNaGaragem({ carro }: { carro: Carro }) {
  const icone = ehIcone(carro);
  const placa = carro.classico
    ? "bg-[#14171a] text-[#d5dadf]"
    : "bg-white text-tinta";
  const borda = icone
    ? "border-ouro"
    : carro.classico
      ? "border-[#7b858e]"
      : "border-tinta";
  const faixa = icone
    ? "bg-ouro text-tinta"
    : carro.classico
      ? ""
      : "bg-azul text-white";
  const fonte =
    carro.letras.length > 9
      ? "text-[21px]"
      : carro.letras.length > 8
        ? "text-[24px]"
        : "text-[27px]";

  return (
    <li className="group relative flex flex-col gap-0.5">
      <DesenhoCarro carro={carro} />
      <div
        className={`h-12 overflow-hidden rounded-md border-2 text-center font-placa font-bold ${placa} ${borda}`}
      >
        <div className={`h-4 text-[13px] leading-[17px] font-semibold ${faixa}`}>
          {icone ? "Ícone" : CATEGORIAS[carro.categoria]}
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
  progresso,
  dia,
  aoVoltar,
}: {
  progresso: Progresso;
  dia: number;
  aoVoltar: () => void;
}) {
  const carros = progresso.garagem.flatMap(({ id }) => carroPorId(id) ?? []);

  return (
    <main className="mx-auto min-h-dvh max-w-[480px] pb-6">
      <header className="flex h-12 items-center pr-4 pl-1">
        <button
          type="button"
          aria-label="Voltar"
          onClick={aoVoltar}
          className="flex size-11 items-center justify-center"
        >
          <Icone nome="voltar" />
        </button>
        <h1 className="font-placa text-[26px] font-bold">Garagem</h1>
      </header>
      <div className="flex flex-col gap-6 px-4">
        <Carteira progresso={progresso} dia={dia} />

        <section>
          <div className="mb-2.5 flex items-baseline justify-between font-placa">
            <h2 className="text-[26px] leading-8 font-bold">
              {carros.length} {plural(carros.length, "carro", "carros")} na
              coleção
            </h2>
            <span className="text-[17px] font-semibold">
              de {TOTAL_DE_CARROS}
            </span>
          </div>
          {carros.length > 0 ? (
            <>
              <ul className="grid grid-cols-2 gap-x-5 gap-y-2">
                {carros.map((carro) => (
                  <CarroNaGaragem key={carro.id} carro={carro} />
                ))}
              </ul>
              <p className="mt-2 text-[15px] leading-[21px] font-medium">
                Ícones têm desenho próprio e faixa dourada. Clássicos ganham
                placa preta.
              </p>
            </>
          ) : (
            <p className="rounded-lg border-2 border-dashed border-chumbo px-4 py-8 text-center text-[17px] leading-6 font-medium text-balance">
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
            {conquistas(progresso).map(({ nome, ganhou }) => (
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
