export enum NomeDoIcone {
  Ajuda = "ajuda",
  Apagar = "apagar",
  Cadeado = "cadeado",
  Compartilhar = "compartilhar",
  Garagem = "garagem",
  Voltar = "voltar",
}

/** Teclas do teclado físico. Os valores são os de KeyboardEvent.key. */
export enum Tecla {
  Apagar = "Backspace",
  Chutar = "Enter",
  Espaco = " ",
}

export enum TamanhoDaPlaca {
  /** Encolhe em celulares baixos, para caber tudo na tela. */
  Compacta = "compacta",
  Normal = "normal",
  Grande = "grande",
}

/** Cada versão tem a sua pasta em components/. */
export enum Versao {
  Celular = "celular",
  Computador = "computador",
}
