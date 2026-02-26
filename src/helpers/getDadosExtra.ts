import type { Tabela } from "@/pages/ProdutosPage/components/Tabelas/interfaces/tabela";

type Dado = Tabela["dados"][number];

export const getDadosExtra = (dado: Dado) => {
  return dado.peso;
};
