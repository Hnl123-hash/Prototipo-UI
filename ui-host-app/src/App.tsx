import { useState } from 'react';
import DynamicComponent from './components/DynamicComponent'; // Importe nosso novo wrapper!
import './App.css';

function App() {
  const [productIdInput, setProductIdInput] = useState('25');
  const [productIdToLoad, setProductIdToLoad] = useState<string | null>(null);

  const handleLoadClick = () => {
    // Apenas atualizamos o estado. O componente DynamicComponent fará o resto.
    setProductIdToLoad(productIdInput);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Host de Componentes Dinâmicos</h1>
        <div className="controls">
          <input
            type="text"
            value={productIdInput}
            onChange={(e) => setProductIdInput(e.target.value)}
            placeholder="Digite o ID do produto"
          />
          <button onClick={handleLoadClick}>
            Carregar Componente
          </button>
        </div>
        
        <hr />

        <h2>Componente Carregado do BFF:</h2>
        
        {/*
          É AQUI QUE A MÁGICA ACONTECE!
          - A gente renderiza o DynamicComponent condicionalmente.
          - Passamos o nome do componente e as props que ele precisa.
          - Ele cuida de todo o resto!
        */}
        {productIdToLoad && (
          <DynamicComponent
            key={productIdToLoad} // Importante para o React recriar o componente quando o ID mudar
            productId={productIdToLoad}
          />
        )}
      </header>
    </div>
  );
}

export default App;