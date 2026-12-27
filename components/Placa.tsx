import { Marca } from "@/lib/enums";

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

/** Uma placa de carro com um nome. Estica conforme o número de letras. */
export function Placa({
  letras,
  tamanho,
  marcas,
  faixa,
  apagada = false,
  grande = false,
  revelar = false,
  tremer = false,
}: {
  letras: string;
  tamanho: number;
  marcas?: (Marca | undefined)[];
  faixa: string;
  apagada?: boolean;
  grande?: boolean;
  revelar?: boolean;
  tremer?: boolean;
}) {
  const altura = grande
    ? "h-[62px]"
    : "h-[clamp(22px,8dvh-30px,46px)] lg:h-[46px]";
  const fonte = grande
    ? tamanho > 8
      ? "text-[36px]"
      : tamanho > 6
        ? "text-[48px]"
        : "text-[62px]"
    : tamanho > 8
      ? "text-[clamp(20px,7dvh-27px,32px)]"
      : "text-[clamp(20px,7dvh-25px,42px)]";

  return (
    <div
      className={`mx-auto w-full overflow-hidden rounded-lg border-3 font-placa ${
        apagada ? "border-[#a9b3bc]" : "border-tinta"
      } ${tremer ? "tremer" : ""}`}
      style={{ maxWidth: tamanho * (grande ? 64 : 60) + 6 }}
    >
      <div
        className={`text-center font-semibold tracking-[.08em] ${
          grande ? "h-[22px] text-[15px] leading-[22px]" : "h-[15px] text-[11px] leading-[15px]"
        } ${apagada ? "bg-[#a9b3bc] text-tinta" : "bg-azul text-white"}`}
      >
        {faixa}
      </div>
      <div className={`flex font-bold ${altura} ${fonte} leading-none`}>
        {Array.from({ length: tamanho }, (_, i) => {
          const marca = marcas?.[i];
          return (
            <span
              key={i}
              className={`flex min-w-0 flex-1 items-center justify-center border-tinta/20 not-first:border-l ${
                marca ? CORES[marca] : apagada ? "bg-[#eef1f3]" : "bg-white"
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
