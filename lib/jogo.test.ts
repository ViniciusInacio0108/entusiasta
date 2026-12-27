import { describe, expect, it } from "vitest";
import calendario from "@/dados/calendario.json";
import { CARROS, carroDoDia, carroPorId } from "./carros";
import { ICONES } from "./desenhos";
import { numeroDoDia } from "./dia";
import { avaliar, dicasDoCarro, marcasDoTeclado, situacaoDaPartida } from "./jogo";
import {
  diasSeguidosAte,
  lerProgresso,
  nivelDaCarteira,
  PROGRESSO_INICIAL,
  registrarPalpite,
  type Progresso,
} from "./progresso";
import { textoParaCompartilhar } from "./textos";

const cores = (palpite: string, resposta: string) =>
  avaliar(palpite, resposta)
    .map((marca) => marca[0])
    .join("");

describe("avaliar", () => {
  it("marca letra certa, fora do lugar e ausente", () => {
    expect(cores("MONZA", "KOMBI")).toBe("fcaaa");
    expect(cores("KOMBI", "KOMBI")).toBe("ccccc");
  });

  it("não marca letra repetida além do que existe na resposta", () => {
    expect(cores("DOBLO", "KOMBI")).toBe("acfaa");
    expect(cores("PASSAT", "TEMPRA")).toBe("ffaaaf");
  });

  it("mantém no teclado a melhor marca de cada letra", () => {
    expect(marcasDoTeclado(["MONZA", "DOBLO"], "KOMBI")).toMatchObject({
      O: "certa",
      M: "fora",
      B: "fora",
      Z: "ausente",
    });
  });
});

describe("partida", () => {
  it("termina no acerto ou na quinta chance", () => {
    expect(situacaoDaPartida(["FUSCA"], "KOMBI")).toBe("jogando");
    expect(situacaoDaPartida(["FUSCA", "KOMBI"], "KOMBI")).toBe("acertou");
    expect(situacaoDaPartida(Array(5).fill("FUSCA"), "KOMBI")).toBe("errou");
  });

  it("libera uma dica por erro", () => {
    const abertas = (erros: number) =>
      dicasDoCarro(CARROS[0], erros).filter((dica) => dica.valor).length;
    expect([0, 1, 4].map(abertas)).toEqual([0, 1, 4]);
  });
});

describe("dados", () => {
  it("só coloca no calendário carros conferidos, sem repetir", () => {
    expect(new Set(calendario).size).toBe(calendario.length);
    for (const id of calendario) expect(carroPorId(id)?.conferido).toBe(true);
  });

  it("não tem dois carros com o mesmo nome na placa", () => {
    expect(new Set(CARROS.map((carro) => carro.letras)).size).toBe(CARROS.length);
    for (const carro of CARROS) expect(carro.letras).toMatch(/^[A-Z0-9]{3,12}$/);
  });

  it("todo ícone existe na lista", () => {
    for (const id of Object.keys(ICONES)) expect(carroPorId(id)).toBeDefined();
  });
});

describe("dia", () => {
  it("vira à meia-noite de Brasília", () => {
    expect(numeroDoDia(new Date("2026-12-28T02:59:00Z"))).toBe(1);
    expect(numeroDoDia(new Date("2026-12-28T03:00:00Z"))).toBe(2);
  });
});

const acertar = (progresso: Progresso, dia: number) =>
  registrarPalpite(progresso, dia, carroDoDia(dia).letras);

const errar = (progresso: Progresso, dia: number) => {
  for (let i = 0; i < 5; i++) progresso = registrarPalpite(progresso, dia, "XXX");
  return progresso;
};

describe("progresso", () => {
  it("conta dias, acertos e garagem", () => {
    const p = acertar(acertar(PROGRESSO_INICIAL, 1), 2);
    expect(p).toMatchObject({ diasSeguidos: 2, recordeAcertos: 2 });
    expect(p.garagem.map((ganho) => ganho.id)).toEqual([
      carroDoDia(2).id,
      carroDoDia(1).id,
    ]);
  });

  it("ao errar, mantém os dias e o recorde e zera os acertos seguidos", () => {
    const p = errar(acertar(PROGRESSO_INICIAL, 1), 2);
    expect(p).toMatchObject({
      diasSeguidos: 2,
      acertosSeguidos: 0,
      recordeAcertos: 1,
    });
    expect(p.garagem).toHaveLength(1);
  });

  it("não conta nada depois que a partida acabou", () => {
    const p = acertar(PROGRESSO_INICIAL, 1);
    expect(acertar(p, 1)).toBe(p);
  });

  it("usa o estepe em um dia perdido, e só uma vez", () => {
    const p = acertar(acertar(PROGRESSO_INICIAL, 1), 3);
    expect(p).toMatchObject({ diasSeguidos: 2, estepes: 0 });
    expect(diasSeguidosAte(p, 5)).toBe(0);
    expect(acertar(p, 5).diasSeguidos).toBe(1);
  });

  it("não cobre dois dias perdidos nem gasta o estepe à toa", () => {
    const p = acertar(acertar(PROGRESSO_INICIAL, 1), 4);
    expect(p).toMatchObject({ diasSeguidos: 1, estepes: 1 });
  });

  it("devolve o estepe ao completar 7 dias seguidos", () => {
    let p = acertar(acertar(PROGRESSO_INICIAL, 1), 3);
    for (let dia = 4; dia <= 7; dia++) p = acertar(p, dia);
    expect(p).toMatchObject({ diasSeguidos: 6, estepes: 0 });
    expect(acertar(p, 8)).toMatchObject({ diasSeguidos: 7, estepes: 1 });
  });

  it("sobe de nível pela garagem", () => {
    expect(nivelDaCarteira(0).atual.nome).toBe("Aprendiz");
    expect(nivelDaCarteira(14).proximo?.nome).toBe("Piloto");
    expect(nivelDaCarteira(60).proximo).toBeNull();
  });

  it("recupera o que foi salvo e ignora dados estragados", () => {
    const p = acertar(PROGRESSO_INICIAL, 1);
    expect(lerProgresso(JSON.stringify(p))).toEqual(p);
    expect(lerProgresso("{quebrado")).toEqual(PROGRESSO_INICIAL);
    expect(lerProgresso('{"versao":1,"garagem":[null,{"id":"x"}]}').garagem).toEqual([]);
  });
});

describe("compartilhar", () => {
  it("não revela o carro", () => {
    const texto = textoParaCompartilhar(
      {
        dia: 27,
        palpites: ["MONZA", "KOMBI"],
        resposta: "KOMBI",
        diasSeguidos: 12,
        recordeAcertos: 8,
      },
      "https://exemplo.com",
    );
    expect(texto).toBe(
      "Entusiasta nº 27\nAcertei na 2ª de 5\n12 dias, recorde de 8 acertos\n\n🟨🟩⬛⬛⬛\n🟩🟩🟩🟩🟩\n\nhttps://exemplo.com",
    );
  });
});
