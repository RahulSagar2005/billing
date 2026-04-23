const Minio = require('minio');

// Internal client (server-to-server) - for Docker
const internalClient = new Minio.Client({
    endPoint: 'minio',   // Docker service name
    port: 9000,
    useSSL: false,
    accessKey: 'admin',
    secretKey: 'password123'
});

// External client (for presigned URLs - public access)
const externalClient = new Minio.Client({
    endPoint: 'minio',   // Docker service name
    port: 9000,
    useSSL: false,
    accessKey: 'admin',
    secretKey: 'password123'
});

async function ensureBucket(bucketName) {
    const exists = await internalClient.bucketExists(bucketName);
    if (!exists) {
        await internalClient.makeBucket(bucketName);
    }
}

module.exports = { internalClient, externalClient, ensureBucket };








