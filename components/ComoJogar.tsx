import type { Marca } from "@/lib/jogo";
import { Placa } from "./Placa";

const EXEMPLOS: {
  letras: string;
  posicao: number;
  marca: Marca;
  texto: React.ReactNode;
}[] = [
  {
    letras: "OPALA",
    posicao: 0,
    marca: "certa",
    texto: (
      <>
        O <strong>O</strong> está no lugar certo.
      </>
    ),
  },
  {
    letras: "PASSAT",
    posicao: 5,
    marca: "fora",
    texto: (
      <>
        Tem <strong>T</strong> no nome, em outro lugar.
      </>
    ),
  },
  {
    letras: "CORSA",
    posicao: 0,
    marca: "ausente",
    texto: (
      <>
        Não tem <strong>C</strong> no nome.
      </>
    ),
  },
];

export function ComoJogar({ aoJogar }: { aoJogar: () => void }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[480px] flex-col">
      <header className="bg-azul px-5 pt-7 pb-6 text-white">
        <h1 className="font-placa text-[44px] leading-[46px] font-bold text-balance">
          Descubra o carro do dia
        </h1>
        <p className="mt-2 text-lg leading-[25px] font-medium text-pretty">
          Você começa com uma dica e tem 5 chances. Cada erro libera mais uma
          dica.
        </p>
      </header>
      <div className="flex flex-1 flex-col justify-between gap-5 px-4 pt-5 pb-4">
        {EXEMPLOS.map(({ letras, posicao, marca, texto }) => (
          <div key={letras}>
            <Placa
              letras={letras}
              tamanho={letras.length}
              faixa="EXEMPLO"
              marcas={Array.from(letras, (_, i) =>
                i === posicao ? marca : undefined,
              )}
            />
            <p className="mt-1.5 text-center text-[17px] font-medium">
              {texto}
            </p>
          </div>
        ))}
        <p className="text-center text-[17px] leading-6 font-medium text-balance">
          Acertou? O carro vai para a sua garagem. Amanhã tem outro.
        </p>
        <button
          type="button"
          onClick={aoJogar}
          className="h-[54px] rounded-lg bg-azul font-placa text-2xl font-bold text-white"
        >
          Jogar
        </button>
      </div>
    </main>
  );
}
