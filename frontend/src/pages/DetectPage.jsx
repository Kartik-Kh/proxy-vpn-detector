import { useState } from 'react';
import LookupForm from '../components/LookupForm';
import ResultCard from '../components/ResultCard';
import axios from 'axios';

export default function DetectPage() {
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    
    const handleDetect = async (ip) => {
        setLoading(true);
        try {
            console.log('Making API call to:', `${import.meta.env.VITE_API_BASE_URL}/api/detect`);
            const res = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/detect`, { ip});
            console.log('API response:', res.data);
            setResult(res.data);
        }
        catch (err){
            console.error('API Error:', err);
            alert("Error detecting IP Address. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <LookupForm onDetect={handleDetect} loading={loading} />
            <ResultCard result={result} />
        </div>
    );
}

// src/pages/DetectPage.jsx
// This is the page component responsible for the proxy and VPN detection functionality.
// It imports the necessary components and libraries, manages the state for the detection results,
// and handles the detection logic when the user submits an IP address for lookup.
// The component uses Axios to make HTTP requests to the backend API for detecting proxies and VPNs.
// The results are displayed using the ResultCard component, which shows the detection results to the user.
// The LookupForm component is used to capture user input for the IP address to be detected.
// The DetectPage component is styled with inline styles for padding and layout.
// It is designed to be the main page of the application where users can interact with the detection features.
//