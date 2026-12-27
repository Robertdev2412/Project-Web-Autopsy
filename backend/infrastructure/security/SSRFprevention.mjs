// backend/infrastucture/security/SSRF Prevention.mjs
import net from "node:net";
import dns from "node:dns/promises";
import ipaddr from "ipaddr.js";

function isPublicIP(address) {
    try {
        const parsed = ipaddr.process(address);
        return parsed.range() === "unicast";
    } catch {
        return false;
    }
}

function normalizeHostname(hostname) {
    let host = hostname
        .toLowerCase()
        .replace(/\.$/, "");

    if (host.startsWith("[") && host.endsWith("]")) {
        host = host.slice(1, -1);
    }
    return host;
}

export async function resolvePublicHost(hostname) {

    const host = normalizeHostname(hostname);

    if (
        !host ||
        host === "localhost" ||
        host === "local" ||
        host.endsWith(".localhost") ||
        host.endsWith(".local")
    ) {
        throw new Error("Local hostname is not allowed");
    }

    const ipType = net.isIP(host);

    // Jika berupa IP literal.
    if (ipType !== 0) {

        if (!isPublicIP(host)) {
            throw new Error("Non-public IP is not allowed");
        }

        return {
            hostname: host,
            addresses: [{
                address: host,
                family: ipType
            }]
        };
    }
    let addresses;

    try {
        addresses = await dns.lookup(host, {
            all: true,
            verbatim: true
        });
    } catch {
        throw new Error("Hostname resolution failed");
    }

    if (!addresses.length) {
        throw new Error("No IP address found");
    }

    const publicAddresses = [];

    // Semua hasil DNS harus aman.
    for (const address of addresses) {

        if (!isPublicIP(address.address)) {
            throw new Error("Unsafe destination detected");
        }

        publicAddresses.push({
            address: address.address,
            family: address.family
        });
    }

    return {
        hostname: host,
        addresses: publicAddresses
    };
}

export async function validatePublicHost(hostname) {
    await resolvePublicHost(hostname);
    return true;
}

