import { useState } from "react";

function Item({ nombre, precio, stock, imagen }) {

    const [esFavorito, setEsFavorito] = useState(false)

    const CompraClick = () => {// Quiero que se ejecute cuando le doy clic
        alert(`¡Agregaste ${nombre} al chango!`);
    };

    const marcarComoFavorito = () => {
        setEsFavorito(!esFavorito)
    }

    return (
        <div>
            <h3>{nombre}</h3>

            <img src={imagen} alt={nombre} width="150" />
            <p>Precio: ${precio}</p>
            <p>Stock disponibl: {stock}</p>
            <button onClick={CompraClick}>Comprar</button>
            <span
                style={
                    {
                        cursor: "pointer",
                        marginLeft: "10px"
                    }
                }
                onClick={marcarComoFavorito}
            >
                {
                    esFavorito ? "⭐" : "✩"
                }
            </span>
        </div>
    );
}

export default Item;