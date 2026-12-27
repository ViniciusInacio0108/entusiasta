import type { Carro } from "../carro";
import { Marca, Situacao, TipoDeDica } from "../enums";

export const CHANCES = 5;

/** Compara o palpite com a resposta, letra por letra, como no Termo. */
export function avaliar(palpite: string, resposta: string): Marca[] {
  const marcas: Marca[] = Array.from(palpite, () => Marca.Ausente);
  const sobras = new Map<string, number>();

  for (let i = 0; i < resposta.length; i++) {
    if (palpite[i] === resposta[i]) marcas[i] = Marca.Certa;
    else sobras.set(resposta[i], (sobras.get(resposta[i]) ?? 0) + 1);
  }

  for (let i = 0; i < palpite.length; i++) {
    const restam = sobras.get(palpite[i]) ?? 0;
    if (marcas[i] === Marca.Ausente && restam > 0) {
      marcas[i] = Marca.Fora;
      sobras.set(palpite[i], restam - 1);
    }
  }

  return marcas;
}

const FORCA: Record<Marca, number> = {
  [Marca.Ausente]: 0,
  [Marca.Fora]: 1,
  [Marca.Certa]: 2,
};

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

export function situacaoDaPartida(
  palpites: string[],
  resposta: string,
): Situacao {
  if (palpites.includes(resposta)) return Situacao.Acertou;
  return palpites.length >= CHANCES ? Situacao.Errou : Situacao.Jogando;
}

export type Dica = { titulo: TipoDeDica; valor: string | null };

/** Dicas extras que já aparecem antes do primeiro palpite. */
export const DICAS_NO_COMECO = 1;

/** As primeiras já vêm abertas. Depois, cada erro libera mais uma, nesta ordem. */
export function dicasDoCarro(carro: Carro, erros: number): Dica[] {
  const dicas: [TipoDeDica, string][] = [
    [TipoDeDica.Carroceria, carro.carroceria],
    [TipoDeDica.Decada, carro.decada],
    [TipoDeDica.Pais, carro.pais],
    [TipoDeDica.Marca, carro.marca],
  ];
  return dicas.map(([titulo, valor], i) => ({
    titulo,
    valor: i < DICAS_NO_COMECO + erros ? valor : null,
  }));
}
