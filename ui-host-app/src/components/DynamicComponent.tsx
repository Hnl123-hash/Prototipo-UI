/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect } from "react";

const DynamicComponent: React.FC = () => {
  const [Component, setComponent] = useState<React.ComponentType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  let objectUrl: string | null = null;

  const loadComponent = async () => {
    setIsLoading(true);
    setError(null);
    setComponent(null);

    try {
      const apiUrl = `http://localhost:3001/api/componente-assistido/ProductCard`;
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "X-Client-Framework": "react",
        },
      });

      if (!response.ok)
        throw new Error(`Falha ao buscar o componente: ${response.statusText}`);

      const componentCode = await response.text();
      const blob = new Blob([componentCode], {
        type: "application/javascript",
      });

      objectUrl = URL.createObjectURL(blob);
      const module = await import(/* @vite-ignore */ objectUrl);
      const LoadedComponent = module.default;

      if (LoadedComponent) {
        setComponent(() => LoadedComponent);
      } else {
        throw new Error("O módulo carregado não possui um export default.");
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    }
  };

  useEffect(() => {
    loadComponent();
  }, []);

  if (isLoading) return <div>Carregando Módulo...</div>;
  if (error) return <div>Erro ao carregar o módulo: {error}</div>;

  if (Component) return <Component />;

  return null;
};

/* @vite-ignore */
export default DynamicComponent;
