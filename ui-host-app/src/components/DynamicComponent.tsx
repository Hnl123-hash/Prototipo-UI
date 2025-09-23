/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect } from 'react';

interface DynamicComponentProps {
  [key: string]: any; // Apenas aceita as props, não precisa mais do 'componentName'
}

// O nome do componente agora é fixo na URL, mas poderia ser uma prop se necessário.
const COMPONENT_URL_PATH = 'ProductCard';

const DynamicComponent: React.FC<DynamicComponentProps> = (props) => {
  const [Component, setComponent] = useState<React.ComponentType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let objectUrl: string | null = null;

    const loadComponent = async () => {
      setIsLoading(true);
      setError(null);
      setComponent(null);

      try {
        const queryParams = new URLSearchParams(props as any).toString();
        const apiUrl = `http://localhost:3001/api/componente-assistido/${COMPONENT_URL_PATH}?${queryParams}`;

        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error(`Falha ao buscar o componente: ${response.statusText}`);
        const componentCode = await response.text();

        const blob = new Blob([componentCode], { type: 'application/javascript' });
        objectUrl = URL.createObjectURL(blob);

        // --- MÁGICA AQUI ---
        // NÃO vamos mais injetar a tag script no DOM.
        // Usamos a função import() dinâmica, que é a forma moderna de carregar módulos.
        const module = await import(/* @vite-ignore */ objectUrl);
        
        // O resultado do import() é um objeto com uma propriedade 'default'.
        // É aqui que pegamos nosso componente, sem precisar saber seu nome!
        const LoadedComponent = module.default;

        if (LoadedComponent) {
          setComponent(() => LoadedComponent);
        } else {
          throw new Error('O módulo carregado não possui um export default.');
        }

      } catch (err: any) {
        setError(err.message);
        console.error(err);
      } finally {
        setIsLoading(false);
        // É crucial revogar o URL aqui para evitar vazamentos de memória.
        if (objectUrl) {
          URL.revokeObjectURL(objectUrl);
        }
      }
    };

    loadComponent();

  }, [JSON.stringify(props)]); // Roda o efeito se as props mudarem

  if (isLoading) return <div>Carregando Módulo...</div>;
  if (error) return <div>Erro ao carregar o módulo: {error}</div>;
  
  // Como os dados já vêm embutidos pelo BFF, não passamos props aqui.
  if (Component) return <Component />;

  return null;
};

/* @vite-ignore */ 
// e empacotar esse import dinâmico em tempo de build, já que a URL é gerada em tempo de execução.

export default DynamicComponent;