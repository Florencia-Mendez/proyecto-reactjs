import { useState } from "react";
import styles from "./TarjetaProducto.module.css"

function TarjetaProducto({ imagen, nombre, precio }) {
    const [favorito, setFavorito] = useState(false);

    const toogleFavorito = () => {
        setFavorito(!favorito)
    };

    return (
        <div className="col-md-4 mb-4">
            <div className={`card ${styles.card}`}>
                <img src={imagen} className={`card-img-top ${styles.cardImg}`} alt={nombre}/>

                <div className="card-body">
                    <h5 className="card-title">{nombre}</h5>
                    <p className="card-text">${precio}</p>

                    
                </div>

            </div>
            
        </div>

    );

}

export default TarjetaProducto;