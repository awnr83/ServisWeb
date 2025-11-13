import { useContext } from "react"
import { ProductsContext } from "../context/ProductsContext"
import { CarritoContext } from "../context/CarritoContext"
import { CardCompra } from "../components/CardCompra"


export const ComprasPage = () => {

    const { products }= useContext(ProductsContext)
    const { carrito, agregarProduct, quitarProduct, aumentarCantidadProduct, disminuirCantidadProduct} = useContext(CarritoContext)

    const handlerAgregarProduct=(product)=>{
      agregarProduct(product)
    }
    const handlerQuitarProduct=(id)=>{
      quitarProduct(id)
    }
    const handlerAumentarCant=(id)=>{
      aumentarCantidadProduct(id)
    }
    const handlerDisminuirCant=(id)=>{
      disminuirCantidadProduct(id)
    }


  return (
    <>
        <h1>Productos Disponibles</h1>
        <hr/>
        {products?.length === 0 ? (
        <p>Cargando productos...</p>
      ) : (
        products?.map(product => (
            <CardCompra key={product.id} 
            product={product}
            handlerAgregarProduct={()=>handlerAgregarProduct(product)}
            handlerQuitarProduct={()=>handlerQuitarProduct(product.id)}
            handlerAumentarCant={()=>handlerAumentarCant(product.id)}
            handlerDisminuirCant={()=>handlerDisminuirCant(product.id)}
            />
        ))
      )}
    </>
  )
}