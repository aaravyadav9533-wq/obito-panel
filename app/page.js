"use client";
import { useState } from 'react';

export default function Home() {
  const [amount, setAmount] = useState(100);

  const handleDeposit = async () => {
    const res = await fetch('/api/deposit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: 'YOUR_USER_UUID', amount })
    });
    const data = await res.json();
    if (data.success) {
      window.location.href = data.checkout_url;
    } else {
      alert("Error: " + data.error);
    }
  };

  return (
    <div style={{ padding: '20px', background: '#0f172a', color: 'white', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <h1 style={{ color: '#3b82f6' }}>OBITO X AARAV Panel</h1>
      <div style={{ background: '#1e293b', padding: '20px', borderRadius: '10px', maxWidth: '400px', margin: '20px auto' }}>
        <h2>Add Balance via UPI</h2>
        <input 
          type="number" 
          value={amount} 
          onChange={(e) => setAmount(e.target.value)}
          style={{ width: '100%', padding: '10px', marginBottom: '10px', color: 'black', borderRadius: '5px', border: 'none' }}
        />
        <button 
          onClick={handleDeposit}
          style={{ width: '100%', padding: '10px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '5px', fontWeight: 'bold' }}
        >
          Deposit ₹{amount}
        </button>
      </div>
    </div>
  );
                 }
