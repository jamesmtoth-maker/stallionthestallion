import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export default async function handler(req, context) {
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 })
  }

  try {
    const paymentLink = await stripe.paymentLinks.create({
      line_items: [
        {
          // Replace with a real Price ID from your Stripe dashboard
          price: process.env.STRIPE_PRICE_ID,
          quantity: 1,
        },
      ],
      after_completion: {
        type: 'redirect',
        redirect: { url: `${process.env.SITE_URL || 'http://localhost:8888'}?paid=true` },
      },
    })

    return new Response(JSON.stringify({ url: paymentLink.url }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
