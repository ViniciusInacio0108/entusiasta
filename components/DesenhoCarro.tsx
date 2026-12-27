import type { Carro } from "@/lib/carros";
import { DESENHOS_CATEGORIA, ICONES } from "@/lib/desenhos";

const CORES = [
  "#e4572e",
  "#f2b705",
  "#f2f4f5",
  "#e05263",
  "#5ba4e6",
  "#6fbf8b",
  "#d9a066",
  "#4fb3a9",
];

const CHAO = 80.5;

export function ehIcone(carro: Carro): boolean {
  return carro.id in ICONES;
}

function corDoCarro(id: string): string {
  let soma = 0;
  for (const letra of id) soma = (soma * 31 + letra.charCodeAt(0)) % 9973;
  return CORES[soma % CORES.length];
}

export function DesenhoCarro({
  carro,
  apagado = false,
}: {
  carro: Carro;
  /** Versão em cinza, para quando a pessoa não acertou. */
  apagado?: boolean;
}) {
  const icone = ICONES[carro.id];
  const desenho = icone ?? DESENHOS_CATEGORIA[carro.categoria];
  const cor = apagado ? "#8a949d" : (icone?.cor ?? corDoCarro(carro.id));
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
