"use client"

import { useEffect, useState } from "react"

const cryptoIcons = [
  { name: "ETH", color: "#627EEA", size: 120 },
  { name: "ARB", color: "#28A0F0", size: 100 },
  { name: "OP", color: "#FF0420", size: 110 },
  { name: "ZK", color: "#8C8DFC", size: 90 },
  { name: "STRK", color: "#EC796B", size: 95 },
  { name: "BASE", color: "#0052FF", size: 105 },
]

export function CryptoBackground() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Blurred crypto icons */}
      <div className="absolute top-[10%] left-[5%] w-32 h-32 rounded-full bg-[#627EEA] opacity-10 blur-3xl" />
      <div className="absolute top-[20%] right-[10%] w-28 h-28 rounded-full bg-[#28A0F0] opacity-10 blur-3xl" />
      <div className="absolute top-[50%] left-[15%] w-36 h-36 rounded-full bg-[#FF0420] opacity-10 blur-3xl" />
      <div className="absolute bottom-[20%] right-[20%] w-32 h-32 rounded-full bg-[#8C8DFC] opacity-15 blur-3xl" />
      <div className="absolute bottom-[30%] left-[30%] w-28 h-28 rounded-full bg-[#EC796B] opacity-10 blur-3xl" />
      <div className="absolute top-[40%] right-[30%] w-30 h-30 rounded-full bg-[#0052FF] opacity-10 blur-3xl" />

      {/* Additional ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-b from-[#00d4ff]/5 to-transparent blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-tl from-[#8b5cf6]/5 to-transparent blur-3xl" />
    </div>
  )
}
