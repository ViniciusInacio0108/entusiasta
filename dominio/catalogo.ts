import type { Carro } from "./carro";
import { letrasDoNome } from "./nome";

/** O que vem de fora: do arquivo, do banco ou de um backend. */
export type DadosDoCatalogo = {
  carros: Carro[];
  /**
   * Ordem fixa de ids, um por dia. Carros novos entram no fim, para não mudar
   * os dias que já passaram.
   */
  calendario: string[];
  /** Carros que nunca são a resposta, mas existem e valem como palpite. */
  outrosNomes: string[];
};

export type Catalogo = {
  totalDeCarros: number;
  carroPorId: (id: string) => Carro | undefined;
  carroDoDia: (dia: number) => Carro;
  estaNaLista: (letras: string) => boolean;
};

/** Monta o catálogo. Falha logo se os dados não servirem para jogar. */
export function criarCatalogo({
  carros,
  calendario,
  outrosNomes,
}: DadosDoCatalogo): Catalogo {
  const porId = new Map(carros.map((carro) => [carro.id, carro]));
  const nomesValidos = new Set([
    ...carros.map((carro) => carro.letras),
    ...outrosNomes.map(letrasDoNome),
  ]);

  const ordem = calendario.map((id) => {
    const carro = porId.get(id);
    if (!carro) throw new Error(`Carro do calendário fora da lista: ${id}`);
    return carro;
  });
  if (ordem.length === 0) throw new Error("O calendário está vazio.");

  return {
    totalDeCarros: carros.length,
    carroPorId: (id) => porId.get(id),
    carroDoDia: (dia) => {
      const total = ordem.length;
      return ordem[(((dia - 1) % total) + total) % total];
    },
    estaNaLista: (letras) => nomesValidos.has(letras),
  };
}
