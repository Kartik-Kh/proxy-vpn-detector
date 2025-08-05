function getWhoisData(ip) {
    return {
        registrar: "Example Registrar",
        created: "2025-05-08",
        country: "India"
    };
}

module.exports = getWhoisData;
// This function simulates fetching WHOIS data for a given IP address.
// It returns a mock object with registrar, creation date, and country information.
// This file defines a service that retrieves WHOIS data for a given IP address.
// It currently returns a static object with example data, but can be extended to fetch real WHOIS data in the future.
// This file defines a route for detecting if an IP address is a proxy or VPN.
// It uses the getWhoisData function to retrieve WHOIS information for the provided IP address.