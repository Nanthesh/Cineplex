const adminAuth = (req, res, next) => {
    // In a real production app, verify the Firebase ID Token here using firebase-admin.
    // For this demo, we will trust the client-side email sent in headers (Not Secure for Prod!)

    const userEmail = req.headers['x-user-email'];
    const ADMIN_EMAILS = ['nanthesh26kannan@gmail.com']; // Replace with your email

    if (!userEmail || !ADMIN_EMAILS.includes(userEmail)) {
        return res.status(403).json({ message: 'Access denied. Admins only.' });
    }

    next();
};

module.exports = adminAuth;
