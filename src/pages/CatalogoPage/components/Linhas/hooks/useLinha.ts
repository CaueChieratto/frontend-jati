import { useMemo } from "react";
import type { Linha } from "../interfaces/linha";
import { LinhaService } from "../services/linhaService";
import { useRemoteData } from "@/hooks/useRemoteData";
import { sortLinhasByDefaultOrder } from "./linhaOrdering";

export type UseLinhasReturn = {
  linhas: Linha[];
  defaultLoad: boolean;
  error: string | null;
  reloading: () => Promise<void>;
};

export const useLinhas = (): UseLinhasReturn => {
  const { data, defaultLoad, error, reloading } = useRemoteData<Linha[]>(
    () => LinhaService.listarLinhaPaginada(),
    [],
    {
      initialData: [],
    },
  );

  const linhasOrdenadas = useMemo(() => sortLinhasByDefaultOrder(data), [data]);

  return {
    linhas: linhasOrdenadas,
    defaultLoad,
    error,
    reloading,
  };
};
