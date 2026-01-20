import React, { useState } from 'react';
import { Star, Check, Plus, Minus, ShoppingBag } from 'lucide-react';
import './Product.css';

const Product = () => {
    const [quantity, setQuantity] = useState(1);

    const handleQuantity = (type) => {
        if (type === 'inc') setQuantity(q => q + 1);
        if (type === 'dec' && quantity > 1) setQuantity(q => q - 1);
    };

    return (
        <div className="product-page">
            <div className="container">
                <div className="product-grid">
                    {/* Product Image Gallery */}
                    <div className="product-gallery">
                        <div className="main-image">
                            <div className="placeholder-image">
                                <span>Multani Mitti<br />Facewash</span>
                            </div>
                        </div>
                        <div className="thumbnails">
                            {[1, 2, 3].map((item) => (
                                <div key={item} className="thumbnail"></div>
                            ))}
                        </div>
                    </div>

                    {/* Product Details */}
                    <div className="product-info">
                        <div className="product-header">
                            <span className="product-badge">Best Seller</span>
                            <h1>Multani Mitti Facewash</h1>
                            <div className="product-rating">
                                <div className="stars">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={16} fill="#F2CC8F" stroke="#F2CC8F" />
                                    ))}
                                </div>
                                <span>(128 Reviews)</span>
                            </div>
                            <p className="price">$24.00</p>
                        </div>

                        <p className="description">
                            Experience the ancient healing power of Fullers Earth (Multani Mitti).
                            This gentle cleanser removes impurities, controls oil, and leaves your skin
                            feeling fresh and glowing without drying it out. Enriched with Saffron and Turmeric.
                        </p>

                        <div className="benefits">
                            <div className="benefit-item">
                                <Check size={16} className="check-icon" />
                                <span>Deep Pore Cleansing</span>
                            </div>
                            <div className="benefit-item">
                                <Check size={16} className="check-icon" />
                                <span>Oil Control</span>
                            </div>
                            <div className="benefit-item">
                                <Check size={16} className="check-icon" />
                                <span>Anti-Acne Formula</span>
                            </div>
                        </div>

                        <div className="purchase-options">
                            <div className="quantity-selector">
                                <button onClick={() => handleQuantity('dec')}><Minus size={16} /></button>
                                <span>{quantity}</span>
                                <button onClick={() => handleQuantity('inc')}><Plus size={16} /></button>
                            </div>
                            <button className="btn btn-primary add-to-cart">
                                <ShoppingBag size={20} />
                                Add to Cart
                            </button>
                        </div>

                        <div className="product-meta">
                            <p><strong>Size:</strong> 100ml / 3.4 fl oz</p>
                            <p><strong>Skin Type:</strong> Oily, Combination, Normal</p>
                        </div>
                    </div>
                </div>

                {/* Detailed Tabs/Sections */}
                <div className="product-details-section">
                    <h2>Ingredients</h2>
                    <p>Aqua, Multani Mitti (Fullers Earth), Turmeric Extract, Saffron Extract, Aloe Vera Gel, Vitamin E, Glycerin, Coconut Oil Derivatives.</p>
                </div>
            </div>
        </div>
    );
};

export default Product;
