import { useState } from 'react';
import DynamicComponent from './components/DynamicComponent';
import './App.css';

function App() {
  const [shouldLoad, setShouldLoad] = useState(false);

  return (
    <div className="App">
      <header className="App-header">
        <h1>PokeDex</h1>
        <div className="controls">
          <button onClick={() => setShouldLoad(true)} disabled={shouldLoad}>
            Carregar Lista de Pokémon
          </button>
        </div>
        
        <hr />

        <h2>Componentes Assistidos:</h2>
        
        {/*
          Quando o botão é clicado, 'shouldLoad' vira true e o 
          DynamicComponent é renderizado, iniciando o processo de carregamento.
        */}
        {shouldLoad && (
          <DynamicComponent
            componentName="DynamicPokemonList" // Nome do novo componente
            // Não precisamos mais de productId aqui
          />
        )}
      </header>
    </div>
  );
}

export default App;