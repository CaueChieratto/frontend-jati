import Styles from "./Contact.module.css";
import ImageContactUs from "/images/contact.png";

export const Contact = () => {
  return (
    <div className={Styles.sticky}>
      <a
        className={Styles.container_}
        href="https://api.whatsapp.com/send/?phone=5519997227281&text&type=phone_number&app_absent=0"
      >
        <img src={ImageContactUs} className={Styles.image} />
        <button className={Styles.button}>fale com a gente</button>
      </a>
    </div>
  );
};
