import React, { useState, useEffect } from 'react';

const Contact = () => {
    const [data, setData] = useState(null);

    useEffect(() => {
        fetch('http://localhost:5000/api/contact')
            .then(res => res.json())
            .then(data => setData(data));
    }, []);

    return (
        <div className="page-container">
            <div className="hero-section">
                <h1 className="page-title">📞 Contact Us</h1>
                <p className="page-subtitle">Get in touch with our team</p>
            </div>

            <div className="content-card">
                <div className="contact-content">
                    <div className="contact-info">
                        <h2 className="section-title">Contact Information</h2>
                        
                        {data && (
                            <div className="contact-details">
                                <div className="contact-item">
                                    <span className="contact-icon">📧</span>
                                    <div>
                                        <h3>Email</h3>
                                        <p>{data.email}</p>
                                    </div>
                                </div>
                                
                                <div className="contact-item">
                                    <span className="contact-icon">📱</span>
                                    <div>
                                        <h3>Phone</h3>
                                        <p>{data.phone}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="contact-methods">
                            <div className="method-card">
                                <div className="method-icon">💬</div>
                                <h3>Live Chat</h3>
                                <p>Available 24/7</p>
                            </div>
                            
                            <div className="method-card">
                                <div className="method-icon">📨</div>
                                <h3>Email Support</h3>
                                <p>Response within 24h</p>
                            </div>
                            
                            <div className="method-card">
                                <div className="method-icon">📞</div>
                                <h3>Phone Call</h3>
                                <p>Mon-Fri, 9AM-6PM</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;