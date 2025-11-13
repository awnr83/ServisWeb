import { useEffect } from 'react'
import { ProductsContext } from './ProductsContext'
import { ComprasHooks } from '../hooks/ComprasHooks'

export const ProductsProviders = ({children}) => {
    
  const {products, allProducts}= ComprasHooks()  
  useEffect(()=> {
      allProducts()
  },[])
  
  return (
    <ProductsContext.Provider value={{ products }}>
      {children}
    </ProductsContext.Provider>
  )
}
