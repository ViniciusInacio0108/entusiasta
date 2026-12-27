import type { PropsDaMoldura } from "../paginas";

/** No celular cada página tem o próprio topo, para sobrar mais espaço. */
export function Moldura({ children }: PropsDaMoldura) {
  return <div className="flex min-h-dvh flex-col">{children}</div>;
}
