import React from 'react';

interface CajatextoybusqresulProps {
    resultado: { 
        encontrada: boolean; 
        veces: number; 
    };
    texto: string;
    palabra: string;
}

const Cajatextoybusqresul: React.FC<CajatextoybusqresulProps> = ({ resultado, texto, palabra }) => {
    
    // Aqui resalte la palabra en el texto para que no se pierda inge
    const textoConResaltado = () => {
        if (!texto || !palabra || !resultado.encontrada) {
            return <span>{texto}</span>;
        }
        
        // Aqui use una expresión regular para encontrar exactamente dónde está la palabra en el texto original
        // Esto si busque en internet, no sabia como hacerlo bien
        const regex = new RegExp(`(${palabra})`, 'gi');
        const partes = texto.split(regex);
        
        return partes.map((parte, index) => {
            if (parte.toLowerCase() === palabra.toLowerCase()) {
                return (
                    <span key={index} style={{ 
                        backgroundColor: 'yellow', 
                        fontWeight: 'bold',
                        padding: '2px 0'
                    }}>
                        {parte}
                    </span>
                );
            }
            return parte;
        });
    };

    return (
        //Aqui ya es para el resultado de la busqueda
        <div>
            <h2>Resultado de búsqueda:</h2>
            {resultado.encontrada && palabra ? (
                <p>La palabra "{palabra}" aparece {resultado.veces} veces</p>
            ) : palabra ? (
                <p>La palabra "{palabra}" no fue encontrada</p>
            ) : (
                <p>Ingresa una palabra para buscar</p>
            )}
            
            {texto && (
                <div style={{ 
                    marginTop: '20px', 
                    padding: '15px', 
                    border: '1px solid #ccc',
                    backgroundColor: '#f9f9f9',
                    borderRadius: '4px'
                }}>
                    <h3>Texto con resultados:</h3>
                    <div style={{ lineHeight: '1.6' }}>
                        {textoConResaltado()}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cajatextoybusqresul;