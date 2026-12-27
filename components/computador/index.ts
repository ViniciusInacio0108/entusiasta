import type { Paginas } from "../paginas";
import { ComoJogar } from "./ComoJogar";
import { Garagem } from "./Garagem";
import { JogoDoDia } from "./JogoDoDia";
import { Moldura } from "./Moldura";
import { Resultado } from "./Resultado";

export const computador: Paginas = {
  Moldura,
  ComoJogar,
  JogoDoDia,
  Resultado,
  Garagem,
};
