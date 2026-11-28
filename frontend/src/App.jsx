import { Routes, Route } from 'react-router-dom';
import Cabecalho from './componentes/Cabecalho';
import Inicio from './paginas/Inicio';
import PaginaArea from './paginas/PaginaArea';
import Admin from './paginas/Admin';

export default function App() {
  return (
    <>
      <Cabecalho />
      <main className="conteudo">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/area/:slug" element={<PaginaArea />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
      <footer className="rodape">Portfólio escolar</footer>
    </>
  );
}