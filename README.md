# Entusiasta

Aplicação para quem gosta realmente de carros se divertir um pouco.

Todo dia tem um carro novo, igual para todo mundo. O jogador começa com uma
dica e tem 5 chances de acertar o nome. Cada erro libera mais uma dica, e cada
acerto coloca o carro na garagem.

## Rodar no computador

Precisa do Node.js 22 ou mais novo.

```bash
npm install
npm run dev
```

Depois, abra http://localhost:3000.

| Comando | O que faz |
| --- | --- |
| `npm test` | Testa as regras do jogo |
| `npm run lint` | Confere o código |
| `npm run build` | Gera o site estático na pasta `out/` |

## Onde fica cada coisa

- `dados/carros.json`: os carros, com dicas e curiosidade. A origem é a planilha
  "Carros do jogo de letras".
- `dados/calendario.json`: a ordem dos carros. **Coloque carros novos no fim**,
  para não mudar os dias que já passaram.
- `lib/dia.ts`: `DIA_INICIAL` é a data do desafio nº 1. Ajuste no lançamento.
- `lib/jogo.ts` e `lib/progresso.ts`: as regras.
- `lib/desenhos.ts`: um desenho por categoria e os 20 ícones personalizados.

## Regras

- O dia vira à meia-noite de Brasília.
- Os dias seguidos contam mesmo quando o jogador erra.
- O estepe cobre um dia sem jogar. O jogador começa com um e ganha outro a cada
  7 dias seguidos, guardando no máximo um.
- Os acertos seguidos voltam a zero no erro, mas o recorde fica.
- Níveis: Aprendiz, Motorista (5 carros), Piloto (20) e Lenda (60).

O progresso fica só no navegador, então some se a pessoa limpar os dados ou
trocar de aparelho.
