import { GreenBar } from "@/ui/GreenBar";
import { Headline } from "@/ui/Headline";
import { ImagesPanels } from "@/ui/ImagesPanels";
import PainelPrincipal from "/images/painel-principal.jpg";

type HeaderProps = {
  src?: string;
};

export const Header = ({ src }: HeaderProps) => {
  return (
    <header>
      <ImagesPanels src={src ? src : PainelPrincipal} />
      <GreenBar shadow="0 4px 10px rgba(0, 0, 0, 0.15)">
        <Headline
          as="h1"
          text="JATI CONEXÕES - PEÇAS E ACESSÓRIOS EM PVC PARA SISTEMAS DE IRRIGAÇÃO"
        />
      </GreenBar>
    </header>
  );
};
