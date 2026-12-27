import { EstadoDaPlaca, Marca } from "@/dominio/enums";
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

const ESTILO_DO_ESTADO: Record<
  EstadoDaPlaca,
  { borda: string; faixa: string; fundo: string }
> = {
  [EstadoDaPlaca.Normal]: {
    borda: "border-tinta",
    faixa: "bg-azul text-white",
    fundo: "bg-white",
  },
  [EstadoDaPlaca.Apagada]: {
    borda: "border-placa-apagada",
    faixa: "bg-placa-apagada text-tinta",
    fundo: "bg-placa-vazia",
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
  marcas?: (Marca | undefined)[];
  faixa: string;
  estado?: EstadoDaPlaca;
  tamanho?: TamanhoDaPlaca;
  revelar?: boolean;
  tremer?: boolean;
}) {
  const { borda, faixa: corDaFaixa, fundo } = ESTILO_DO_ESTADO[estado];
  const medidas = ESTILO_DO_TAMANHO[tamanho];
  const fonte = medidas.fontes.find(({ ate }) => quantidade <= ate)?.classe;

  return (
    <div
      className={`mx-auto w-full overflow-hidden rounded-lg border-3 font-placa ${borda} ${
        tremer ? "tremer" : ""
      }`}
      style={{ maxWidth: quantidade * medidas.larguraDaLetra + 6 }}
    >
      <div
        className={`text-center font-semibold tracking-[.08em] ${medidas.faixa} ${corDaFaixa}`}
      >
        {faixa}
      </div>
      <div className={`flex font-bold ${medidas.altura} ${fonte} leading-none`}>
        {Array.from({ length: quantidade }, (_, i) => {
          const marca = marcas?.[i];
          return (
            <span
              key={i}
              className={`flex min-w-0 flex-1 items-center justify-center border-tinta/20 not-first:border-l ${
                marca ? CORES[marca] : fundo
              } ${marca && revelar ? "revelar" : ""}`}
              style={revelar ? { animationDelay: `${i * 90}ms` } : undefined}
            >
              {letras[i]}
              {marca && <span className="sr-only">, {DESCRICAO[marca]}. </span>}
            </span>
          );
        })}
      </div>
    </div>
  );
}
