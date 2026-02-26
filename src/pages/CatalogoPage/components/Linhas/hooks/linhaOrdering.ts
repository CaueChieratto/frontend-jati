import type { Linha } from "../interfaces/linha";

const LINHAS_ORDER = [
  "INJETADA",
  "IRRIGA SOLDÁVEL",
  "IRRIGA JEI",
  "DEFOFO JEI",
  "DEFOFO SOLDÁVEL",
  "MRR CL20",
  "ANÉIS DE VEDAÇÃO",
] as const;

const normalizeLinhaKey = (value: string): string =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .trim();

const createLinhaOrderMap = (
  orderList: readonly string[],
): Record<string, number> => {
  return orderList.reduce<Record<string, number>>((acc, nome, index) => {
    acc[normalizeLinhaKey(nome)] = index;
    return acc;
  }, {});
};

const LINHAS_ORDER_MAP = createLinhaOrderMap(LINHAS_ORDER);

export const sortLinhasByDefaultOrder = (linhas: Linha[]): Linha[] => {
  return [...linhas].sort((a, b) => {
    const aKey = normalizeLinhaKey(a.linha);
    const bKey = normalizeLinhaKey(b.linha);

    const aIndex = LINHAS_ORDER_MAP[aKey] ?? Number.MAX_SAFE_INTEGER;
    const bIndex = LINHAS_ORDER_MAP[bKey] ?? Number.MAX_SAFE_INTEGER;

    if (aIndex !== bIndex) {
      return aIndex - bIndex;
    }

    return a.linha.localeCompare(b.linha, "pt-BR", { sensitivity: "base" });
  });
};
