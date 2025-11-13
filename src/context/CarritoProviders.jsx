import { useReducer } from "react";
import { CarritoContext } from "./CarritoContext"

const initialState = [];

export const CarritoProviders = ({children}) => {

  const carritoReducer = (state = initialState, action = {}) => {
    switch (action.type) {
      case '[CARRITO] Agregar Product':{
        const nuevoProducto = {
        ...action.payload, 
        cant: 1
      }
        return[...state, nuevoProducto];
      }
      case '[CARRITO] Quitar Product':
        return state.filter(prod=> prod.id !== action.payload);
      case '[CARRITO] aumentar cantidad Product':{
        const id = action.payload
        const existe = state.find(item => item.id === id)
        if (existe) {
          return state.map(item =>
            item.id === id
              ? { ...item, cant: item.cant + 1 }
              : item
          )
        }

        break;
      }
      case '[CARRITO] disminuir cantidad Product':{
        const id = action.payload
        return state
          .map(item =>
            item.id === id
              ? { ...item, cant: item.cant - 1 }
              : item
          )
          .filter(item => item.cant > 0)
      }
      case '[CARRITO] vaciar carrito':{
        return []
      }
      default:
        return state;
    }
  }

  const [carrito, dispatch]=useReducer(carritoReducer, initialState)

  const agregarProduct = (product) => {
    const action={
      type: '[CARRITO] Agregar Product',
      payload:product
    }
    dispatch(action)
  }
  const quitarProduct = (id) => {
    const action={
      type: '[CARRITO] Quitar Product',
      payload:id
    }
    dispatch(action)
  }
  const aumentarCantidadProduct = (id) => {
    const action={
      type: '[CARRITO] aumentar cantidad Product',
      payload:id
    }
    dispatch(action)
  }
  const disminuirCantidadProduct = (id) => {
    const action={
      type: '[CARRITO] disminuir cantidad Product',
      payload:id
    }
    dispatch(action)
  }
  const vaciarCarrito = () => {
    const action={
      type: '[CARRITO] vaciar carrito',
      payload:null
    }
    dispatch(action)
  }
  

  return (
    <CarritoContext.Provider value={{ carrito, vaciarCarrito, agregarProduct, quitarProduct, aumentarCantidadProduct, disminuirCantidadProduct}}>
      {children}
    </CarritoContext.Provider>
  )
}
