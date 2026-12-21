// backend/infrastucture/security/SSRF Prevention.mjs
import net from "node:net";
import dns from "node:dns/promises";
import ipaddr from "ipaddr.js";

function isPublicIP(address) {
    try {
        const parsed = ipaddr.process(address);

        // Hanya menerima alamat unicast.
        // Private, loopback, link-local, multicast,
        // reserved dan alamat khusus lainnya ditolak.
        return parsed.range() === "unicast";

    } catch {
        return false;
    }
}

export async function validatePublicHost(hostname) {

    const host = hostname
        .toLowerCase()
        .replace(/\.$/, "");

    if (
        !host ||
        host === "localhost" ||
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

        return true;
    }

    // Jika berupa domain, lakukan DNS resolution.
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

    // Semua hasil DNS harus aman.
    for (const address of addresses) {

        if (!isPublicIP(address.address)) {
            throw new Error("Unsafe destination detected");
        }
    }

    return true;
}