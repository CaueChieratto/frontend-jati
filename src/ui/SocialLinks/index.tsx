import { FaInstagram, FaFacebook, FaWhatsapp } from "react-icons/fa";
import { LuOctagonAlert } from "react-icons/lu";
import { GreenBar } from "../GreenBar";
import Styles from "./SocialLinks.module.css";

export const SocialLinks = () => {
  const icons = [
    {
      href: "https://www.instagram.com/jati.conexoes",
      color: "#FE005C",
      social_media: <FaInstagram size={34} color="white" />,
    },
    {
      href: "https://web.facebook.com/people/Jati-Conex%C3%B5es/100080293780490/?mibextid=ZbWKwL",
      color: "#1877F2",
      social_media: <FaFacebook size={34} color="white" />,
    },
    {
      href: "https://api.whatsapp.com/send/?phone=5519997227281&text&type=phone_number&app_absent=0",
      color: "#29A71A",
      social_media: <FaWhatsapp size={34} color="white" />,
    },
  ];

  return (
    <GreenBar
      padding="30px 0"
      borderBottom="1px solid #fff"
      shadow="0 -4px 10px rgba(0, 0, 0, 0.15)"
    >
      <div className={Styles.container_icons}>
        {icons.map((icon) => (
          <a
            key={icon.color}
            className={Styles.icons}
            target="_blank"
            style={{ backgroundColor: icon.color }}
            href={icon.href}
          >
            {icon.social_media}
          </a>
        ))}

        <div className={Styles.alert}>
          <LuOctagonAlert size={50} color="red" />
          <p className={Styles.hidden}>
            <span>
              ATENÇÃO AO GOLPE DO<br></br> BOLETO FALSO<br></br>
            </span>
            Golpistas estão ligando para os clientes informando que os boletos
            originais enviados pela Jati Conexões foram emitidos com valores
            errados, sem desconto. Em seguida enviam novos boletos com desconto,
            porém boletos falsos. Fiquem atentos e não efetuem o pagamento.
          </p>
        </div>
      </div>
    </GreenBar>
  );
};
