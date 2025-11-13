import {NavLink} from 'react-router-dom'
import { Badge } from '@mui/material'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { ComprasHooks } from '../hooks/ComprasHooks';
import { useContext } from 'react';
import { CarritoContext } from '../context/CarritoContext';


export const NavBar = () => {

    const { carrito } = useContext(CarritoContext)
    
  return (
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
            <div className="container-fluid">
                <NavLink to={"/"} className="navbar-brand">Servicios</NavLink>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                    <li className="nav-item">
                    <NavLink to={"/listado"} className="nav-link active" aria-current="page">Productos</NavLink>
                    </li>
                </ul>

                { carrito.length === 0 
                ? <ShoppingCartOutlinedIcon color="action" /> 
                : <NavLink to={"/carrito"} className="nav-link active" aria-current="page" href="#">
                    <Badge badgeContent={carrito.length} color="primary">
                        <ShoppingCartIcon color="action" />
                    </Badge>
                  </NavLink>
                }
                
                </div>
            </div>
    </nav>
  )
}