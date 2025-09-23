/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// Adicione estas duas linhas!
// Isso torna o React e o ReactDOM acessíveis para os scripts dinâmicos.
;(window as any).React = React
;(window as any).ReactDOM = ReactDOM

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)