import { useNavigate } from "react-router-dom";
import Styles from "./Linhas.module.css";
import { CardContentPdfs } from "./components/CardContentPdfs";
import { Contact } from "./ui/Contact";
import type { Linha } from "./interfaces/linha";
import { LinhaCard } from "./layout/LinhaCard";

type LinhasProps = {
  linhas: Linha[];
};

export const Linhas = ({ linhas }: LinhasProps) => {
  const navigate = useNavigate();

  return (
    <main className={Styles.main}>
      <Contact />
      <div className={Styles.container}>
        <div className={Styles.container_linhas}>
          {linhas.map((linha) => {
            return (
              <LinhaCard
                key={linha._id}
                linha={linha}
                onClick={() =>
                  navigate(`/catalogo/${linha.linha}/produtos`, {
                    state: { linhaDetalhes: linha },
                  })
                }
              />
            );
          })}
        </div>
        <CardContentPdfs />
      </div>
    </main>
  );
};
