// frontend/auditURL.fromFRONTEND.mjs

export async function submitAudit(url) {
    try {
        url = url.trim();

        // Validasi URL
        const parsedURL = new URL(url);

        if (!["http:", "https:"].includes(parsedURL.protocol)) {
            throw new Error("Protocol must HTTP or HTTPS");
        }

        console.log("URL VALID:", url);

        // Kirim ke backend
        const response = await fetch("/api/audit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ url })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Audit failed");
        }

        console.log("RESULT FROM BACKEND:", data);

        return data;

    } catch (error) {
        console.error("Audit error:", error.message);
        throw error;
    }
}
