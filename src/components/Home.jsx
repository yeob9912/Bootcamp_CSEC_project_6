import React, { useState, useEffect } from 'react';

const Home = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:5000/api/')
            .then(res => res.json())
            .then(data => {
                setData(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    return (
        <div className="page-container">
            <div className="hero-section">
                <h1 className="page-title">🏠 Welcome to Learn Backend Developer</h1>
                <p className="page-subtitle">A complete full-stack application</p>
            </div>

            <div className="content-card">
                <h2 className="section-title">Backend Response</h2>
                
                {loading ? (
                    <div className="loading">
                        <div className="spinner"></div>
                        <p>Connecting to server...</p>
                    </div>
                ) : (
                    <div className="response-box">
                        <p className="message">{data?.message}</p>
                        <div className="status-badge">
                            <span className="dot green"></span>
                            Server Connected
                        </div>
                    </div>
                )}

                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon">⚡</div>
                        <h3>Fast Backend</h3>
                        <p>Express.js powered server</p>
                    </div>
                    
                    <div className="feature-card">
                        <div className="feature-icon">🏗️</div>
                        <h3>MVC Pattern</h3>
                        <p>Clean architecture</p>
                    </div>
                    
                    <div className="feature-card">
                        <div className="feature-icon">📊</div>
                        <h3>Real-time Data</h3>
                        <p>Dynamic endpoints</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;