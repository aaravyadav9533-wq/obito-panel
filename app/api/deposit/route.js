import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { amount } = await req.json();
    
    const famRes = await fetch('https://famgateway.in/api/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        api_key: process.env.FAM_API_KEY,
        amount: amount,
        customer_name: "User",
        redirect_url: "https://obito-panel.vercel.app/api/verify" // Baad mein apna URL daalna
      })
    });

    const famData = await famRes.json();
    return NextResponse.json(famData);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
