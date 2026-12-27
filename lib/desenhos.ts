import type { Carro } from "./carros";
import { CorApagada, CorDaPeca, Pintura } from "./cores";
import { Categoria, EstadoDoDesenho } from "./enums";

/** Silhueta de perfil, com a frente para a esquerda, em uma área de 200 x 90. */
export type Desenho = {
  corpo: string;
  teto?: string;
  janelas: string[];
  linhas: string[];
  rodas: number[];
  raio: number;
  farol: number[];
};

/** Um desenho por categoria, usado pela maioria dos carros. */
export const DESENHOS_CATEGORIA: Record<Categoria, Desenho> = {
  [Categoria.Esportivo]: {
    "corpo": "M6 62 L8 54 Q10 49 22 47 L78 40 L102 27 Q106 24 114 24 L126 24 Q134 24 144 28 L178 38 Q190 41 191 47 L190 61 Q189 66 183 66 L14 67 Q6 67 6 62 Z M168 38 L171 31 L164 31 L164 27 L191 26 L191 30 L177 31 L175 39 Z",
    "janelas": [
      "M88 40 L106 29 L122 28 L124 40 Z",
      "M129 28 Q136 29 142 32 L154 39 L130 40 Z"
    ],
    "linhas": [
      "M84 42 L88 64",
      "M127 42 L130 64",
      "M134 50 L150 47 L148 55 L136 56 Z"
    ],
    "rodas": [
      42,
      156
    ],
    "raio": 13.5,
    "farol": [
      8,
      52
    ]
  },
  [Categoria.Seda]: {
    "corpo": "M8 58 L10 47 Q11 42 20 41 L62 38 L82 21 Q86 17 94 17 L122 17 Q130 17 136 22 L154 37 L184 40 Q191 41 191 48 L191 60 Q190 66 184 66 L16 66 Q8 66 8 58 Z",
    "janelas": [
      "M71 37 L86 23 L104 22 L104 37 Z",
      "M109 22 L122 22 Q128 22 132 26 L145 37 L109 37 Z"
    ],
    "linhas": [
      "M66 39 L66 64",
      "M107 39 L107 64",
      "M10 50 L190 50"
    ],
    "rodas": [
      44,
      154
    ],
    "raio": 13.5,
    "farol": [
      9,
      44
    ]
  },
  [Categoria.Hatch]: {
    "corpo": "M20 60 L21 48 Q22 43 32 41 L68 37 L88 19 Q92 15 100 15 L150 15 Q157 15 161 21 L173 40 Q177 44 177 50 L177 61 Q177 66 171 66 L27 66 Q20 66 20 60 Z",
    "janelas": [
      "M77 36 L92 21 L112 20 L112 36 Z",
      "M117 20 L146 20 Q152 20 155 24 L162 36 L117 36 Z"
    ],
    "linhas": [
      "M73 38 L73 64",
      "M115 38 L115 64",
      "M22 51 L176 51"
    ],
    "rodas": [
      52,
      148
    ],
    "raio": 13.5,
    "farol": [
      21,
      45
    ]
  },
  [Categoria.Suv]: {
    "corpo": "M10 58 L11 44 Q12 38 22 37 L56 34 L74 14 Q77 11 84 11 L172 11 Q180 11 182 18 L187 38 L188 58 Q188 64 182 64 L16 64 Q10 64 10 58 Z",
    "janelas": [
      "M65 33 L79 16 L100 16 L100 33 Z",
      "M105 16 L136 16 L136 33 L105 33 Z",
      "M141 16 L170 16 Q175 16 176 20 L180 33 L141 33 Z"
    ],
    "linhas": [
      "M62 36 L62 62",
      "M103 36 L103 62",
      "M138 36 L138 52",
      "M11 48 L188 48"
    ],
    "rodas": [
      46,
      152
    ],
    "raio": 15,
    "farol": [
      11,
      41
    ]
  },
  [Categoria.Perua]: {
    "corpo": "M8 58 L10 47 Q11 42 20 41 L60 38 L80 20 Q84 16 92 16 L168 16 Q176 16 179 21 L190 42 L191 60 Q190 66 184 66 L16 66 Q8 66 8 58 Z",
    "janelas": [
      "M69 37 L84 21 L102 21 L102 37 Z",
      "M107 21 L138 21 L138 37 L107 37 Z",
      "M143 21 L167 21 Q171 21 173 25 L179 37 L143 37 Z"
    ],
    "linhas": [
      "M64 39 L64 64",
      "M105 39 L105 64",
      "M140 39 L140 52",
      "M10 50 L190 50"
    ],
    "rodas": [
      44,
      154
    ],
    "raio": 13.5,
    "farol": [
      9,
      44
    ]
  },
  [Categoria.Picape]: {
    "corpo": "M8 58 L9 45 Q10 39 20 38 L56 36 L74 17 Q77 14 84 14 L112 14 Q119 14 120 20 L122 38 L190 38 L191 58 Q191 64 185 64 L14 64 Q8 64 8 58 Z",
    "janelas": [
      "M65 35 L79 19 L94 19 L94 35 Z",
      "M99 19 L110 19 Q114 19 115 23 L116 35 L99 35 Z"
    ],
    "linhas": [
      "M61 37 L61 62",
      "M122 38 L122 62",
      "M122 45 L190 45"
    ],
    "rodas": [
      44,
      156
    ],
    "raio": 15,
    "farol": [
      9,
      42
    ]
  },
  [Categoria.Conversivel]: {
    "corpo": "M8 60 L10 48 Q11 43 22 42 L78 39 L122 41 Q126 36 134 37 L182 41 Q191 42 191 49 L190 61 Q189 66 184 66 L16 66 Q8 66 8 60 Z",
    "janelas": [
      "M77 40 L97 20 L102 20 L89 40 Z",
      "M108 41 Q107 27 114 27 Q121 27 121 41 Z"
    ],
    "linhas": [
      "M82 41 L84 64",
      "M124 42 L126 64",
      "M10 51 L190 51"
    ],
    "rodas": [
      42,
      154
    ],
    "raio": 13.5,
    "farol": [
      9,
      45
    ]
  },
  [Categoria.Jipe]: {
    "corpo": "M18 56 L18 38 Q18 35 22 35 L70 34 L74 12 Q75 9 79 9 L172 9 Q177 9 177 14 L179 56 Q179 60 175 60 L22 60 Q18 60 18 56 Z",
    "janelas": [
      "M78 32 L81 15 L104 15 L104 32 Z",
      "M110 15 L136 15 L136 32 L110 32 Z",
      "M142 15 L170 15 L171 32 L142 32 Z",
      "M179 22 L185 22 Q188 22 188 25 L188 45 Q188 48 185 48 L179 48 Z"
    ],
    "linhas": [
      "M72 35 L72 58",
      "M107 35 L107 58",
      "M139 35 L139 58",
      "M18 45 L178 45"
    ],
    "rodas": [
      48,
      150
    ],
    "raio": 16,
    "farol": [
      18,
      38
    ]
  },
  [Categoria.Van]: {
    "corpo": "M12 58 L14 44 Q16 38 26 34 L52 14 Q57 10 66 10 L176 10 Q186 10 187 20 L189 58 Q189 65 183 65 L18 65 Q12 65 12 58 Z",
    "janelas": [
      "M38 33 L58 17 L74 16 L74 33 Z",
      "M80 16 L126 16 L126 33 L80 33 Z",
      "M132 16 L174 16 Q180 16 181 21 L182 33 L132 33 Z"
    ],
    "linhas": [
      "M34 36 L36 62",
      "M77 36 L77 62",
      "M129 36 L129 62",
      "M80 42 L186 42"
    ],
    "rodas": [
      46,
      154
    ],
    "raio": 13.5,
    "farol": [
      14,
      45
    ]
  },
  [Categoria.Microcarro]: {
    "corpo": "M52 60 Q50 30 72 18 Q86 11 106 13 Q132 16 140 38 Q148 46 148 60 Q148 66 142 66 L58 66 Q52 66 52 60 Z",
    "janelas": [
      "M66 36 Q70 22 88 19 L96 19 L96 36 Z",
      "M102 19 Q122 20 129 36 L102 36 Z"
    ],
    "linhas": [
      "M99 38 L99 64",
      "M53 48 L146 48"
    ],
    "rodas": [
      72,
      130
    ],
    "raio": 11,
    "farol": [
      53,
      44
    ]
  }
};

/** Carros famosos, com desenho e cor próprios. A chave é o id do carro. */
export const ICONES: Record<string, Desenho & { cor: Pintura }> = {
  "fusca": {
    "cor": Pintura.AzulClaro,
    "corpo": "M16 64 Q17 47 34 43 Q50 40 66 40 Q78 14 106 14 Q140 15 158 40 Q180 45 183 64 Q183 69 176 69 L24 69 Q16 69 16 64 Z",
    "janelas": [
      "M74 39 Q84 21 102 20 L102 39 Z",
      "M108 20 Q130 21 142 39 L108 39 Z"
    ],
    "linhas": [
      "M105 18 L105 66",
      "M69 66 Q68 44 44 44",
      "M132 66 Q134 44 158 46"
    ],
    "rodas": [
      45,
      155
    ],
    "raio": 13.5,
    "farol": [
      17,
      50
    ]
  },
  "kombi": {
    "cor": Pintura.Laranja,
    "corpo": "M12 66 L12 44 Q14 17 32 13 Q38 11 48 11 L172 11 Q187 12 188 28 L189 66 Q189 70 184 70 L18 70 Q12 70 12 66 Z",
    "teto": "M12 45 L12 44 Q14 17 32 13 Q38 11 48 11 L172 11 Q187 12 188 28 L188.5 45 Z",
    "janelas": [
      "M20 40 Q22 22 32 19 L42 19 L42 40 Z",
      "M48 19 L76 19 L76 40 L48 40 Z",
      "M82 19 L112 19 L112 40 L82 40 Z",
      "M118 19 L148 19 L148 40 L118 40 Z",
      "M154 19 L174 19 Q181 20 182 28 L182 40 L154 40 Z"
    ],
    "linhas": [
      "M45 14 L45 68",
      "M79 14 L79 68",
      "M115 14 L115 68"
    ],
    "rodas": [
      46,
      156
    ],
    "raio": 13.5,
    "farol": [
      12,
      52
    ]
  },
  "opala": {
    "cor": Pintura.Dourado,
    "corpo": "M8 60 L9 46 Q10 41 20 41 L72 39 L90 21 Q94 18 102 18 L124 18 Q134 18 142 24 L164 39 L188 42 Q192 43 192 49 L191 61 Q190 66 184 66 L16 66 Q8 66 8 60 Z",
    "janelas": [
      "M80 38 L94 23 L112 23 L112 38 Z",
      "M117 23 L128 23 Q134 23 139 27 L153 38 L117 38 Z"
    ],
    "linhas": [
      "M74 40 L74 64",
      "M118 40 L118 64",
      "M10 50 L190 50"
    ],
    "rodas": [
      42,
      154
    ],
    "raio": 13.5,
    "farol": [
      9,
      45
    ]
  },
  "brasilia": {
    "cor": Pintura.Amarelo,
    "corpo": "M14 60 L14 45 Q15 41 24 40 L58 38 L76 19 Q80 15 88 15 L140 15 Q147 15 152 20 L178 42 Q182 45 182 50 L182 60 Q182 66 176 66 L20 66 Q14 66 14 60 Z",
    "janelas": [
      "M66 37 L81 20 L94 19 L94 37 Z",
      "M99 19 L124 19 L124 37 L99 37 Z",
      "M129 19 L139 19 Q144 19 148 23 L164 37 L129 37 Z"
    ],
    "linhas": [
      "M96 39 L96 64",
      "M62 39 L62 62",
      "M15 52 L182 52"
    ],
    "rodas": [
      46,
      152
    ],
    "raio": 13.5,
    "farol": [
      14,
      43
    ]
  },
  "maverick": {
    "cor": Pintura.Laranja,
    "corpo": "M6 60 L8 45 Q9 41 18 41 L80 39 L100 22 Q104 18 112 18 L126 18 Q134 18 142 22 L180 39 Q190 41 191 47 L190 61 Q189 66 184 66 L14 66 Q6 66 6 60 Z",
    "janelas": [
      "M89 38 L104 23 L122 22 L122 38 Z",
      "M127 22 Q134 22 140 25 L160 37 L127 38 Z"
    ],
    "linhas": [
      "M84 40 L84 64",
      "M125 40 L127 64",
      "M10 57 L188 55",
      "M10 54 L188 52"
    ],
    "rodas": [
      42,
      154
    ],
    "raio": 13.5,
    "farol": [
      8,
      44
    ]
  },
  "chevette": {
    "cor": Pintura.Areia,
    "corpo": "M16 60 L17 47 Q18 42 27 41 L66 39 L84 21 Q88 17 96 17 L124 17 Q131 17 136 22 L152 38 L174 40 Q180 41 180 47 L180 60 Q180 66 174 66 L22 66 Q16 66 16 60 Z",
    "janelas": [
      "M75 38 L89 22 L106 21 L106 38 Z",
      "M111 21 L123 21 Q129 21 132 25 L144 38 L111 38 Z"
    ],
    "linhas": [
      "M71 40 L71 64",
      "M109 40 L109 64",
      "M18 51 L179 51"
    ],
    "rodas": [
      48,
      150
    ],
    "raio": 13.5,
    "farol": [
      17,
      44
    ]
  },
  "karmann-ghia": {
    "cor": Pintura.Coral,
    "corpo": "M10 60 Q9 48 24 45 Q46 40 72 40 Q88 19 112 19 Q136 19 154 38 Q180 42 187 56 Q188 66 180 66 L18 66 Q10 66 10 60 Z",
    "janelas": [
      "M81 39 Q94 24 110 23 L110 39 Z",
      "M115 23 Q132 24 143 38 L115 39 Z"
    ],
    "linhas": [
      "M77 41 L79 64",
      "M113 41 L115 64",
      "M126 64 Q128 46 154 44"
    ],
    "rodas": [
      45,
      154
    ],
    "raio": 13.5,
    "farol": [
      13,
      48
    ]
  },
  "puma-gte": {
    "cor": Pintura.Ouro,
    "corpo": "M10 60 Q10 50 26 47 Q52 42 80 41 Q96 24 118 24 Q138 25 178 42 Q188 46 188 56 Q188 66 180 66 L18 66 Q10 66 10 60 Z",
    "janelas": [
      "M90 40 Q102 28 118 28 L120 40 Z"
    ],
    "linhas": [
      "M86 42 L88 64",
      "M123 42 L125 64",
      "M130 31 L133 41",
      "M138 34 L141 42",
      "M146 37 L149 43"
    ],
    "rodas": [
      45,
      154
    ],
    "raio": 13.5,
    "farol": [
      13,
      50
    ]
  },
  "gol-gti": {
    "cor": Pintura.Prata,
    "corpo": "M14 60 L15 47 Q16 43 25 42 L66 39 L86 20 Q90 16 98 16 L142 16 Q149 16 153 21 L172 42 Q176 45 176 50 L176 60 Q176 66 170 66 L20 66 Q14 66 14 60 Z M148 17 L166 21 L165 26 L154 25 Z",
    "janelas": [
      "M76 38 L91 21 L116 20 L116 38 Z",
      "M121 20 L140 20 Q145 20 148 24 L159 38 L121 38 Z"
    ],
    "linhas": [
      "M71 40 L71 64",
      "M119 40 L119 64",
      "M15 53 L176 53",
      "M15 56 L176 56"
    ],
    "rodas": [
      48,
      148
    ],
    "raio": 13.5,
    "farol": [
      15,
      45
    ]
  },
  "charger": {
    "cor": Pintura.LaranjaClaro,
    "corpo": "M6 60 L7 44 Q8 41 16 41 L84 39 L104 21 Q108 18 116 18 L128 18 Q138 18 148 24 L176 38 L188 39 Q193 40 192 46 L191 61 Q190 66 184 66 L14 66 Q6 66 6 60 Z",
    "janelas": [
      "M93 38 L108 23 L126 22 L126 38 Z",
      "M131 22 Q138 23 144 26 L160 37 L131 38 Z"
    ],
    "linhas": [
      "M88 40 L88 64",
      "M129 40 L131 64",
      "M168 40 L166 64",
      "M173 40 L171 64"
    ],
    "rodas": [
      41,
      152
    ],
    "raio": 13.5,
    "farol": [
      7,
      44
    ]
  },
  "skyline": {
    "cor": Pintura.Azul,
    "corpo": "M8 60 L9 47 Q10 43 19 42 L70 39 L90 22 Q94 18 102 18 L130 18 Q138 18 144 23 L164 37 L186 39 Q191 40 191 46 L190 61 Q189 66 184 66 L14 66 Q8 66 8 60 Z M168 39 L170 30 L161 30 L161 26 L193 24 L193 29 L179 30 L177 40 Z",
    "janelas": [
      "M79 38 L95 24 L118 23 L118 38 Z",
      "M123 23 L130 23 Q136 23 140 27 L153 37 L123 38 Z"
    ],
    "linhas": [
      "M74 40 L74 64",
      "M121 40 L121 64",
      "M58 60 L138 60",
      "M10 50 L190 50"
    ],
    "rodas": [
      43,
      154
    ],
    "raio": 14.5,
    "farol": [
      9,
      45
    ]
  },
  "mustang": {
    "cor": Pintura.Vermelho,
    "corpo": "M6 60 L8 44 Q9 40 18 40 L86 39 L106 22 Q110 19 116 19 L130 19 Q136 19 142 24 L166 38 L186 39 Q192 40 191 46 L190 61 Q189 66 184 66 L14 66 Q6 66 6 60 Z",
    "janelas": [
      "M95 38 L110 25 L126 25 L126 38 Z",
      "M131 25 Q136 25 140 28 L154 38 L131 38 Z"
    ],
    "linhas": [
      "M88 40 L86 64",
      "M130 40 L132 64",
      "M88 52 L144 52 L148 46"
    ],
    "rodas": [
      40,
      154
    ],
    "raio": 13.5,
    "farol": [
      9,
      45
    ]
  },
  "countach": {
    "cor": Pintura.Ouro,
    "corpo": "M5 63 L7 59 L68 37 L98 23 Q101 21 106 21 L126 22 L188 36 Q192 38 191 44 L188 62 Q187 66 181 66 L12 67 Q5 67 5 63 Z",
    "janelas": [
      "M76 38 L100 26 L118 26 L120 38 Z"
    ],
    "linhas": [
      "M124 26 L132 64",
      "M74 40 L80 65",
      "M136 36 L160 38 L158 48 L138 46 Z",
      "M20 58 L186 52"
    ],
    "rodas": [
      42,
      156
    ],
    "raio": 13.5,
    "farol": [
      8,
      56
    ]
  },
  "f40": {
    "cor": Pintura.VermelhoVivo,
    "corpo": "M5 62 L8 56 Q30 44 70 41 L96 25 Q100 22 108 22 L124 22 Q132 22 142 27 L180 40 L190 42 L190 61 Q189 66 183 66 L12 67 Q5 67 5 62 Z M174 41 L178 24 L192 22 L194 26 L192 44 Z",
    "janelas": [
      "M81 40 L99 27 L116 26 L118 40 Z"
    ],
    "linhas": [
      "M76 42 L80 64",
      "M122 42 L126 64",
      "M134 45 L148 43 L146 52 L136 52 Z",
      "M14 56 L188 54"
    ],
    "rodas": [
      42,
      156
    ],
    "raio": 13.5,
    "farol": [
      12,
      54
    ]
  },
  "delorean": {
    "cor": Pintura.Aco,
    "corpo": "M6 61 L9 52 Q24 44 74 40 L98 23 Q102 20 110 20 L124 20 Q132 20 142 25 L182 41 Q190 43 190 49 L189 61 Q188 66 182 66 L14 67 Q6 67 6 61 Z",
    "janelas": [
      "M84 39 L102 24 L118 23 L120 39 Z"
    ],
    "linhas": [
      "M80 41 L84 64",
      "M123 24 L128 64",
      "M133 27 L137 41",
      "M142 30 L146 42",
      "M151 34 L155 43",
      "M9 53 L190 51"
    ],
    "rodas": [
      42,
      154
    ],
    "raio": 13.5,
    "farol": [
      10,
      50
    ]
  },
  "911": {
    "cor": Pintura.Areia,
    "corpo": "M10 60 Q10 48 30 45 Q50 42 70 40 Q86 19 112 19 Q142 20 178 42 Q188 47 188 56 Q188 66 180 66 L18 66 Q10 66 10 60 Z",
    "janelas": [
      "M79 39 Q92 24 108 23 L108 39 Z",
      "M113 23 Q132 24 152 37 L113 39 Z"
    ],
    "linhas": [
      "M75 41 L77 64",
      "M111 41 L115 64",
      "M20 58 L182 58"
    ],
    "rodas": [
      46,
      152
    ],
    "raio": 13.5,
    "farol": [
      17,
      46
    ]
  },
  "supra": {
    "cor": Pintura.LaranjaVivo,
    "corpo": "M7 60 Q8 48 24 45 Q54 40 78 39 Q94 21 118 20 Q146 21 178 38 Q191 42 191 52 L190 61 Q189 66 183 66 L14 66 Q7 66 7 60 Z M158 32 L164 20 L156 20 L156 16 L190 15 L190 20 L177 21 L173 40 Z",
    "janelas": [
      "M88 38 Q100 25 116 24 L118 38 Z",
      "M123 24 Q138 25 154 36 L123 38 Z"
    ],
    "linhas": [
      "M84 40 L87 64",
      "M121 40 L125 64",
      "M130 50 Q138 46 142 48 L140 56"
    ],
    "rodas": [
      43,
      154
    ],
    "raio": 13.5,
    "farol": [
      11,
      49
    ]
  },
  "mini": {
    "cor": Pintura.Vermelho,
    "corpo": "M40 60 L41 44 Q42 39 50 38 L70 36 L80 18 Q82 14 90 14 L142 14 Q150 14 153 20 L160 40 Q162 44 162 50 L162 60 Q162 66 156 66 L46 66 Q40 66 40 60 Z",
    "teto": "M78 21 L80 18 Q82 14 90 14 L142 14 Q150 14 153 20 L154 23 L77 23 Z",
    "janelas": [
      "M77 35 L85 20 L106 20 L106 35 Z",
      "M111 20 L140 20 Q146 20 148 23 L153 35 L111 35 Z"
    ],
    "linhas": [
      "M73 37 L73 62",
      "M109 37 L109 62",
      "M42 48 L161 48"
    ],
    "rodas": [
      62,
      142
    ],
    "raio": 11.5,
    "farol": [
      42,
      42
    ]
  },
  "corvette": {
    "cor": Pintura.Vermelho,
    "corpo": "M5 60 Q8 48 34 40 Q44 36 56 41 Q72 44 84 40 L104 24 Q108 21 116 21 L124 21 Q134 22 146 38 Q164 34 178 41 Q192 46 190 60 Q189 66 183 66 L12 66 Q5 66 5 60 Z",
    "janelas": [
      "M93 39 L108 25 L124 25 Q130 26 137 38 Z"
    ],
    "linhas": [
      "M88 41 L91 64",
      "M138 40 L136 64",
      "M70 48 L76 46 L78 58 L72 58 Z"
    ],
    "rodas": [
      44,
      156
    ],
    "raio": 13.5,
    "farol": [
      12,
      48
    ]
  },
  "impala": {
    "cor": Pintura.Turquesa,
    "corpo": "M4 58 L5 46 Q6 41 16 41 L70 39 L88 22 Q92 18 100 18 L130 18 Q138 18 143 23 L156 38 L192 37 Q197 38 196 44 L195 60 Q194 66 188 66 L10 66 Q4 66 4 58 Z",
    "teto": "M85 25 L88 22 Q92 18 100 18 L130 18 Q138 18 143 23 L146 26 Z",
    "janelas": [
      "M79 38 L93 23 L112 22 L112 38 Z",
      "M117 22 L129 22 Q135 22 139 26 L148 38 L117 38 Z"
    ],
    "linhas": [
      "M74 40 L74 64",
      "M115 40 L115 64",
      "M6 50 L195 46",
      "M6 54 L195 52"
    ],
    "rodas": [
      42,
      154
    ],
    "raio": 13.5,
    "farol": [
      5,
      44
    ]
  }
};

export function ehIcone(carro: Carro): boolean {
  return carro.id in ICONES;
}

/** Cores dos carros que não são ícones, para a garagem não ficar repetida. */
const CORES = [
  Pintura.Laranja,
  Pintura.Ouro,
  Pintura.Branco,
  Pintura.Framboesa,
  Pintura.Azul,
  Pintura.Verde,
  Pintura.Caramelo,
  Pintura.Turquesa,
];

/** Ícones têm cor própria. Os outros ganham sempre a mesma cor, pelo id. */
export function corDoCarro(carro: Carro): Pintura {
  if (ehIcone(carro)) return ICONES[carro.id].cor;
  let soma = 0;
  for (const letra of carro.id) soma = (soma * 31 + letra.charCodeAt(0)) % 9973;
  return CORES[soma % CORES.length];
}

export function desenhoDoCarro(carro: Carro): Desenho {
  return ICONES[carro.id] ?? DESENHOS_CATEGORIA[carro.categoria];
}

/** Cores da lataria e do teto, conforme o estado do desenho. */
export function coresDoDesenho(carro: Carro, estado: EstadoDoDesenho) {
  switch (estado) {
    case EstadoDoDesenho.Normal:
      return { lataria: corDoCarro(carro), teto: CorDaPeca.Teto };
    case EstadoDoDesenho.Apagado:
      return { lataria: CorApagada.Lataria, teto: CorApagada.Teto };
  }
}
