import type { Linha } from "../CatalogoPage/components/Linhas/interfaces/linha";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { useProdutos } from "./hooks/useProdutos";
import Styles from "./ProdutosPage.module.css";
import { Back } from "@/ui/Uiverse/Back";
import { Produtos } from "./components/Produtos";
import { usePageLoad } from "@/hooks/usePageLoad";
import { useScrollLock } from "@/hooks/useScrollLock";
import { Load } from "@/ui/Uiverse/Load";
import { Footer } from "@/layouts/Footer";
import { Header } from "@/layouts/Header";
import { useErrorModal } from "@/hooks/useErrorModal";
import { Button } from "@/ui/Uiverse/Button";
import { useModal } from "@/providers/ModalProvider/useModal";

export function ProdutosPage() {
  const { linha } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { closeModal } = useModal();
  const { produtos, produtosTabela, defaultLoad, error } = useProdutos(linha!);

  const linhaDetalhes = location.state?.linhaDetalhes as Linha | undefined;
  const linhaCompleta = linhaDetalhes;
  const painelLinha = linhaDetalhes?.painel_linha;

  const back = () => {
    closeModal();
    navigate("/", { replace: true });
  };

  const { isLoading } = usePageLoad(defaultLoad);
  useScrollLock(isLoading);

  useErrorModal({
    defaultLoad,
    error,
    text: `Erro ao carregar os produtos da linha ${linha}.`,
    errorContent: (
      <Button text="Página Principal" onClick={back} variant="outline" />
    ),
    action: back,
  });

  return (
    <div className={Styles.container}>
      {defaultLoad && <Load />}

      <Header src={painelLinha} />

      <Back back={back} />

      <div className={Styles.container_produtos}>
        {produtos.map((produto) => (
          <Produtos
            produto={produto}
            linha={linhaCompleta}
            key={produto.produto_id}
            produtosTabela={produtosTabela}
          />
        ))}
      </div>

      <Footer />
    </div>
  );
}
