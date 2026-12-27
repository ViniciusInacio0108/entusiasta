"use client";

import { useState } from "react";
import type { Carro } from "@/lib/carros";
import { TOTAL_DE_CARROS } from "@/lib/progresso";
import {
  linhasDeEmoji,
  resumoDoResultado,
  textoParaCompartilhar,
  type Resultado as DadosDoResultado,
} from "@/lib/textos";
import { DesenhoCarro, ehIcone } from "./DesenhoCarro";
import { Icone } from "./Icones";
import { Placa } from "./Placa";
import { Sequencias } from "./Sequencias";

async function compartilhar(texto: string): Promise<string | null> {
  const noCelular = window.matchMedia("(pointer: coarse)").matches;
  if (noCelular && navigator.share) {
    try {
      await navigator.share({ text: texto });
      return null;
    } catch (erro) {
      if (erro instanceof DOMException && erro.name === "AbortError") {
        return null;
      }
    }
  }
  try {
    await navigator.clipboard.writeText(texto);
    return "Resultado copiado. É só colar na conversa.";
  } catch {
    return "Não deu para copiar neste navegador.";
  }
}

export function Resultado({
  carro,
  dados,
  carrosNaGaragem,
  aoVerGaragem,
}: {
  carro: Carro;
  dados: DadosDoResultado;
  carrosNaGaragem: number;
  aoVerGaragem: () => void;
}) {
  const [aviso, setAviso] = useState<string | null>(null);
  const acertou = dados.palpites.includes(carro.letras);
  const tentativa = dados.palpites.length;

  return (
    <main className="mx-auto flex min-h-dvh max-w-[480px] flex-col">
      <header
        className={`relative h-[clamp(250px,38dvh,322px)] px-5 pt-7 text-white ${
          acertou ? "bg-azul" : "bg-asfalto"
        }`}
      >
        <h1 className="font-placa text-[42px] leading-[44px] font-bold">
          {!acertou
            ? "Não foi dessa vez"
            : tentativa === 1
              ? "Acertou de primeira!"
              : `Acertou na ${tentativa}ª chance`}
        </h1>
        <div className="absolute inset-x-0 bottom-0 h-[62px] bg-tinta" />
        <div className="absolute inset-x-0 bottom-[26px] mx-auto w-[min(87%,42dvh,340px)]">
          <DesenhoCarro carro={carro} apagado={!acertou} />
        </div>
      </header>

      <div className="relative -mt-5 px-4">
        <Placa
          grande
          letras={carro.letras}
          tamanho={carro.letras.length}
          marcas={
            acertou ? Array.from(carro.letras, () => "certa" as const) : undefined
          }
          faixa={
            acertou
              ? `${carro.marca.toUpperCase()} · ${carro.ano}`
              : "O CARRO ERA"
          }
        />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3.5 px-4 pt-3.5 pb-4">
        <p className="text-lg leading-[25px] font-semibold text-pretty">
          {carro.curiosidade}
        </p>
        {acertou && (
          <p className="flex items-center justify-between gap-3 font-placa text-[19px] leading-6 font-semibold">
            <span>
              {ehIcone(carro) && (
                <span className="mr-2 rounded bg-ouro px-2 py-0.5">Ícone</span>
              )}
              {carro.nome} está na sua garagem
            </span>
            <span className="shrink-0">
              {carrosNaGaragem} de {TOTAL_DE_CARROS}
            </span>
          </p>
        )}
        <div>
          <Sequencias
            dias={dados.diasSeguidos}
            recordeAcertos={dados.recordeAcertos}
          />
          {!acertou && (
            <p className="mt-2 text-[15px] leading-5 font-medium">
              Você jogou hoje, então seus dias seguidos continuam.
            </p>
          )}
        </div>
        <div className="flex items-center justify-between gap-3 rounded-lg bg-white px-4 py-3 font-placa text-[17px] leading-[23px] font-semibold">
          <p>
            {resumoDoResultado(dados).map((linha) => (
              <span key={linha} className="block">
                {linha}
              </span>
            ))}
          </p>
          <div
            aria-hidden="true"
            className={`shrink-0 whitespace-nowrap ${
              carro.letras.length > 7 ? "text-[11px] leading-[14px]" : "text-lg leading-[22px]"
            }`}
          >
            {linhasDeEmoji(dados.palpites, carro.letras).map((linha, i) => (
              <span key={i} className="block">
                {linha}
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <p role="status" className="text-center font-semibold empty:hidden">
            {aviso}
          </p>
          <button
            type="button"
            onClick={async () =>
              setAviso(
                await compartilhar(
                  textoParaCompartilhar(dados, window.location.origin),
                ),
              )
            }
            className="flex h-[54px] items-center justify-center gap-2.5 rounded-lg bg-azul font-placa text-2xl font-bold text-white"
          >
            <Icone nome="compartilhar" tamanho={22} />
            Compartilhar resultado
          </button>
          <button
            type="button"
            onClick={aoVerGaragem}
            className="h-[46px] rounded-lg border-2 border-tinta font-placa text-xl font-bold"
          >
            Ver garagem
          </button>
        </div>
      </div>
    </main>
  );
}
