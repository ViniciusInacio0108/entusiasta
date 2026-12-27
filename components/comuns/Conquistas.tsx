import type { PropsDaGaragem } from "../paginas";

export function Conquistas({ garagem }: Pick<PropsDaGaragem, "garagem">) {
  return (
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
  );
}
