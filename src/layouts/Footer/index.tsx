import { GreenBar } from "@/ui/GreenBar";
import { Headline } from "@/ui/Headline";
import { SocialLinks } from "@/ui/SocialLinks";

export const Footer = () => {
  return (
    <footer>
      <SocialLinks />
      <GreenBar padding="30px 0">
        <Headline
          as="p"
          text="Jati Conexões Ltda - Fone/WhatsApp: 19 99722-7281 - E-Mail: vendas1.jaticonexoes@gmail.com - Campinas/SP"
        />
      </GreenBar>
    </footer>
  );
};
