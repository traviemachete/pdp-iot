'use client'
import React, { useState, useEffect } from 'react'
import liff from '@line/liff'
import AuthGuard from '../components/AuthGuard'
import DispensePanel from '../components/DispensePanel'

export default function Home() {
  const [isAuth, setIsAuth] = useState(false)
  const [userData, setUserData] = useState<any>(null)
  const [amount, setAmount] = useState(1.5)
  const [status, setStatus] = useState('กำลังเชื่อมต่อ LINE...')

  const API_URL = "http://147.50.228.70:8000"

  useEffect(() => {
    const startApp = async () => {
      try {
        // แก้ไข: ใส่ LIFF ID ของพี่ที่นี่ (ห้ามใส่คำว่า ...HERE...)
        await liff.init({ liffId: "2009439305-yBXD5fAR" }) 
        
        if (!liff.isLoggedIn()) {
          liff.login()
        } else {
          const profile = await liff.getProfile()
          setStatus(`ยินดีต้อนรับคุณ ${profile.displayName}`)
          
          // ส่งไป Auth/Register ที่ Backend
          const res = await fetch(`${API_URL}/auth/line`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
              line_id: profile.userId, 
              display_name: profile.displayName 
            })
          })
          
          if (res.ok) {
            setUserData(await res.json())
            setIsAuth(true)
          } else {
            setStatus("ไม่สามารถติดต่อ VPS ได้ (Check CORS/Firewall)")
          }
        }
      } catch (err: any) {
        setStatus("เกิดข้อผิดพลาด: " + err.message)
      }
    }
    startApp()
  }, [])

  const handleDispense = async () => {
    setStatus("กำลังจ่ายน้ำ...")
    try {
      const res = await fetch(`${API_URL}/dispense`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ line_id: userData.line_id, amount: amount })
      })
      if (res.ok) {
        const result = await res.json()
        setUserData({ ...userData, quota_remaining: result.remaining_quota })
        setStatus("จ่ายน้ำสำเร็จ!")
      }
    } catch (e) {
      setStatus("การจ่ายน้ำขัดข้อง")
    }
  }

  // ป้องกัน Error Element type is invalid
  if (!isAuth) return <AuthGuard status={status} />

  return (
    <DispensePanel 
      userName={userData.display_name} 
      quota={userData.quota_remaining} 
      amount={amount} 
      setAmount={setAmount} 
      onDispense={handleDispense} 
      status={status} 
    />
  )
}