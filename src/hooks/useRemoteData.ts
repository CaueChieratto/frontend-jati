import { useState, useEffect, useRef, type DependencyList } from "react";

type UseRemoteDataReturn<T> = {
  data: T;
  defaultLoad: boolean;
  error: string | null;
  reloading: () => Promise<void>;
};

type UseRemoteDataOptions<T> = {
  initialData: T;
  minLoadingTime?: number;
};

export const useRemoteData = <T>(
  fetchFn: () => Promise<T>,
  deps: DependencyList = [],
  options: UseRemoteDataOptions<T>,
): UseRemoteDataReturn<T> => {
  const { initialData, minLoadingTime = 2000 } = options;

  const [data, setData] = useState<T>(initialData);
  const [defaultLoad, setDefaultLoad] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mountedRef = useRef(true);

  const loadData = async () => {
    const startTime = Date.now();

    try {
      setError(null);
      setDefaultLoad(true);

      const response = await fetchFn();

      if (mountedRef.current) {
        setData(response);
      }
    } catch (err) {
      console.error("Erro ao carregar dados remotos:", err);
      if (mountedRef.current) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Ocorreu um erro inesperado.");
        }
      }
    } finally {
      const elapsedTime = Date.now() - startTime;
      const remainingTime = minLoadingTime - elapsedTime;

      if (remainingTime > 0) {
        await new Promise((resolve) => setTimeout(resolve, remainingTime));
      }

      if (mountedRef.current) {
        setDefaultLoad(false);
      }
    }
  };

  useEffect(() => {
    mountedRef.current = true;

    void loadData();

    return () => {
      mountedRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return {
    data,
    defaultLoad,
    error,
    reloading: loadData,
  };
};
