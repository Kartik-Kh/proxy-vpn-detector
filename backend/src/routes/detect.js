const express = require('express');
const router = express.Router();
const isProxyOrVPN = require("../services/cidrCheck");
const getWhoisData = require("../services/whoisService");

router.post('/', (req, res) => {
    const { ip } = req.body;
    if (!ip) return res.status(400).json({ error: "IP address is required" });
    const verdict = isProxyOrVPN(ip) ? "PROXY/VPN" : 'ORIGINAL';
    const whois = getWhoisData(ip);

    return res.json({ ip, verdict, whois });
});

module.exports = router;
// This route handles POST requests to detect if an IP is a proxy or VPN.   
// It uses the isProxyOrVPN function to check the IP against known ranges and retrieves WHOIS data using getWhoisData.
// The response includes the IP address, its verdict (either "PROXY/VPN" or "ORIGINAL"), and the WHOIS data associated with that IP.
// This file defines a route for detecting if an IP address is a proxy or VPN.
// This file defines a service that checks if an IP address is within known VPN or proxy ranges.
// This file defines a service that retrieves WHOIS data for a given IP address.
