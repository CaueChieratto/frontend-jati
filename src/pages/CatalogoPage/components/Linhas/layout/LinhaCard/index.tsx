import { Card } from "@/ui/Card";
import type { Linha } from "../../interfaces/linha";
import { CardContentLinha } from "../../components/CardContentLinha";

type PdfCard = {
  src: string;
  description: string;
  pdf: string;
};

type LinhaCardProps = {
  linha?: Linha;
  onClick?: () => void;
  pdfCards?: PdfCard[];
};

export const LinhaCard = ({ linha, onClick, pdfCards }: LinhaCardProps) => {
  const openPdf = (pdf?: string) => {
    if (!pdf) return;
    window.open(pdf, "_blank", "noopener,noreferrer");
  };

  if (!linha && pdfCards?.length) {
    return (
      <>
        {pdfCards.map((card, index) => (
          <Card key={`${card.src}-${index}`} isStatic>
            <CardContentLinha
              src={card.src}
              description={card.description}
              link={() => openPdf(card.pdf)}
            />
          </Card>
        ))}
      </>
    );
  }

  if (!linha) return null;

  return (
    <Card key={linha._id}>
      <CardContentLinha
        linha={linha}
        onClick={onClick}
        link={() => openPdf(linha.pdf_linha)}
      />
    </Card>
  );
};
