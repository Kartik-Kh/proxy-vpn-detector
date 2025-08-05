export default function ResultCard({ result }) {
    if (!result) {
        return (
            <div className="results-card">
                <div className="no-results">
                    💡 Enter an IP address above to start detection
                </div>
            </div>
        );
    }
    
    const isProxyVPN = result.verdict === "PROXY/VPN";
    
    return (
        <div className="results-card">
            <div className="results-header">
                <div className="ip-address">{result.ip}</div>
                <div className={`verdict-badge ${isProxyVPN ? 'verdict-error' : 'verdict-success'}`}>
                    {isProxyVPN ? '🚫 ' + result.verdict : '✅ ' + result.verdict}
                </div>
            </div>
            
            <div className="whois-section">
                <h4 className="whois-title">📊 WHOIS Information</h4>
                <div className="whois-info">
                    <div className="whois-item">
                        <div className="whois-label">Registrar</div>
                        <div className="whois-value">{result.whois.registrar}</div>
                    </div>
                    <div className="whois-item">
                        <div className="whois-label">Created</div>
                        <div className="whois-value">{result.whois.created}</div>
                    </div>
                    <div className="whois-item">
                        <div className="whois-label">Country</div>
                        <div className="whois-value">{result.whois.country}</div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// src/components/ResultCard.jsx
// This component is responsible for displaying the results of the proxy and VPN detection.
// It receives the detection result as a prop and renders it in a Material-UI Card component.
// The result is displayed in a human-readable format, with the IP address, verdict, registrar,
// creation date, and country information.
// The verdict is highlighted using a Chip component, which changes color based on whether the
// result is a proxy/VPN or not.
// The ResultCard component is designed to be reusable and can be styled further as needed.
// It is typically used in the DetectPage component to show the results after a user submits an
// IP address for detection. The component uses Material-UI for consistent styling and layout.
// It is designed to enhance the user experience by providing clear and concise information about the detection results
// in a visually appealing manner.
// The component checks if the result is null and returns null if no result is available, preventing
// unnecessary rendering. This is useful for cases where the user has not yet submitted an IP address
// for detection or if there was an error in the detection process.
// The component is styled with inline styles for margin and layout, making it easy to integrate
// into the overall design of the application. It can be further customized to match the application's theme
// or design requirements.