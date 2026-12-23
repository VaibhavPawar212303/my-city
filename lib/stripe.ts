import Strip from 'stripe';
export const stripe = new Strip(process.env.STRIPE_API_KEY || "missing", {
    apiVersion: '2025-11-17.clover',
    typescript: true,
})