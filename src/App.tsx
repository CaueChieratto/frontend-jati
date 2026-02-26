import { Routes, Route } from "react-router-dom";
import { ModalProvider } from "./providers/ModalProvider/ModalProvider";
import { CatalogoPage } from "./pages/CatalogoPage";
import { ProdutosPage } from "./pages/ProdutosPage";
import { ModalRoot } from "./components/Modal/ModalRoot";
import { ScrollToTop } from "./hooks/useScrollToTop";
import { ErrorPage } from "./pages/ErrorPage";

function App() {
  return (
    <ModalProvider>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<CatalogoPage />} />
        <Route path="/catalogo/:linha/produtos" element={<ProdutosPage />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>

      <ModalRoot />
    </ModalProvider>
  );
}

export default App;
