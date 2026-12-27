import { plural } from "@/lib/textos";

function Contador({ numero, linhas }: { numero: number; linhas: string[] }) {
  return (
    <div className="flex items-center gap-2 rounded-md bg-white px-2.5 py-1.5 font-placa text-base leading-[17px] font-semibold">
      <span className="text-[32px] leading-[34px] font-bold">{numero}</span>
      <span>
        {linhas[0]}
        <br />
        {linhas[1]}
      </span>
    </div>
  );
}

export function Sequencias({
  dias,
  recordeAcertos,
}: {
  dias: number;
  recordeAcertos: number;
}) {
  return (
    <div className="grid grid-cols-2 gap-1.5">
      <Contador
        numero={dias}
        linhas={
          plural(dias, "dia jogado|seguido", "dias jogados|seguidos").split("|")
        }
      />
      <Contador
        numero={recordeAcertos}
        linhas={
          plural(
            recordeAcertos,
            "acerto seguido,|seu recorde",
            "acertos seguidos,|seu recorde",
          ).split("|")
        }
      />
    </div>
  );
}
