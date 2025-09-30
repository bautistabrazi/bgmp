import './contenedor.css';
import { useEffect, useState } from 'react';
import { supabase } from '../../supabase.js';
import Card from '../Card/card.jsx'

function Contenedor(){

    const [productos, setProductos] = useState([])
    useEffect(()=>{
        async function obtenerProductos (){
            const { data, error } = await supabase.from("productos").select("*")             

            if (error) {
                console.error(error)
                return []
            } else{
                setProductos(data)
            }
        }
        obtenerProductos();

    }, []);

    return(
        <div className='contenedor'>
            {productos.map(producto=>(
                <Card {...producto}></Card>
            ))}
        </div>

    )
}

export default Contenedor;

