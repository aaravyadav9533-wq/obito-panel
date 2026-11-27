import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const body = await req.json();
    // Yahan database update ka code aayega
    console.log("Payment Success:", body);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
