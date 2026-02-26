import type { Tabela } from "@/pages/ProdutosPage/components/Tabelas/interfaces/tabela";
import { getDadosExtra } from "./getDadosExtra";

export const hasTabelaDadosExtra = (tabela: Tabela): boolean => {
  return tabela.dados.some((dado) => Boolean(getDadosExtra(dado)));
};
