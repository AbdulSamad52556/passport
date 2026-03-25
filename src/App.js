import React, { useState } from 'react';
import axios from 'axios';

function App() {
    const [file, setFile] = useState(null);
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
        setData(null);
        setError(null);
    };

    const handleUpload = async () => {
        if (!file) {
            setError('Please select a file first.');
            return;
        }

        setLoading(true);
        setError(null);

        const formData = new FormData();
        formData.append('uploaded_image', file);

        try {
            // Backend URL - Check port if needed (assuming 8000)
            const response = await axios.post('https://occ.winnersclubsuper.online/api/passport/upload/', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            console.log(response.data)
            setData(response.data);
        } catch (err) {
            console.error(err);
            setError('Upload failed. Please check backend connection or file format.');
        } finally {
            setLoading(false);
        }
    };

    const containerStyle = {
        maxWidth: '600px',
        margin: '40px auto',
        fontFamily: 'Arial, sans-serif',
        padding: '20px',
        border: '1px solid #ddd',
        borderRadius: '8px',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
    };

    const headerStyle = {
        textAlign: 'center',
        marginBottom: '30px',
        color: '#333'
    };

    const inputGroupStyle = {
        marginBottom: '20px',
        display: 'flex',
        gap: '10px',
        justifyContent: 'center'
    };

    const buttonStyle = {
        padding: '10px 20px',
        backgroundColor: '#007bff',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '16px'
    };

    const dataBoxStyle = {
        backgroundColor: '#f8f9fa',
        padding: '15px',
        borderRadius: '4px',
        marginTop: '20px',
        overflowX: 'auto'
    };

    return (
        <div style={containerStyle}>
            <h1 style={headerStyle}>Passport OCR</h1>

            <div style={inputGroupStyle}>
                <input type="file" onChange={handleFileChange} accept="image/*,.pdf" />
                <button onClick={handleUpload} style={buttonStyle} disabled={loading}>
                    {loading ? 'Processing...' : 'Upload & Scan'}
                </button>
            </div>

            {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

            {data && (
                <div style={dataBoxStyle}>
                    <h3>Extracted Data:</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '10px' }}>
                        <strong>Passport Number:</strong> <span>{data.passport_number || 'N/A'}</span>
                        <strong>First Name:</strong> <span>{data.first_name || 'N/A'}</span>
                        <strong>Last Name:</strong> <span>{data.last_name || 'N/A'}</span>
                        <strong>Nationality:</strong> <span>{data.nationality || 'N/A'}</span>
                        <strong>Date of Birth:</strong> <span>{data.date_of_birth || 'N/A'}</span>
                        <strong>Gender:</strong> <span>{data.gender || 'N/A'}</span>
                        <strong>Issue Date:</strong> <span>{data.issue_date || 'N/A'}</span>
                        <strong>Expiry Date:</strong> <span>{data.expiry_date || 'N/A'}</span>
                    </div>

                    <h4 style={{ marginTop: '20px' }}>Raw JSON Response:</h4>
                    <pre>{JSON.stringify(data, null, 2)}</pre>

                    {data.uploaded_image && (
                        <div style={{ marginTop: '20px', textAlign: 'center' }}>
                            <p>Uploaded Image:</p>
                            <img
                                src={`http://localhost:8000${data.uploaded_image}`}
                                alt="Passport"
                                style={{ maxWidth: '100%', border: '1px solid #ccc' }}
                            />
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default App;
