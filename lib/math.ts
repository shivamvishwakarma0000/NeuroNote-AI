import { evaluate } from "mathjs";

export function trySolveInlineMath(input: string) {
  const match = input.match(/([\d\s+\-*/().^]+)=\s*\?/);
  if (!match) return null;

  try {
    const expression = match[1].replaceAll("^", "**").trim();
    const result = evaluate(expression);
    return `${match[1].trim()} = ${result}`;
  } catch {
    return null;
  }
}
