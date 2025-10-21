import { useEffect, useState } from "react";
import api from "../api";

export default function ListaNotas() {
  const [notas, setNotas] = useState([]);

  useEffect(() => {
    api.get("/notas")
      .then((res) => setNotas(res.data))
      .catch((err) => console.error("Erro ao buscar notas:", err));
  }, []);

  return (
    <div className="lista-container">
      <h2>Notas Cadastradas</h2>
      <ul>
        {notas.map((nota) => (
          <li key={nota.id}>
            <h3>{nota.titulo}</h3>
            <p>{nota.texto}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
