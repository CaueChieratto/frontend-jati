import { LinhaCard } from "../../layout/LinhaCard";
import imageCatalogoCompleto from "/images/catalago_completo.jpg";
import imageFichaTecnica from "/images/ficha_tecnica.jpg";
import imageRepresentantes from "/images/representantes.jpg";
import pdfCatalogoCompleto from "/pdf/linha_completa.pdf";
import pdfLuvaDeCorrer from "/pdf/luva_de_correr.pdf";
import pdfRepresentantes from "/pdf/representantes.pdf";
import Styles from "./CardContentPdfs.module.css";

export const CardContentPdfs = () => {
  const pdfCards = [
    {
      src: imageCatalogoCompleto,
      description: "CATÁLOGO - LINHA COMPLETA",
      pdf: pdfCatalogoCompleto,
    },
    {
      src: imageFichaTecnica,
      description: "FICHA TÉCNICA LUVA DE CORRER",
      pdf: pdfLuvaDeCorrer,
    },
    {
      src: imageRepresentantes,
      description: "REPRESENTANTES",
      pdf: pdfRepresentantes,
    },
  ];

  return (
    <div className={Styles.container}>
      <LinhaCard pdfCards={pdfCards} />
    </div>
  );
};
