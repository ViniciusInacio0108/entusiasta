import { Marca } from "@/dominio/enums";
import { NomeDoIcone } from "@/lib/enums";
import { Icone } from "./Icones";

const LINHAS = ["1234567890", "QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];

const CORES: Record<Marca, string> = {
  [Marca.Certa]: "bg-verde text-white",
  [Marca.Fora]: "bg-ouro text-tinta",
  [Marca.Ausente]: "bg-tecla-usada text-tecla-usada-letra",
};

const BASE =
  "flex h-[clamp(36px,8dvh-24px,48px)] items-center justify-center rounded-[5px] font-placa font-bold select-none touch-manipulation active:brightness-90";

export function Teclado({
  marcas,
  aoDigitar,
  aoApagar,
  aoChutar,
}: {
  marcas: Record<string, Marca>;
  aoDigitar: (letra: string) => void;
  aoApagar: () => void;
  aoChutar: () => void;
}) {
  return (
    <div data-teclado className="flex w-full flex-col gap-[5px]">
      {LINHAS.map((linha, i) => (
        <div key={linha} className="flex justify-center gap-1">
          {i === 3 && (
            <button
              type="button"
              aria-label="Apagar"
              onClick={aoApagar}
              className={`${BASE} w-[52px] bg-white`}
            >
              <Icone nome={NomeDoIcone.Apagar} tamanho={22} />
            </button>
          )}
          {Array.from(linha, (letra) => (
            <button
              key={letra}
              type="button"
              onClick={() => aoDigitar(letra)}
              className={`${BASE} max-w-[33px] flex-1 text-[22px] ${
                marcas[letra] ? CORES[marcas[letra]] : "bg-white"
              }`}
            >
              {letra}
            </button>
          ))}
          {i === 3 && (
            <button
              type="button"
              onClick={aoChutar}
              className={`${BASE} w-[52px] bg-azul text-[18px] text-white`}
            >
              Chutar
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
