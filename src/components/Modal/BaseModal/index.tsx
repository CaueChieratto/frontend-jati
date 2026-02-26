import Styles from "./BaseModal.module.css";
import { useModal } from "@/providers/ModalProvider/useModal";

type Props = {
  children: React.ReactNode;
};

export function BaseModal({ children }: Props) {
  const { state, closeModal } = useModal();
  const closeOnBackdrop = state.payload?.closeOnBackdrop ?? true;

  const onBackdropClick = () => {
    if (state.id === "error") return;

    if (closeOnBackdrop) closeModal();
  };

  const backdropClass =
    state.id === "error" ? Styles.backdrop_error : Styles.backdrop;

  const modalClass =
    state.id === "tabelas" ? Styles.modal_tabela : Styles.modal;

  return (
    <div className={backdropClass} onClick={onBackdropClick}>
      <div className={modalClass} onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}
