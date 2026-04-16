'use client'
import React from 'react'

export default function DispensePanel({ userName, quota, amount, setAmount, onDispense, status }: any) {
  return (
    <main style={{ padding: '20px', textAlign: 'center', backgroundColor: '#f0f2f5', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <div style={{ backgroundColor: '#0070f3', color: 'white', padding: '40px 20px', borderRadius: '0 0 30px 30px', margin: '-20px -20px 20px -20px' }}>
        <p>สวัสดีคุณ <strong>{userName}</strong></p>
        <h1 style={{ fontSize: '4rem', margin: '15px 0' }}>{quota.toFixed(2)}</h1>
        <p>โควต้าคงเหลือ (ลิตร)</p>
      </div>
      <div style={{ padding: '30px 20px', backgroundColor: 'white', borderRadius: '20px', marginTop: '20px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
        <p style={{marginBottom: '10px', color: '#666'}}>ระบุจำนวนที่ต้องการ (1 ลิตร = 1 บาท)</p>
        <input type="number" step="0.1" value={amount} onChange={(e) => setAmount(Number(e.target.value))}
          style={{ width: '100%', padding: '15px', fontSize: '2.5rem', textAlign: 'center', borderRadius: '15px', border: '2px solid #0070f3', outline: 'none' }} />
        <button onClick={onDispense} disabled={amount > quota}
          style={{ width: '100%', padding: '20px', marginTop: '20px', background: amount > quota ? '#ccc' : '#28a745', color: 'white', border: 'none', borderRadius: '15px', fontSize: '1.4rem', fontWeight: 'bold' }}>
          {amount > quota ? 'โควต้าไม่พอ' : '🚀 สั่งจ่ายน้ำตอนนี้'}
        </button>
      </div>
      <p style={{ marginTop: '20px', color: '#888' }}>สถานะ: {status}</p>
    </main>
  )
}