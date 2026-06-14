import 'server-only'

import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const PLAN_PRICE_ID = {
    'seeker_pro': 'price_1TfyGbFO4vuLyUX2iaPeu2PB',
    'seeker_premium': 'price_1TfyhpFO4vuLyUX2tz621NoX',
    'recruiter_growth': 'price_1TfyizFO4vuLyUX2DGAbh82k',
    'recruiter_enterprise': 'price_1Tfyk1FO4vuLyUX2worZI3Jx',
}