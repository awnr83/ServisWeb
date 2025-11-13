import { useContext, useEffect, useState } from "react"
import { CarritoContext } from "../context/CarritoContext"
import {useNavigate} from 'react-router-dom';
import DialogCompra from "../components/DialogCompra";

export const CarritoPage = () => {
  const navigate = useNavigate();
    const [openDialog, setOpenDialog] = useState(false);

  const { carrito, vaciarCarrito, quitarProduct, aumentarCantidadProduct, disminuirCantidadProduct} = useContext(CarritoContext)

  const total= () => {
    let aux=0;
    carrito.forEach(p => {
      const a= p.cant*p.price;
      aux = aux+a;
    });
    return aux;
  }
  const total2 = () => {
    return carrito.reduce((total, item) => total + item.price *item.cant, 0).toFixed(2)
  }

  useEffect(() => {
    if (carrito.length === 0) {
      navigate("/");
    }
  }, [carrito, navigate]);

const handlerTotal = () => {
    setOpenDialog(true);
  };

  const handlerReservar = () => {
    setOpenDialog(false);
    vaciarCarrito();
    navigate('/');
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  return (
    <div className="lista">
      <table className="table">
        <thead>
          <tr>
            <th scope="col">Cantidad</th>
            <th scope="col">Producto</th>
            <th scope="col">Precio Uni.</th>
            <th scope="col">Precio Total</th>
            <th scope="col">Eliminar</th>
          </tr>
        </thead>
        <tbody className="item-compra">
          {carrito?.map((product)=>(
            <tr key={product.id}>
              <th>
                <button className="btn btn-outline-warning me-2" onClick={()=>disminuirCantidadProduct(product.id)}>-</button>
                {product.cant}
                <button className="btn btn-outline-warning ms-2" onClick={()=>aumentarCantidadProduct(product.id)}>+</button>
              </th>
              <th>{product.title}</th>
              <td>{product.price}</td>
              <td>{product.cant*product.price}</td>
              <td><button className="btn btn-warning" onClick={()=>quitarProduct(product.id)}>Eliminar</button></td>
          </tr>
          ))}  
        </tbody>
      </table>
      {carrito.length>0 ? <div className="d-grid gap-2">
        <button className="btn btn-primary" 
          onClick={ ()=> handlerTotal() }
        >Total: $ <b>{total2()}</b></button>
        <DialogCompra open={openDialog} onClose={handleCloseDialog} carrito={carrito} total={total2} handlerReservar={handlerReservar}/>
      </div>
      : 
      <></>
      }
      
    </div>
  )
}
