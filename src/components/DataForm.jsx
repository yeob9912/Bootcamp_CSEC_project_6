import React, { useState } from 'react';

const DataForm = () => {
    const [formData, setFormData] = useState({ 
        name: '', 
        email: '', 
        message: '' 
    });
    const [response, setResponse] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        try {
            const res = await fetch('http://localhost:5000/api/data', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            setResponse(data);
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="page-container">
            <div className="hero-section">
                <h1 className="page-title">📤 Submit Data</h1>
                <p className="page-subtitle">Send JSON data to the backend</p>
            </div>

            <div className="content-card">
                <form onSubmit={handleSubmit} className="data-form">
                    <div className="form-group">
                        <label>Name *</label>
                        <input 
                            type="text" 
                            name="name"
                            value={formData.name} 
                            onChange={handleChange}
                            required 
                             className='input-group'
                        />
                    </div>
                    
                    <div className="form-group">
                        <label>Email *</label>
                        <input 
                            type="email" 
                            name="email"
                            value={formData.email} 
                            onChange={handleChange}
                            required 
                            className='input-group'
                        />
                    </div>
                    
                    <div className="form-group">
                        <label>Message</label>
                        <textarea 
                            name="message"
                            value={formData.message} 
                            onChange={handleChange}
                            rows="4"
                             className='input-group'
                        />
                    </div>
                    
                    <button type="submit" className="submit-btn" disabled={loading}>
                        {loading ? 'Sending...' : 'Submit Data'}
                    </button>
                </form>

                {response && (
                    <div className="response-card">
                        <h3>✅ Server Response:</h3>
                        <div className="response-info">
                            <p><strong>Status:</strong> {response.success ? 'Success' : 'Failed'}</p>
                            <p><strong>Message:</strong> {response.message}</p>
                        </div>
                        <pre className="json-response">
                            {JSON.stringify(response.data, null, 2)}
                        </pre>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DataForm;