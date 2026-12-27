import { Marca } from "../enums";
import type { Progresso } from "./progresso";

export type Exemplo = {
  letras: string;
  /** Uma marca por letra. Só a letra explicada recebe cor. */
  marcas: (Marca | undefined)[];
  /** O texto fica em volta da letra: antes, letra, depois. */
  texto: { antes: string; letra: string; depois: string };
};

function exemplo(
  letras: string,
  posicao: number,
  marca: Marca,
  antes: string,
  depois: string,
): Exemplo {
  return {
    letras,
    marcas: Array.from(letras, (_, i) => (i === posicao ? marca : undefined)),
    texto: { antes, letra: letras[posicao], depois },
  };
}

export const EXEMPLOS: Exemplo[] = [
  exemplo("OPALA", 0, Marca.Certa, "O", "está no lugar certo."),
  exemplo("PASSAT", 5, Marca.Fora, "Tem", "no nome, em outro lugar."),
  exemplo("CORSA", 0, Marca.Ausente, "Não tem", "no nome."),
];

export const EXPLICACAO = {
  titulo: "Descubra o carro do dia",
  texto:
    "Você começa com uma dica e a carroceria, e tem 5 chances. Os três primeiros erros liberam a década, o país e a marca.",
};

/** A explicação abre sozinha só na primeira visita. */
export function marcarComoVisto(progresso: Progresso): Progresso {
  return progresso.viuComoJogar
    ? progresso
    : { ...progresso, viuComoJogar: true };
}
