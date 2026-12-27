export function plural(n: number, um: string, varios: string): string {
  return n === 1 ? um : varios;
}
