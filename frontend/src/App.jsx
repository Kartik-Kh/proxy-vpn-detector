import DetectPage from './pages/DetectPage';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <div className="app-header">
        <h1 className="app-title">Proxy & VPN Detector</h1>
        <p className="app-subtitle">Advanced IP address analysis and detection</p>
      </div>
      <DetectPage />
    </div>
  );
}

export default App;
// src/App.jsx
// This is the main entry point of the application where the DetectPage component is rendered.
// It imports the DetectPage component from the pages directory and renders it within the App component.
// The DetectPage component handles the logic for detecting proxies and VPNs based on user input.
// The application uses React for building the user interface and Axios for making HTTP requests to the backend
// API for detecting proxies and VPNs based on IP addresses.
