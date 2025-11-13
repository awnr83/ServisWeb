import { useContext, useState } from 'react';
import '../styles/card.css';
import { CarritoContext } from '../context/CarritoContext';

export const CardCompra = ({product,  handlerAgregarProduct, handlerQuitarProduct, handlerAumentarCant, handlerDisminuirCant}) => {
 
    // const {agregarProduct, quitarProduct} = useContext(CarritoContext)

    const [added, setAdded]= useState(false)
    const acttionProduct=()=>{
        setAdded(!added)
    }

  return (
        <div className="tarjeta" key={product.id}>
            <img className="tarjeta-imagen" src={product.image} alt={product.title} />
            <div className='tarjeta-contenido'>
                <h3 className='tarjeta-titulo'>{product.title}</h3>
                <p className='tarjeta-precio'>$ {product.price}</p>
                <p className='tarjeta-descripcion'>{product.description}</p>
                {added? 
                    <button type="button" className="boton-quitar" onClick={(e)=>{
                        e.preventDefault()
                        // quitarProduct(product.id)
                        handlerQuitarProduct(product.id)
                        acttionProduct()
                    }}>-</button>
                :
                    <button type="button" className="boton-agregar" onClick={(e)=>{
                        e.preventDefault()
                        // agregarProduct(product)
                        handlerAgregarProduct(product)
                        acttionProduct()
                    }}>+</button>
                }
            </div>
      </div>
  )
}
