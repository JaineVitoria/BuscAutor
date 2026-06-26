import { useState } from "react";

function Autor({ dados }) {
  const [semFoto, setSemFoto] = useState(false);

  const urlFoto = `https://covers.openlibrary.org/a/olid/${dados.key}-L.jpg`;

  const anos = dados.death_date
    ? `${dados.birth_date || "?"} — ${dados.death_date}`
    : dados.birth_date
    ? `Nascimento: ${dados.birth_date}`
    : "Não informado";

  return (
    <div className="autor">
      {semFoto ? (
        <div className="sem-foto">📖</div>
      ) : (
        <img
          src={urlFoto}
          alt={`Foto de ${dados.name}`}
          onError={() => setSemFoto(true)}
        />
      )}

      <h2>{dados.name}</h2>
      <p><strong>Vida:</strong> {anos}</p>
      <p><strong>Obra mais conhecida:</strong> {dados.top_work || "Não informado"}</p>
      <p><strong>Quantidade de obras catalogadas:</strong> {dados.work_count || 0}</p>
    </div>
  );
}

export default Autor;
