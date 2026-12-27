import type { Carro } from "./carros";

export const CHANCES = 5;

export type Marca = "certa" | "fora" | "ausente";

/** Compara o palpite com a resposta, letra por letra, como no Termo. */
export function avaliar(palpite: string, resposta: string): Marca[] {
  const marcas: Marca[] = Array.from(palpite, () => "ausente");
  const sobras = new Map<string, number>();

  for (let i = 0; i < resposta.length; i++) {
    if (palpite[i] === resposta[i]) marcas[i] = "certa";
    else sobras.set(resposta[i], (sobras.get(resposta[i]) ?? 0) + 1);
  }

  for (let i = 0; i < palpite.length; i++) {
    const restam = sobras.get(palpite[i]) ?? 0;
    if (marcas[i] === "ausente" && restam > 0) {
      marcas[i] = "fora";
      sobras.set(palpite[i], restam - 1);
    }
  }

  return marcas;
}

const FORCA: Record<Marca, number> = { ausente: 0, fora: 1, certa: 2 };

/** Melhor resultado de cada letra já usada, para colorir o teclado. */
export function marcasDoTeclado(
  palpites: string[],
  resposta: string,
): Record<string, Marca> {
  const teclas: Record<string, Marca> = {};
  for (const palpite of palpites) {
    avaliar(palpite, resposta).forEach((marca, i) => {
      const letra = palpite[i];
      const atual = teclas[letra];
      if (!atual || FORCA[marca] > FORCA[atual]) teclas[letra] = marca;
    });
  }
  return teclas;
}

export type Situacao = "jogando" | "acertou" | "errou";

export function situacaoDaPartida(
  palpites: string[],
  resposta: string,
): Situacao {
  if (palpites.includes(resposta)) return "acertou";
  return palpites.length >= CHANCES ? "errou" : "jogando";
}

export type Dica = { titulo: string; valor: string | null };

/** Cada erro libera mais uma dica, nesta ordem. */
export function dicasDoCarro(carro: Carro, erros: number): Dica[] {
  const dicas: [string, string][] = [
    ["Década", carro.decada],
    ["País", carro.pais],
    ["Carroceria", carro.carroceria],
    ["Marca", carro.marca],
  ];
  return dicas.map(([titulo, valor], i) => ({
    titulo,
    valor: i < erros ? valor : null,
  }));
}
