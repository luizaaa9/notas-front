import { useState } from "react";
import api from "../api";

export default function FormNota() {
  const [titulo, setTitulo] = useState("");
  const [texto, setTexto] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/notas", { titulo, texto });
      setMensagem("Nota criada com sucesso!");
      setTitulo("");
      setTexto("");
    } catch (error) {
      setMensagem("Erro ao criar nota!");
    }
  };

  return (
    <div className="form-container">
      <h2>Criar Nova Nota</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Título"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          required
        />
        <textarea
          placeholder="Texto da nota"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          required
        ></textarea>
        <button type="submit">Salvar</button>
      </form>
      {mensagem && <p>{mensagem}</p>}
    </div>
  );
}
