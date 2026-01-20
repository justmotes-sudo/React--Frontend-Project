import React from 'react';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-brand">
                    <h2 className="footer-logo">Mitti.</h2>
                    <p>Pure, organic skincare rooted in nature. Rediscover the glow of your skin with our authentic Multani Mitti formulas.</p>
                </div>

                <div className="footer-links">
                    <h3>Shop</h3>
                    <ul>
                        <li><a href="/products">All Products</a></li>
                        <li><a href="#">Facewash</a></li>
                        <li><a href="#">Face Packs</a></li>
                        <li><a href="#">Bundles</a></li>
                    </ul>
                </div>

                <div className="footer-links">
                    <h3>Company</h3>
                    <ul>
                        <li><a href="/about">Our Story</a></li>
                        <li><a href="#">Sustainability</a></li>
                        <li><a href="/contact">Contact Us</a></li>
                        <li><a href="#">FAQs</a></li>
                    </ul>
                </div>

                <div className="footer-social">
                    <h3>Connect</h3>
                    <div className="social-icons">
                        <a href="#"><Instagram size={20} /></a>
                        <a href="#"><Facebook size={20} /></a>
                        <a href="#"><Twitter size={20} /></a>
                    </div>
                    <a href="mailto:hello@mitti.com" className="contact-email">
                        <Mail size={16} /> hello@mitti.com
                    </a>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Mitti Skincare. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
