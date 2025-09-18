import React, { useState } from 'react';
import './App.css';
import SumForm from "./components/SumForm";
import Result from "./components/Result";
import Cajatextoybusq from "./components/Cajatextoybusq";
import Cajatextoybusqresul from "./components/Cajatextoybusqresul";

const App: React.FC = () => {
  const [result, setResult] = useState<number>(0);
  const [searchResult, setSearchResult] = useState<{ encontrada: boolean, veces: number }>({ 
    encontrada: false, 
    veces: 0 
  });
  const [texto, setTexto] = useState<string>("");
  const [palabra, setPalabra] = useState<string>("");

  const handleSearch = (resultado: { encontrada: boolean, veces: number }, textoBuscado: string, palabraBuscada: string) => {
    setSearchResult(resultado);
    setTexto(textoBuscado);
    setPalabra(palabraBuscada);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Calculadora y buscador de palabras</h1>
      
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        {/*Esta es la seccion de la calculadora que nos explico ud. inge*/}
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h2>Calculadora</h2>
          <SumForm onSum={setResult}/>
          <Result value={result}/>
        </div>
        
        {/*Esta es la seccion del buscador que nos pidio hacer*/}
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h2>Buscador de Palabras</h2>
          <Cajatextoybusq onSearch={handleSearch}/>
          <Cajatextoybusqresul 
            resultado={searchResult} 
            texto={texto}
            palabra={palabra}
          />
        </div>
      </div>
    </div>
  );
}

export default App;