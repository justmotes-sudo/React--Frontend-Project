import React from 'react';
import { ArrowRight, Star, Leaf, Droplet, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container hero-content">
                    <div className="hero-text">
                        <h1>Rediscover Your <br /><span className="highlight">Natural Glow</span></h1>
                        <p>Authentic Multani Mitti skincare for the modern soul. Pure, organic, and effective.</p>
                        <div className="hero-btns">
                            <Link to="/products" className="btn btn-primary">Shop Now</Link>
                            <Link to="/about" className="btn btn-secondary">Our Story</Link>
                        </div>
                        <div className="hero-stats">
                            <div className="stat-item">
                                <span className="stat-number">100%</span>
                                <span className="stat-label">Organic</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">0%</span>
                                <span className="stat-label">Chemicals</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">5k+</span>
                                <span className="stat-label">Happy Skin</span>
                            </div>
                        </div>
                    </div>
                    <div className="hero-image">
                        {/* Placeholder for Hero Image - utilizing a gradient/shape for now if no image */}
                        <div className="hero-blob"></div>
                        <div className="glass product-card-float">
                            <div className="float-content">
                                <h3>Multani Mitti Facewash</h3>
                                <div className="rating">
                                    <Star size={16} fill="#F2CC8F" stroke="#F2CC8F" />
                                    <Star size={16} fill="#F2CC8F" stroke="#F2CC8F" />
                                    <Star size={16} fill="#F2CC8F" stroke="#F2CC8F" />
                                    <Star size={16} fill="#F2CC8F" stroke="#F2CC8F" />
                                    <Star size={16} fill="#F2CC8F" stroke="#F2CC8F" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <div className="section-header">
                        <h2>Why Choose Mitti?</h2>
                        <p>Nature's best kept secrets, bottled for you.</p>
                    </div>

                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon"><Leaf size={32} /></div>
                            <h3>100% Organic</h3>
                            <p>Sourced directly from the earth, with no synthetic additives or preservatives.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon"><Droplet size={32} /></div>
                            <h3>Deep Hydration</h3>
                            <p>Our unique formula cleanses without stripping away your skin's natural oils.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon"><ShieldCheck size={32} /></div>
                            <h3>Dermatologist Tested</h3>
                            <p>Safe for all skin types, including sensitive and acne-prone skin.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Banner Section */}
            <section className="banner-section">
                <div className="container banner-content">
                    <h2>"The most authentic clay mask experience I've ever had."</h2>
                    <Link to="/products" className="link-arrow">
                        Shop the Collection <ArrowRight size={20} />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
