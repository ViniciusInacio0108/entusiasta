import calendario from "@/dados/calendario.json";
import lista from "@/dados/carros.json";

export type Categoria =
  | "esportivo"
  | "sedan"
  | "hatch"
  | "suv"
  | "perua"
  | "picape"
  | "conversivel"
  | "jipe"
  | "van"
  | "micro";

export type Carro = {
  id: string;
  nome: string;
  /** Nome como aparece na placa: maiúsculas, sem acento, espaço ou hífen. */
  letras: string;
  dica: string;
  decada: string;
  pais: string;
  carroceria: string;
  marca: string;
  curiosidade: string;
  ano: number;
  classico: boolean;
  categoria: Categoria;
  /** Só carros com os dados conferidos entram no calendário. */
  conferido: boolean;
};

export const CARROS = lista as Carro[];

const porId = new Map(CARROS.map((carro) => [carro.id, carro]));
const nomesValidos = new Set(CARROS.map((carro) => carro.letras));

export function carroPorId(id: string): Carro | undefined {
  return porId.get(id);
}

/**
 * O calendário é uma ordem fixa de ids. Carros novos entram no fim,
 * para não mudar os dias que já passaram.
 */
export function carroDoDia(dia: number): Carro {
  const total = calendario.length;
  const indice = (((dia - 1) % total) + total) % total;
  const carro = porId.get(calendario[indice]);
  if (!carro) throw new Error(`Carro fora da lista: ${calendario[indice]}`);
  return carro;
}

export function estaNaLista(letras: string): boolean {
  return nomesValidos.has(letras);
}
