import Styles from "./CatalogoPage.module.css";
import { Load } from "@/ui/Uiverse/Load";
import { usePageLoad } from "@/hooks/usePageLoad";
import { useScrollLock } from "@/hooks/useScrollLock";
import { Header } from "@/layouts/Header";
import { Footer } from "@/layouts/Footer";
import { Linhas } from "./components/Linhas";
import { useLinhas } from "./components/Linhas/hooks/useLinha";
import { Button } from "@/ui/Uiverse/Button";
import { useErrorModal } from "@/hooks/useErrorModal";

export const CatalogoPage = () => {
  const { linhas, defaultLoad, error, reloading } = useLinhas();

  const { isLoading } = usePageLoad(defaultLoad);
  useScrollLock(isLoading);

  useErrorModal({
    defaultLoad,
    error,
    text: "Ocorreu um erro ao carregar o catálogo.",
    errorContent: (
      <Button text="Recarregar Página" onClick={reloading} variant="outline" />
    ),
  });

  return (
    <div className={Styles.container}>
      {defaultLoad && <Load />}

      <Header />

      <Linhas linhas={linhas} />

      <Footer />
    </div>
  );
};
