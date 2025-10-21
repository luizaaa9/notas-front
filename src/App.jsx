import FormNota from "./components/FormNota";
import ListaNotas from "./components/ListaNotas";
import "./index.css";

function App() {
  return (
    <div className="app">
      <h1>Gerenciador de Notas</h1>
      <FormNota />
      <ListaNotas />
    </div>
  );
}

export default App;
