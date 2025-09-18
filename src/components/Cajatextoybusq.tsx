import React, { useState } from "react";

interface CajatextoybusqProps {
    onSearch: (result: { encontrada: boolean, veces: number }, texto: string, palabra: string) => void;
}

const Cajatextoybusq: React.FC<CajatextoybusqProps> = ({ onSearch }) => {
    const [texto, setTexto] = useState<string>("");
    const [palabra, setPalabra] = useState<string>("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Esto es para tener un busqueda simple, lo que hace es que cuenta 
        // cuantas veces esta la palabra, de ejemplo al ejecutarlo puse una receta de pan jsjs
        const textoMinusculas = texto.toLowerCase();
        const palabraMinusculas = palabra.toLowerCase();
        
        // Con esto dividi el texto en palabras
        const palabras = textoMinusculas.split(/\s+/);
        
        // Aqui cuento las ocurrencias que hay osea cuantas veces aparece una palabra en un texto.
        let contador = 0;
        for (let i = 0; i < palabras.length; i++) {
            if (palabras[i] === palabraMinusculas) {
                contador++;
            }
        }
        
        const resultado = {
            encontrada: contador > 0,
            veces: contador
        };
        
        onSearch(resultado, texto, palabra);
    };
    
    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Texto:</label>
                <textarea 
                    value={texto} 
                    onChange={(e) => setTexto(e.target.value)} 
                    rows={6}
                    placeholder="Escribe tu texto aquí..."
                />
            </div>
            <div>
                <label>Palabra a buscar:</label>
                <input 
                    type="text" 
                    value={palabra} 
                    onChange={(e) => setPalabra(e.target.value)} 
                    placeholder="Escribe la palabra a buscar"
                />
            </div>
            <button type="submit">Buscar</button>
        </form>
    );
}

export default Cajatextoybusq;