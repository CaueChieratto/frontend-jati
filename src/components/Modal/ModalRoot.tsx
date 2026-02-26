import { useModal } from "@/providers/ModalProvider/useModal";
import { createPortal } from "react-dom";
import { ModalContent } from "./ModalContent";
import { useScrollLock } from "@/hooks/useScrollLock";

function getRoot() {
  const el = document.getElementById("modal-root");
  if (el) return el;

  const created = document.createElement("div");
  created.id = "modal-root";
  document.body.appendChild(created);
  return created;
}

export function ModalRoot() {
  const { state } = useModal();

  useScrollLock(state.isOpen, state.id === "tabelas");

  if (!state.isOpen || !state.id) return null;

  const node = (() => {
    switch (state.id) {
      case "tabelas":
        return <ModalContent tabelas />;
      case "error":
        return <ModalContent error />;
      default:
        return null;
    }
  })();

  if (!node) return null;

  return createPortal(node, getRoot());
}
