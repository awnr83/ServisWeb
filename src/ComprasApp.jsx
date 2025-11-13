import { Routes, Route, Navigate } from 'react-router-dom'
import { NavBar } from './components/NavBar.jsx'
import {ComprasPage }from './pages/ComprasPage.jsx'
import { CarritoPage } from './pages/CarritoPage.jsx'
import { ProductsProviders } from './context/ProductsProviders.jsx'
import { CarritoProviders } from './context/CarritoProviders.jsx'

export const ComprasApp = () => {
    return (
        <ProductsProviders>
            <CarritoProviders>
                <NavBar></NavBar>
                <div className='container'>
                    <Routes>
                        <Route path={"/"} element={<ComprasPage/>}>  </Route>
                        <Route path={"/compras"} element={<ComprasPage/>}>  </Route>
                        <Route path={"/carrito"} element={<CarritoPage/>}>  </Route>
                        <Route path={"/*"} element={<Navigate to={"/"}/>}>  </Route>
                    </Routes>
                </div>
            </CarritoProviders>
        </ProductsProviders>
    )
}