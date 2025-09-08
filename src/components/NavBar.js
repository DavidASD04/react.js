import React from 'react';
import CartWidget from './CartWidget';

const NavBar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-container">
                {/* Logo de la tienda */}
                <div className="navbar-logo">
                    <h2>🛍️ Mi E-commerce</h2>
                </div>
                
                {/* Enlaces de navegación */}
                <ul className="navbar-menu">
                    <li className="navbar-item">
                        <a href="#home" className="navbar-link">Inicio</a>
                    </li>
                    <li className="navbar-item">
                        <a href="#products" className="navbar-link">Productos</a>
                    </li>
                    <li className="navbar-item">
                        <a href="#categories" className="navbar-link">Categorías</a>
                    </li>
                    <li className="navbar-item">
                        <a href="#contact" className="navbar-link">Contacto</a>
                    </li>
                </ul>
                
                {/* Widget del carrito */}
                <CartWidget />
            </div>
        </nav>
    );
};

export default NavBar;
