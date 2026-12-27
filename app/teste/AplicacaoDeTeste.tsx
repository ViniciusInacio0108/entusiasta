"use client";

import { useState } from "react";
import { Jogo } from "@/components/Jogo";
import type { Servicos } from "@/dominio/portas";
import { PROGRESSO_INICIAL } from "@/dominio/regras/progresso";
import { servicos } from "@/externo";
import { relogioDeTeste } from "@/externo/relogio-de-teste";
import { useDia } from "@/hooks/useDia";

const servicosDeTeste: Servicos = { ...servicos, relogio: relogioDeTeste };

const BOTAO = "rounded bg-ouro px-3 py-1 font-bold text-tinta";

/** O jogo com uma barra para pular carros. Só existe no `dev` e no STG. */
export function AplicacaoDeTeste() {
  const dia = useDia(relogioDeTeste);
  // Trocar a chave faz o jogo carregar o progresso de novo.
  const [rodada, setRodada] = useState(0);

  async function recomecar() {
    await servicos.progresso.salvar(PROGRESSO_INICIAL);
    relogioDeTeste.voltarParaHoje();
    setRodada((anterior) => anterior + 1);
  }

  return (
    <>
      <div
        role="region"
        aria-label="Ferramentas de teste"
        className="flex items-center justify-center gap-2 bg-tinta px-3 py-1.5 font-placa text-base text-white"
      >
        <span className="font-semibold">Teste, nº {dia}</span>
        <button
          type="button"
          className={BOTAO}
          onClick={(evento) => {
            // Solta o foco, para o Enter voltar a chutar em vez de pular.
            evento.currentTarget.blur();
            relogioDeTeste.pularDia();
          }}
        >
          Próximo carro
        </button>
        <button
          type="button"
          className={BOTAO}
          onClick={(evento) => {
            evento.currentTarget.blur();
            void recomecar();
          }}
        >
          Zerar tudo
        </button>
      </div>
      <Jogo key={rodada} servicos={servicosDeTeste} />
    </>
  );
}
