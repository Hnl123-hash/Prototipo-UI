import { useState, useEffect } from "react"; // Importe useEffect
import DynamicComponent from "./components/DynamicComponent";
import "./App.css";

interface PokemonData {
  id: number;
  name: string;
}

function App() {
  const [shouldLoad, setShouldLoad] = useState(false);
  const [selectedPokemon, setSelectedPokemon] = useState<PokemonData | null>(
    null
  );

  useEffect(() => {
    const handlePokemonSelection = (event: CustomEvent<PokemonData>) => {
      console.log(
        'Evento "assistido:pokemon:selecionado" capturado pelo Host!',
        event.detail
      );
      setSelectedPokemon(event.detail);
    };

    window.addEventListener(
      "assistido:pokemon:selecionado",
      handlePokemonSelection as EventListener
    );

    return () => {
      window.removeEventListener(
        "assistido:pokemon:selecionado",
        handlePokemonSelection as EventListener
      );
    };
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Pokedex</h1>

        <div className="selection-display">
          {selectedPokemon ? (
            <p>
              Você selecionou no componente assistido:{" "}
              <strong>{selectedPokemon.name.toUpperCase()}</strong>
            </p>
          ) : (
            <p>Clique em um Pokémon da lista abaixo.</p>
          )}
        </div>

        <div className="controls">
          <button onClick={() => setShouldLoad(true)} disabled={shouldLoad}>
            Carregar Lista de Pokémon
          </button>
        </div>

        <hr />

        <h2>Componente Carregado do BFF:</h2>

        {shouldLoad && <DynamicComponent />}
      </header>
    </div>
  );
}

export default App;
