import { EXEMPLOS } from "@/dominio/regras/como-jogar";
import { Placa } from "./Placa";

export function ComoJogar({ aoJogar }: { aoJogar: () => void }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[480px] flex-col">
      <header className="bg-azul px-5 pt-6 pb-5 text-white">
        <h1 className="font-placa text-[44px] leading-[46px] font-bold text-balance">
          Descubra o carro do dia
        </h1>
        <p className="mt-2 text-lg leading-[25px] font-medium text-pretty">
          Você começa com uma dica e a carroceria, e tem 5 chances. Os três
          primeiros erros liberam a década, o país e a marca.
        </p>
      </header>
      <div className="flex flex-1 flex-col justify-between gap-5 px-4 pt-5 pb-4">
        {EXEMPLOS.map(({ letras, marcas, texto }) => (
          <div key={letras}>
            <Placa
              letras={letras}
              quantidade={letras.length}
              faixa="EXEMPLO"
              marcas={marcas}
            />
            <p className="mt-1.5 text-center text-[17px] font-medium">
              {texto.antes} <strong>{texto.letra}</strong> {texto.depois}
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
