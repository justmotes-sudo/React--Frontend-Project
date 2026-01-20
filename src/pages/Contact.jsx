import React, { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

const Contact = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div style={{ padding: '4rem 0' }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>

                {/* Contact Info */}
                <div>
                    <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>Get in Touch</h1>
                    <p style={{ marginBottom: '3rem', color: '#6c757d' }}>We'd love to hear from you. Questions, feedback, or just to say hello.</p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                            <div style={{ padding: '1rem', backgroundColor: 'rgba(224, 122, 95, 0.1)', borderRadius: '50%', color: 'var(--color-primary)' }}>
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 style={{ marginBottom: '0.5rem' }}>Visit Us</h3>
                                <p style={{ color: '#6c757d' }}>123 Earthy Lane,<br />Greenwich, Nature City</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                            <div style={{ padding: '1rem', backgroundColor: 'rgba(224, 122, 95, 0.1)', borderRadius: '50%', color: 'var(--color-primary)' }}>
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 style={{ marginBottom: '0.5rem' }}>Email Us</h3>
                                <p style={{ color: '#6c757d' }}>hello@mittiskincare.com</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                            <div style={{ padding: '1rem', backgroundColor: 'rgba(224, 122, 95, 0.1)', borderRadius: '50%', color: 'var(--color-primary)' }}>
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 style={{ marginBottom: '0.5rem' }}>Call Us</h3>
                                <p style={{ color: '#6c757d' }}>+1 (555) 123-4567</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
                    {submitted ? (
                        <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                            <h3 style={{ color: 'var(--color-secondary)', marginBottom: '1rem' }}>Message Sent!</h3>
                            <p>Thank you for reaching out. We'll get back to you shortly.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Name</label>
                                <input required type="text" style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #e0e0e0', outline: 'none' }} placeholder="Your name" />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email</label>
                                <input required type="email" style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #e0e0e0', outline: 'none' }} placeholder="your@email.com" />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Message</label>
                                <textarea required rows="4" style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #e0e0e0', outline: 'none', fontFamily: 'inherit' }} placeholder="How can we help?"></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>Send Message</button>
                        </form>
                    )}
                </div>

            </div>
        </div>
    );
};

export default Contact;
