import { useState } from 'react';

export default function LookupForm({ onDetect, loading }) {
    const [ip, setIp] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted with IP:', ip);
        if (ip.trim()) onDetect(ip.trim());
    };

    const isValidIP = (ip) => {
        const ipRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
        return ipRegex.test(ip);
    };

    return (
        <div className="lookup-form">
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <input
                        type="text"
                        className="form-input"
                        placeholder="Enter IP address (e.g., 8.8.8.8)"
                        value={ip}
                        onChange={(e) => setIp(e.target.value)}
                        disabled={loading}
                    />
                    <button
                        type="submit"
                        className="form-button"
                        disabled={loading || !ip.trim() || !isValidIP(ip.trim())}
                    >
                        {loading ? 'Detecting...' : 'Detect'}
                    </button>
                </div>
            </form>
            {ip.trim() && !isValidIP(ip.trim()) && (
                <p style={{color: 'var(--error-color)', marginTop: '0.5rem', fontSize: '0.875rem'}}>
                    Please enter a valid IP address
                </p>
            )}
        </div>
    );
}
// src/components/LookupForm.jsx
// This component is responsible for rendering the input form where users can enter an IP address
// to be detected for proxies and VPNs. It uses Material-UI components for styling and layout.
// The LookupForm component maintains its own state for the IP address input using the useState hook.
// When the user submits the form, it calls the onDetect function passed as a prop with
// the entered IP address. This function is typically defined in the parent component (DetectPage)
// and is responsible for making the API call to detect proxies and VPNs.
// The component includes a TextField for input and a Button to submit the form.
// It is designed to be reusable and can be styled further as needed.
