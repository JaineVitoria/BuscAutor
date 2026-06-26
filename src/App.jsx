import { useState } from "react";
import Header from "./components/Header.jsx";
import Pesquisa from "./components/Pesquisa.jsx";
import Autor from "./components/Autor.jsx";

function App() {
  const [autor, setAutor] = useState(null);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function buscarAutor(nome) {
    setCarregando(true);
    setErro("");
    setAutor(null);

    try {
      const resposta = await fetch(
        `https://openlibrary.org/search/authors.json?q=${encodeURIComponent(nome)}`
      );

      if (!resposta.ok) {
        setErro("Ocorreu um erro ao buscar os dados. Tente novamente.");
        setCarregando(false);
        return;
      }

      const dados = await resposta.json();
      if (!dados.docs || dados.docs.length === 0) {
        setErro("Autor não encontrado. Verifique o nome e tente de novo.");
        setCarregando(false);
        return;
      }

      setAutor(dados.docs[0]); 
    } catch (erro) {
      setErro("Ocorreu um erro ao buscar os dados. Verifique sua internet.");
    }

    setCarregando(false);
  }

  function limpar() {
    setAutor(null);
    setErro("");
  }

  return (
    <div className="app">
      <Header />

      <main className="conteudo">
        <Pesquisa onPesquisar={buscarAutor} />

        {carregando && <p className="mensagem">Carregando...</p>}
        {erro && <p className="mensagem erro">{erro}</p>}

        {autor && (
          <>
            <Autor dados={autor} />
            <button className="botao-limpar" onClick={limpar}>
              Limpar
            </button>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
