import { NextApiRequest, NextApiResponse } from 'next'
import Stripe from 'stripe'
import { prisma } from '../../lib/prisma'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', { apiVersion: '2024-11-13' })

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()
  const { items, success_url, cancel_url } = req.body
  if (!items || !Array.isArray(items)) return res.status(400).json({ error: 'Invalid items' })

  const line_items = items.map((it: any) => ({ price_data: { currency: 'usd', product_data: { name: it.title }, unit_amount: it.price }, quantity: it.quantity }))

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items,
      mode: 'payment',
      success_url: success_url || `${process.env.NEXTAUTH_URL}/success`,
      cancel_url: cancel_url || `${process.env.NEXTAUTH_URL}/cart`
    })
    res.status(200).json({ url: session.url })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Stripe error' })
  }
}