import { supabase } from '@/lib/supabase';
import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { name, email, password } = await req.json();
    const hashedPassword = await bcrypt.hash(password, 10);
    // Ek unique API key generate karein
    const apiKey = 'obito_' + Math.random().toString(36).substring(2, 15);

    const { error } = await supabase.from('users').insert([
      { name, email, password: hashedPassword, api_key: apiKey }
    ]);

    if (error) throw error;
    return NextResponse.json({ success: true, message: "Account created!" });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
