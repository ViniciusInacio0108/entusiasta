"use client";

import type { Catalogo } from "@/dominio/catalogo";
import { Tela } from "@/dominio/enums";
import type { Servicos } from "@/dominio/portas";
import { montarGaragem } from "@/dominio/regras/garagem";
import type { Progresso } from "@/dominio/regras/progresso";
import { montarResultado } from "@/dominio/regras/resultado";
import { useDados } from "@/hooks/useDados";
import { useDesafio } from "@/hooks/useDesafio";
import { useDia } from "@/hooks/useDia";
import { Abertura } from "./Abertura";
import { ComoJogar } from "./ComoJogar";
import { Garagem } from "./Garagem";
import { JogoDoDia } from "./JogoDoDia";
import { Resultado } from "./Resultado";

export function Jogo({ servicos }: { servicos: Servicos }) {
  const { catalogo, progresso, falhou, salvar, tentarDeNovo } =
    useDados(servicos);
  const dia = useDia();

  if (!catalogo || !progresso || dia === null) {
    return <Abertura falhou={falhou} aoTentarDeNovo={tentarDeNovo} />;
  }

  // A chave zera o que estava sendo digitado quando o dia vira.
  return (
    <Desafio
      key={dia}
      progresso={progresso}
      salvar={salvar}
      dia={dia}
      catalogo={catalogo}
      compartilhar={servicos.compartilhar}
    />
  );
}

/** Escolhe a página e entrega a ela os dados já prontos. */
function Desafio({
  progresso,
  salvar,
  dia,
  catalogo,
  compartilhar,
}: {
  progresso: Progresso;
  salvar: (progresso: Progresso) => void;
  dia: number;
  catalogo: Catalogo;
  compartilhar: Servicos["compartilhar"];
}) {
  const carro = catalogo.carroDoDia(dia);
  const { tela, irPara, ...desafio } = useDesafio({
    progresso,
    salvar,
    dia,
    carro,
    catalogo,
  });

  switch (tela) {
    case Tela.ComoJogar:
      return <ComoJogar aoJogar={() => irPara(Tela.Jogo)} />;
    case Tela.Garagem:
      return (
        <Garagem
          garagem={montarGaragem(progresso, dia, catalogo)}
          aoVoltar={() => irPara(Tela.Jogo)}
        />
      );
    case Tela.Resultado:
      return (
        <Resultado
          carro={carro}
          resultado={montarResultado(progresso, dia, carro, catalogo)}
          compartilhar={compartilhar}
          aoVerGaragem={() => irPara(Tela.Garagem)}
        />
      );
    case Tela.Jogo:
      return <JogoDoDia {...desafio} aoNavegar={irPara} />;
  }
}
