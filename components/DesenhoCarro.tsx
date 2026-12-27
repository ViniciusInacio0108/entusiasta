import type { Carro } from "@/lib/carros";
import { corDoCarro, desenhoDoCarro } from "@/lib/desenhos";

const CHAO = 80.5;

export function DesenhoCarro({
  carro,
  apagado = false,
}: {
  carro: Carro;
  /** Versão em cinza, para quando a pessoa não acertou. */
  apagado?: boolean;
}) {
  const desenho = desenhoDoCarro(carro);
  const cor = apagado ? "#8a949d" : corDoCarro(carro);
  const centro = CHAO - desenho.raio;

  return (
    <svg viewBox="-4 4 208 84" aria-hidden="true" className="block w-full">
      <path d={desenho.corpo} fill={cor} />
      {desenho.teto && (
        <path d={desenho.teto} fill={apagado ? "#c9d0d6" : "#fff"} />
      )}
      {desenho.janelas.map((d) => (
        <path key={d} d={d} fill="#1e2a33" />
      ))}
      {desenho.linhas.map((d) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke="rgba(0, 0, 0, 0.35)"
          strokeWidth={1.4}
        />
      ))}
      {desenho.rodas.map((x) => (
        <g key={x}>
          <circle cx={x} cy={centro} r={desenho.raio} fill="#15181b" />
          <circle cx={x} cy={centro} r={desenho.raio * 0.48} fill="#c9cfd4" />
        </g>
      ))}
      <rect
        x={desenho.farol[0]}
        y={desenho.farol[1]}
        width={6}
        height={6}
        rx={3}
        fill="#ffe9a8"
      />
    </svg>
  );
}
