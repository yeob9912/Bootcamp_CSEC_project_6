import React, { useState, useEffect } from 'react';

const About = () => {
    const [data, setData] = useState(null);

    useEffect(() => {
        fetch('http://localhost:5000/api/about')
            .then(res => res.json())
            .then(data => setData(data));
    }, []);

    return (
        <div className="page-container">
            <div className="hero-section">
                <h1 className="page-title">📖 About This Project</h1>
                <p className="page-subtitle">Learn Express.js with MVC pattern</p>
            </div>

            <div className="content-card">
                <div className="about-content">
                    <div className="about-text">
                        <h2 className="section-title">Project Information</h2>
                        {data && (
                            <div className="info-box">
                                <p className="highlight-text">{data.message}</p>
                                <p className="description">{data.description}</p>
                            </div>
                        )}
                    </div>

                    <div className="tech-stack">
                        <h3 className="section-subtitle">🛠️ Technology Used</h3>
                        <div className="tech-tags">
                            <span className="tech-tag">Express.js</span>
                            <span className="tech-tag">Node.js</span>
                            <span className="tech-tag">React</span>
                            <span className="tech-tag">MVC</span>
                            <span className="tech-tag">JSON API</span>
                        </div>
                    </div>

                    <div className="features-list">
                        <h3 className="section-subtitle">✨ Key Features</h3>
                        <ul className="features">
                            <li className="feature-item">✅ MVC Architecture</li>
                            <li className="feature-item">✅ RESTful Endpoints</li>
                            <li className="feature-item">✅ JSON Responses</li>
                            <li className="feature-item">✅ Dynamic Data</li>
                            <li className="feature-item">✅ Error Handling</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;