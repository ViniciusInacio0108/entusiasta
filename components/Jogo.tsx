"use client";

import { useDesafio } from "@/hooks/useDesafio";
import { useDia, useProgresso } from "@/lib/armazenamento";
import { carroDoDia } from "@/lib/carros";
import { Tela } from "@/lib/enums";
import { montarGaragem } from "@/regras/garagem";
import type { Progresso } from "@/regras/progresso";
import { montarResultado } from "@/regras/resultado";
import { ComoJogar } from "./ComoJogar";
import { Garagem } from "./Garagem";
import { JogoDoDia } from "./JogoDoDia";
import { Resultado } from "./Resultado";

export function Jogo() {
  const progresso = useProgresso();
  const dia = useDia();

  if (!progresso || dia === null) {
    return (
      <main className="mx-auto max-w-[480px] px-4 py-3">
        <h1 className="font-placa text-[26px] font-bold">Entusiasta</h1>
        <p className="font-medium">Um carro por dia, uma dica e 5 chances.</p>
      </main>
    );
  }

  // A chave zera o que estava sendo digitado quando o dia vira.
  return <Desafio key={dia} progresso={progresso} dia={dia} />;
}

/** Escolhe a página e entrega a ela os dados já prontos. */
function Desafio({ progresso, dia }: { progresso: Progresso; dia: number }) {
  const carro = carroDoDia(dia);
  const { tela, irPara, ...desafio } = useDesafio(progresso, dia, carro);

  switch (tela) {
    case Tela.ComoJogar:
      return <ComoJogar aoJogar={() => irPara(Tela.Jogo)} />;
    case Tela.Garagem:
      return (
        <Garagem
          garagem={montarGaragem(progresso, dia)}
          aoVoltar={() => irPara(Tela.Jogo)}
        />
      );
    case Tela.Resultado:
      return (
        <Resultado
          carro={carro}
          resultado={montarResultado(progresso, dia, carro)}
          aoVerGaragem={() => irPara(Tela.Garagem)}
        />
      );
    case Tela.Jogo:
      return <JogoDoDia {...desafio} aoNavegar={irPara} />;
  }
}
