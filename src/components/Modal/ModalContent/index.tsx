import Styles from "./ModalContent.module.css";
import { useModal } from "@/providers/ModalProvider/useModal";
import { BaseModal } from "../BaseModal";
import { getPnStyle } from "@/helpers/getPnStyle";

type ModalContentProps = {
  tabelas?: boolean;
  error?: boolean;
};

export function ModalContent({ tabelas, error }: ModalContentProps) {
  const { state, closeModal } = useModal();

  const title = state.payload?.title ?? "Confirmar ação";
  const content = state.payload?.content ?? null;
  const description = state.payload?.description ?? null;
  const pdf = state.payload?.pdf ?? null;

  const errorText = state.payload?.errorText ?? "Cancelar";

  const pnList = state.payload?.pn;

  const pn = pnList?.[0] ?? "";

  const { titleColor } = getPnStyle(pn);

  const onClose = () => {
    state.payload?.onClose?.();
    closeModal();
  };

  return (
    <BaseModal>
      <div className={tabelas ? Styles.container_tabela : Styles.container}>
        <div className={tabelas ? Styles.wrapper : undefined}>
          <div
            className={tabelas ? Styles.title_tabela_container : undefined}
            style={tabelas && pn ? { backgroundColor: titleColor } : undefined}
          >
            {tabelas ? (
              <>
                <h1 className={Styles.title_tabela}>{title}</h1>
                {description && (
                  <p className={Styles.description}>{description}</p>
                )}
              </>
            ) : (
              <h1 className={Styles.title}>{title}</h1>
            )}
          </div>
          {pdf && (
            <a
              href={pdf}
              target="_blank"
              className={Styles.pdf}
              style={
                tabelas && pn ? { backgroundColor: titleColor } : undefined
              }
            >
              FICHA TÉCNICA
            </a>
          )}
        </div>

        <div
          className={
            tabelas
              ? Styles.container_content_tabelas
              : Styles.container_content
          }
        >
          {content && (
            <>
              {error ? (
                <h1 className={Styles.text}>{content}</h1>
              ) : (
                <>{content}</>
              )}
            </>
          )}

          {error && (
            <div className={Styles.actions} onClick={onClose}>
              {errorText}
            </div>
          )}
        </div>
      </div>
    </BaseModal>
  );
}
