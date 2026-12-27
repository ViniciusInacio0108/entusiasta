import { Fragment } from "react";
import { EstadoDaPlaca, Marca, Separador } from "@/dominio/enums";
import type { Separadores } from "@/dominio/nome";
import { TamanhoDaPlaca } from "@/lib/enums";

const CORES: Record<Marca, string> = {
  [Marca.Certa]: "bg-verde text-white",
  [Marca.Fora]: "bg-ouro text-tinta",
  [Marca.Ausente]: "bg-chumbo text-white",
};

const DESCRICAO: Record<Marca, string> = {
  [Marca.Certa]: "no lugar certo",
  [Marca.Fora]: "em outro lugar",
  [Marca.Ausente]: "não tem",
};

/** A divisão entre as palavras de um nome composto. */
const LARGURA_DO_SEPARADOR = 14;

const DIVISAO: Record<Separador, { sinal: string; descricao: string }> = {
  [Separador.Espaco]: { sinal: "", descricao: "espaço" },
  [Separador.Hifen]: { sinal: "-", descricao: "hífen" },
};

const ESTILO_DO_ESTADO: Record<
  EstadoDaPlaca,
  { borda: string; faixa: string; fundo: string; divisao: string }
> = {
  [EstadoDaPlaca.Normal]: {
    borda: "border-tinta",
    faixa: "bg-azul text-white",
    fundo: "bg-white",
    divisao: "bg-tinta text-white",
  },
  [EstadoDaPlaca.Apagada]: {
    borda: "border-placa-apagada",
    faixa: "bg-placa-apagada text-tinta",
    fundo: "bg-placa-vazia",
    divisao: "bg-placa-apagada text-tinta",
  },
};

/** Cada fonte vale para nomes de até tantas letras. A última vale para todos. */
type Fonte = { ate: number; classe: string };

const FONTES_DO_JOGO: Fonte[] = [
  { ate: 8, classe: "text-[clamp(20px,7dvh-25px,42px)]" },
  { ate: Infinity, classe: "text-[clamp(20px,7dvh-27px,32px)]" },
];

const ESTILO_DO_TAMANHO: Record<
  TamanhoDaPlaca,
  {
    larguraDaLetra: number;
    altura: string;
    faixa: string;
    fontes: Fonte[];
  }
> = {
  [TamanhoDaPlaca.Compacta]: {
    larguraDaLetra: 60,
    altura: "h-[clamp(22px,8dvh-30px,46px)]",
    faixa: "h-[15px] text-[11px] leading-[15px]",
    fontes: FONTES_DO_JOGO,
  },
  [TamanhoDaPlaca.Normal]: {
    larguraDaLetra: 60,
    altura: "h-[46px]",
    faixa: "h-[15px] text-[11px] leading-[15px]",
    fontes: FONTES_DO_JOGO,
  },
  [TamanhoDaPlaca.Grande]: {
    larguraDaLetra: 64,
    altura: "h-[62px]",
    faixa: "h-[22px] text-[15px] leading-[22px]",
    fontes: [
      { ate: 6, classe: "text-[62px]" },
      { ate: 8, classe: "text-[48px]" },
      { ate: Infinity, classe: "text-[36px]" },
    ],
  },
};

/** Uma placa de carro com um nome. Estica conforme o número de letras. */
export function Placa({
  letras,
  quantidade,
  separadores = [],
  marcas,
  faixa,
  estado = EstadoDaPlaca.Normal,
  tamanho = TamanhoDaPlaca.Normal,
  revelar = false,
  tremer = false,
}: {
  letras: string;
  /** Quantas letras cabem na placa. */
  quantidade: number;
  separadores?: Separadores;
  marcas?: (Marca | undefined)[];
  faixa: string;
  estado?: EstadoDaPlaca;
  tamanho?: TamanhoDaPlaca;
  revelar?: boolean;
  tremer?: boolean;
}) {
  const { borda, faixa: corDaFaixa, fundo, divisao } = ESTILO_DO_ESTADO[estado];
  const medidas = ESTILO_DO_TAMANHO[tamanho];
  const fonte = medidas.fontes.find(({ ate }) => quantidade <= ate)?.classe;

  return (
    <div
      className={`mx-auto w-full overflow-hidden rounded-lg border-3 font-placa ${borda} ${
        tremer ? "tremer" : ""
      }`}
      style={{ maxWidth: 
          quantidade * medidas.larguraDaLetra +
          separadores.filter(Boolean).length * LARGURA_DO_SEPARADOR +
          6,
       }}
    >
      <div
        className={`text-center font-semibold tracking-[.08em] ${medidas.faixa} ${corDaFaixa}`}
      >
        {faixa}
      </div>
      <div className={`flex font-bold ${medidas.altura} ${fonte} leading-none`}>
        {Array.from({ length: quantidade }, (_, i) => {
          const marca = marcas?.[i];
          const separador = separadores[i];
          return (
            <Fragment key={i}>
              {separador && (
                <span
                  className={`flex shrink-0 items-center justify-center text-xl ${divisao}`}
                  style={{ width: LARGURA_DO_SEPARADOR }}
                >
                  <span aria-hidden="true">{DIVISAO[separador].sinal}</span>
                  <span className="sr-only">
                    {DIVISAO[separador].descricao}
                  </span>
                </span>
              )}
              <span
                className={`flex min-w-0 flex-1 items-center justify-center border-tinta/20 not-first:border-l ${
                  marca ? CORES[marca] : fundo
                } ${marca && revelar ? "revelar" : ""}`}
                style={revelar ? { animationDelay: `${i * 90}ms` } : undefined}
              >
                {letras[i]}
                {marca && (
                  <span className="sr-only">, {DESCRICAO[marca]}. </span>
                )}
              </span>
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}
