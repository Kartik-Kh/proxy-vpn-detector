const IPCIDR = require('ip-cidr').default;
const vpnRanges = require('../data/vpn_ranges.json');

function isProxyOrVPN(ip){
    for (let cidr of vpnRanges) {
        const cidrObj = new IPCIDR(cidr);
        if (cidrObj.contains(ip)) {
            return true;
        }
    }
    return false;
}

module.exports = isProxyOrVPN;
//this function checks if the given IP address is within any of the CIDR ranges defined in vpnRanges.json
//it returns true if the IP is found in any of the ranges, otherwise it returns false
// This file defines a service that checks if an IP address is within known VPN or proxy ranges.
// It uses the IPCIDR library to determine if the IP falls within any of the CIDR ranges specified in vpnRanges.json.
// The function isProxyOrVPN takes an IP address as input and returns true if it is within
// any of the defined VPN or proxy ranges, otherwise it returns false.