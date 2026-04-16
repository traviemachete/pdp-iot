'use client'
import React from 'react'

export default function AuthGuard({ status }: { status: string }) {
  return (
    <div style={{ display: 'flex', height: '100vh', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', backgroundColor: '#111', color: 'white', fontFamily: 'sans-serif' }}>
      <div style={{ fontSize: '60px' }}>🏝️</div>
      <div className="loader"></div>
      <p style={{ marginTop: '20px', color: '#0070f3', textAlign: 'center' }}>{status}</p>
      <style jsx>{`
        .loader { border: 4px solid #333; border-top: 4px solid #0070f3; border-radius: 50%; width: 40px; height: 40px; animation: spin 1s linear infinite; }
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}