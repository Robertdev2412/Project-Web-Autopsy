//backend/infrastructure/security/html size limit.mjs


export async function readHTML(response, maxSize = 2* 1024 * 1024) {
    if (!response.body) {
        throw new Error("Response body is empty");
    }

    const reader = response.body.getReader();

    let totalSize = 0;
    const chunks = [];

    try {
        while (true) {
            const { done, value } = await reader.read();

            if (done) break;

            totalSize += value.byteLength;

            if (totalSize > maxSize) {
                throw new Error("HTML size limit exceeded");
            }

            chunks.push(Buffer.from(value));
        }

        return Buffer.concat(chunks).toString("utf8");

    } catch (error) {
        await reader.cancel().catch(() => {});
        throw error;
    }
}


// export async function readHTML(response, maxSize = 2 * 1024 * 1024) {
//     //2 *1024*1024 artinya 2 mb kalo 1024*1024 1mb
//     const reader = response.body.getReader();

//     let totalSize = 0;
//     const chunks = [];

//     while (true) {
//         const { done, value } = await reader.read();

//         if (done) break;

//         totalSize += value.byteLength;

//         if (totalSize > maxSize) {
//             await reader.cancel();

//             throw new Error("Ukuran HTML terlalu besar");
//         }

//         chunks.push(value);
//     }

//     const buffer = Buffer.concat(
//         chunks.map(chunk => Buffer.from(chunk))
//     );

//     return buffer.toString("utf8");
// }
