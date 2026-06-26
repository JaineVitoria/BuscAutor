import { useState } from "react";

function Pesquisa({ onPesquisar }) {
  const [texto, setTexto] = useState("");

  function aoDigitar(evento) {
    setTexto(evento.target.value);
  }
  
  function aoEnviar(evento) {
    evento.preventDefault();

    if (texto.trim() === "") {
      return;
    }

    onPesquisar(texto.trim());
  }

  return (
    <form className="pesquisa" onSubmit={aoEnviar}>
      <input
        type="text"
        value={texto}
        onChange={aoDigitar}
        placeholder="Digite o nome de um autor (ex: Machado de Assis)"
      />
      <button type="submit">Buscar</button>
    </form>
  );
}

export default Pesquisa;
