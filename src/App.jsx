import "./App.css";
import Header from "./components/Header";
import Projetos from "./components/Projetos";

function App() {
  return (
    <div>

      <Header />

      <section id="sobre">
        <h2>Sobre Mim</h2>
        <img src="/perfil.jpeg" className="foto-perfil" />
        <p>Olá! Sou uma desenvolvedora iniciante aprendendo HTML, CSS e JavaScript.</p>
      </section>

      <Projetos />

      <footer>
        <p>© 2026 - Clécia Sousa</p>
      </footer>

    </div>
  );
}

export default App;