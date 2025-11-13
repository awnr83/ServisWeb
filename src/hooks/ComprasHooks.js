import { useState } from 'react'
import { getProduts } from '../service/StoreApi'

export const ComprasHooks = () => {
    const [products, setProducts]= useState([])
    
    const allProducts = async () =>{
        const data = await getProduts()
        setProducts(data || [])
    }

  return {
    products, allProducts
  }
}
