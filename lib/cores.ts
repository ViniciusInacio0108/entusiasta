/** Pintura dos carros. */
export enum Pintura {
  Aco = "#aeb6bc",
  Amarelo = "#f2c230",
  Areia = "#d9d3c0",
  Azul = "#5ba4e6",
  AzulClaro = "#8fc1e3",
  Branco = "#f2f4f5",
  Caramelo = "#d9a066",
  Coral = "#e0605e",
  Dourado = "#d9a441",
  Framboesa = "#e05263",
  Laranja = "#e4572e",
  LaranjaClaro = "#e8803a",
  LaranjaVivo = "#f08a24",
  Ouro = "#f2b705",
  Prata = "#c9cfd4",
  Turquesa = "#4fb3a9",
  Verde = "#6fbf8b",
  Vermelho = "#e0453a",
  VermelhoVivo = "#e0352b",
}

/** Partes do desenho que têm a mesma cor em todos os carros. */
export enum CorDaPeca {
  Teto = "#ffffff",
  Janela = "#1e2a33",
  Linha = "rgba(0, 0, 0, 0.35)",
  Pneu = "#15181b",
  Calota = "#c9cfd4",
  Farol = "#ffe9a8",
}

/** Carro em cinza, para quando a pessoa não acertou. */
export enum CorApagada {
  Lataria = "#8a949d",
  Teto = "#c9d0d6",
}

/** Cor da barra do navegador. É a mesma --color-fundo do globals.css. */
export const COR_DO_NAVEGADOR = "#dde2e6";
