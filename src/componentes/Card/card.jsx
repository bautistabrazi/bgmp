import './card.css';

function Card(p){

    return(
        <div className='div-card' key={p.id}>
            <img src={p.imagen} alt={p.titulo} className='imagen'/>
            <div className='caracteristicas'>
                <h2 className='titulo'>{p.titulo}</h2>
                <p className='descripcion'>{p.descripcion}</p>
                <div className='section-caracteristicas'>
                    <h3 className='precio'>${p.precio}</h3>
                    <button className='boton'>Agregar al Carrito</button>
                </div>
            </div>
        </div>
        )
}

export default Card;
