"use client";

import { Jogo } from "@/components/Jogo";
import { servicos } from "@/externo";

/** Junta o jogo com os serviços de verdade. */
export function Aplicacao() {
  return <Jogo servicos={servicos} />;
}
