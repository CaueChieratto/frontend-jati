import type { Linha } from "../interfaces/linha";
import { httpClient } from "@/services/http/httpClient";
import { linhaRoutes } from "../routes/linhaRoutes";

export const LinhaService = {
  listarLinhaPaginada: async (pagina = 1, limite = 10) => {
    return httpClient.get<Linha[]>(
      linhaRoutes.porLinhasPaginadas(pagina, limite),
    );
  },
};
