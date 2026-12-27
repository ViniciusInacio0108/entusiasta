import type { Carro } from "@/dominio/carro";
import { CorDaPeca } from "@/lib/cores";
import { coresDoDesenho, desenhoDoCarro } from "@/lib/desenhos";
import { EstadoDoDesenho } from "@/dominio/enums";

const CHAO = 80.5;

export function DesenhoCarro({
  carro,
  estado = EstadoDoDesenho.Normal,
}: {
  carro: Carro;
  estado?: EstadoDoDesenho;
}) {
  const desenho = desenhoDoCarro(carro);
  const { lataria, teto } = coresDoDesenho(carro, estado);
  const centro = CHAO - desenho.raio;

  return (
    <svg viewBox="-4 4 208 84" aria-hidden="true" className="block w-full">
      <path d={desenho.corpo} fill={lataria} />
      {desenho.teto && <path d={desenho.teto} fill={teto} />}
      {desenho.janelas.map((d) => (
        <path key={d} d={d} fill={CorDaPeca.Janela} />
      ))}
      {desenho.linhas.map((d) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke={CorDaPeca.Linha}
          strokeWidth={1.4}
        />
      ))}
      {desenho.rodas.map((x) => (
        <g key={x}>
          <circle cx={x} cy={centro} r={desenho.raio} fill={CorDaPeca.Pneu} />
          <circle cx={x} cy={centro} r={desenho.raio * 0.48} fill={CorDaPeca.Calota} />
        </g>
      ))}
      <rect
        x={desenho.farol[0]}
        y={desenho.farol[1]}
        width={6}
        height={6}
        rx={3}
        fill={CorDaPeca.Farol}
      />
    </svg>
  );
}
