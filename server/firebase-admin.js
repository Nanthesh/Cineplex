const admin = require("firebase-admin");
const dotenv = require('dotenv');

dotenv.config();

// In a real scenario, this would be the actual JSON content or path
// For now, we'll check if a path is provided in ENV or use a placeholder/mock
// The user provided snippet uses a file path. 
// We will assume the user will place the file at 'serviceAccountKey.json' in the server root
// OR we can mock it for now to prevent crashing if the file is missing during dev.

let serviceAccount;
try {
    serviceAccount = require("./serviceAccountKey.json");
} catch (error) {
    console.warn("Warning: serviceAccountKey.json not found. Firebase Admin not initialized.");
    serviceAccount = null;
}

if (serviceAccount) {
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
    console.log("Firebase Admin Initialized");
}

module.exports = admin;
