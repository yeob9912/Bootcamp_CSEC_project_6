import React, { useState, useEffect } from 'react';

const Dynamic = () => {
    const [time, setTime] = useState(new Date());
    const [data, setData] = useState(null);

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        fetch('http://localhost:5000/api/dynamic')
            .then(res => res.json())
            .then(data => setData(data));

        return () => clearInterval(timer);
    }, []);

    const getGreeting = () => {
        const hour = time.getHours();
        if (hour < 12) return "🌅 Good Morning!";
        if (hour < 18) return "☀️ Good Afternoon!";
        return "🌙 Good Evening!";
    };

    return (
        <div className="page-container">
            <div className="hero-section">
                <h1 className="page-title">🔄 Dynamic Data</h1>
                <p className="page-subtitle">Real-time information from server</p>
            </div>

            <div className="content-card">
                <div className="dynamic-content">
                   
                    <div className="dynamic-card highlight">
                        <div className="dynamic-icon">🕒</div>
                        <div>
                            <h3>Live Clock</h3>
                            <p className="time-display">{time.toLocaleTimeString()}</p>
                            <p className="date-display">{time.toLocaleDateString()}</p>
                        </div>
                    </div>

                    
                    <div className="dynamic-card">
                        <div className="dynamic-icon">👋</div>
                        <div>
                            <h3>Greeting</h3>
                            <p className="greeting-text">{getGreeting()}</p>
                        </div>
                    </div>

                    {data && (
                        <div className="dynamic-card">
                            <div className="dynamic-icon">📊</div>
                            <div>
                                <h3>Server Data</h3>
                                <p className="server-message">{data.message}</p>
                                <p className="timestamp">Timestamp: {data.timestamp}</p>
                            </div>
                        </div>
                    )}

                    <div className="stats-grid">
                        <div className="stat-item">
                            <h4>Hour</h4>
                            <p className="stat-value">{time.getHours()}</p>
                        </div>
                        
                        <div className="stat-item">
                            <h4>Minute</h4>
                            <p className="stat-value">{time.getMinutes()}</p>
                        </div>
                        
                        <div className="stat-item">
                            <h4>Second</h4>
                            <p className="stat-value">{time.getSeconds()}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dynamic;