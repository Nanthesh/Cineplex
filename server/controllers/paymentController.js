const Stripe = require('stripe');
const dotenv = require('dotenv');

dotenv.config();

// Use a fallback or throw a clear error. 
// For dev stability, we'll use a placeholder if missing, but log a warning.
const STRIPE_KEY = process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder';
if (!process.env.STRIPE_SECRET_KEY) {
    console.warn('WARNING: STRIPE_SECRET_KEY is missing. Payments will fail.');
}

const stripe = Stripe(STRIPE_KEY);

const createPaymentIntent = async (req, res) => {
    try {
        const { amount } = req.body;

        if (STRIPE_KEY === 'sk_test_placeholder') {
            // Mock response for testing without a real key
            console.log('Using Mock Payment Intent');
            return res.send({
                clientSecret: 'mock_payment_intent_secret',
            });
        }

        // Create a PaymentIntent with the order amount and currency
        const paymentIntent = await stripe.paymentIntents.create({
            amount: amount, // Amount in cents
            currency: 'cad',
            automatic_payment_methods: {
                enabled: true,
            },
        });

        res.send({
            clientSecret: paymentIntent.client_secret,
        });
    } catch (error) {
        console.error('Stripe Error:', error);
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    createPaymentIntent
};
