import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ShoppingBag } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="navbar glass">
            <div className="container nav-content">
                <Link to="/" className="logo">
                    Mitti<span className="logo-dot">.</span>
                </Link>

                {/* Desktop Menu */}
                <ul className="nav-links">
                    <li><NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink></li>
                    <li><NavLink to="/products" className={({ isActive }) => isActive ? "active" : ""}>Shop</NavLink></li>
                    <li><NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>Our Story</NavLink></li>
                    <li><NavLink to="/contact" className={({ isActive }) => isActive ? "active" : ""}>Contact</NavLink></li>
                </ul>

                <div className="nav-actions">
                    <button className="cart-btn">
                        <ShoppingBag size={20} />
                        <span className="cart-count">0</span>
                    </button>

                    <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="mobile-menu glass">
                        <ul className="mobile-links">
                            <li><Link to="/" onClick={() => setIsOpen(false)}>Home</Link></li>
                            <li><Link to="/products" onClick={() => setIsOpen(false)}>Shop</Link></li>
                            <li><Link to="/about" onClick={() => setIsOpen(false)}>Our Story</Link></li>
                            <li><Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link></li>
                        </ul>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
