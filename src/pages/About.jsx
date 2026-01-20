import React from 'react';

const About = () => {
    return (
        <div style={{ padding: '4rem 0' }}>
            <div className="container">
                <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                    <h1 style={{ fontSize: '3rem', marginBottom: '2rem', color: 'var(--color-primary)' }}>Our Story</h1>
                    <p style={{ fontSize: '1.2rem', marginBottom: '2rem', color: '#6c757d' }}>
                        Mitti was born from a simple desire: to return to our roots.
                    </p>
                    <div style={{
                        height: '400px',
                        backgroundColor: '#e6e6e6',
                        borderRadius: '16px',
                        marginBottom: '3rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#999'
                    }}>
                        Brand Imagery Placeholder
                    </div>
                    <p style={{ lineHeight: '1.8', marginBottom: '1.5rem', textAlign: 'left' }}>
                        In a world cluttered with complex chemical compounds and 12-step routines, we found solace in the simple, time-tested wisdom of our ancestors. <strong>Multani Mitti</strong>, or Fuller's Earth, has been the secret to radiant skin for centuries in South Asia.
                    </p>
                    <p style={{ lineHeight: '1.8', marginBottom: '1.5rem', textAlign: 'left' }}>
                        We source our clay from the most authentic mineral-rich deposits, ensuring that what touches your skin is nothing but the purest earth. Our mission is to bridge the gap between ancient ayurvedic tradition and modern skincare needs.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default About;
