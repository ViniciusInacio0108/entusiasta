/** Resultado de cada letra de um palpite. */
export enum Marca {
  Certa = "certa",
  Fora = "fora",
  Ausente = "ausente",
}

export enum Situacao {
  Jogando = "jogando",
  Acertou = "acertou",
  Errou = "errou",
}

export enum Tela {
  ComoJogar = "como-jogar",
  Jogo = "jogo",
  Resultado = "resultado",
  Garagem = "garagem",
}

/** Os valores são os mesmos do campo "categoria" em dados/carros.json. */
export enum Categoria {
  Esportivo = "esportivo",
  Seda = "sedan",
  Hatch = "hatch",
  Suv = "suv",
  Perua = "perua",
  Picape = "picape",
  Conversivel = "conversivel",
  Jipe = "jipe",
  Van = "van",
  Microcarro = "micro",
}

/** Dicas liberadas a cada erro. O valor é o título que aparece na tela. */
export enum TipoDeDica {
  Decada = "Década",
  Pais = "País",
  Carroceria = "Carroceria",
  Marca = "Marca",
}

/** Motivos para recusar um palpite sem gastar a chance. */
export enum PalpiteRecusado {
  Incompleto = "incompleto",
  Repetido = "repetido",
  ForaDaLista = "fora-da-lista",
}

/** Níveis da carteira de motorista. O valor é o nome que aparece na tela. */
export enum Nivel {
  Aprendiz = "Aprendiz",
  Motorista = "Motorista",
  Piloto = "Piloto",
  Lenda = "Lenda",
}

/** O valor é o nome que aparece na tela. */
export enum Conquista {
  SeteDias = "7 dias seguidos",
  DePrimeira = "Acertou de primeira",
  TrintaDias = "30 dias seguidos",
}

export enum Compartilhamento {
  Enviado = "enviado",
  Copiado = "copiado",
  Falhou = "falhou",
}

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
}

export enum EstadoDoDesenho {
  Normal = "normal",
  /** Em cinza, para quando a pessoa não acertou. */
  Apagado = "apagado",
}

export enum EstadoDaPlaca {
  Normal = "normal",
  /** Chances que ainda não foram usadas. */
  Apagada = "apagada",
}

export enum TamanhoDaPlaca {
  Normal = "normal",
  Grande = "grande",
}

/** Placa dos carros na garagem. */
export enum TipoDePlaca {
  Comum = "comum",
  /** Placa preta, dos clássicos. */
  Colecao = "colecao",
}

/** Erros do navegador que o jogo trata. Os valores são os de DOMException.name. */
export enum ErroDoNavegador {
  Cancelado = "AbortError",
}
