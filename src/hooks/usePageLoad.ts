import { useMemo } from "react";

export const usePageLoad = (defaultLoad: boolean) => {
  const isLoading = useMemo(() => {
    return defaultLoad;
  }, [defaultLoad]);

  return {
    isLoading,
  };
};
