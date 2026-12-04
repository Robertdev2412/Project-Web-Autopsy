// backend/infrastucture/security/SSRF Prevention.mjs



import net from "node:net";
import dns from "node:dns/promises";

function isPrivateIPv4(ip) {
    const parts = ip.split(".").map(Number);

    const [a, b] = parts;

    return (
        a === 0 ||
        a === 10 ||
        a === 127 ||
        a >= 224 ||
        (a === 100 && b >= 64 && b <= 127) ||
        (a === 169 && b === 254) ||
        (a === 172 && b >= 16 && b <= 31) ||
        (a === 192 && b === 168) ||
        (a === 192 && b === 0) ||
        (a === 198 && (b === 18 || b === 19)) ||
        (a === 198 && b === 51) ||
        (a === 203 && b === 0)
    );
}

function isPrivateIPv6(ip) {
    const normalized = ip.toLowerCase();

    return (
        normalized === "::" ||
        normalized === "::1" ||
        normalized.startsWith("fc") ||
        normalized.startsWith("fd") ||
        normalized.startsWith("fe8") ||
        normalized.startsWith("fe9") ||
        normalized.startsWith("fea") ||
        normalized.startsWith("feb")
    );
}

export async function validatePublicHost(hostname) {
    const host = hostname.toLowerCase();

    if (
        host === "localhost" ||
        host.endsWith(".localhost") ||
        host.endsWith(".local")
    ) {
        throw new Error("Local hostname is not allowed");
    }

    const ipType = net.isIP(host);

    if (ipType === 4) {
        if (isPrivateIPv4(host)) {
            throw new Error("Private IPv4 address is not allowed");
        }

        return true;
    }

    if (ipType === 6) {
        if (isPrivateIPv6(host)) {
            throw new Error("Private IPv6 address is not allowed");
        }

        throw new Error("IPv6 destinations are not supported");
    }

    const addresses = await dns.lookup(host, {
        all: true,
        verbatim: true
    });

    if (!addresses.length) {
        throw new Error("Hostname could not be resolved");
    }

    for (const address of addresses) {
        if (
            address.family !== 4 ||
            isPrivateIPv4(address.address)
        ) {
            throw new Error("Unsafe destination detected");
        }
    }

    return true;
}


// import net from "node:net";

// export function isLocalhost(hostname) {
//     // const host = hostname.toLowerCase();
// try {
//         // Nama localhost
//     if (hostname === "localhost" ||
//         hostname.endsWith(".localhost")) {
//         throw new Error('error')
//     }

//     // IPv4 loopback
//     if (net.isIPv4(hostname)) {
//         const firstOctet = Number(hostname.split(".")[0]);

//         if (firstOctet === 127) {
//              throw new Error('IPv4 loopback')
//         }
//     }

//     // IPv6 loopback
//     if (hostname === "::1") {
//         throw new Error('IPv6 loopback')
//     }

// } catch (error) {
//     console.log('error',error.message)
//     throw error
// }
// }

