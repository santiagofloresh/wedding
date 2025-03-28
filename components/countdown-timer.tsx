"use client"

import { useState, useEffect } from "react"

interface CountdownTimerProps {
  targetDate: Date
}

export function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +targetDate - +new Date()

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [targetDate])

  return (
    <div className="relative">
      <h3 className="text-lg font-medium text-[#8a6d5d] mb-4">COUNTDOWN TO OUR CELEBRATION</h3>
      <div className="flex justify-center space-x-4 md:space-x-8">
        <div className="flex flex-col items-center bg-white/50 backdrop-blur-sm p-4 rounded-lg">
          <div className="text-3xl md:text-4xl font-serif text-[#8a6d5d] animate-float">{timeLeft.days}</div>
          <div className="text-sm text-[#8a6d5d]">Days</div>
        </div>
        <div className="flex flex-col items-center bg-white/50 backdrop-blur-sm p-4 rounded-lg">
          <div className="text-3xl md:text-4xl font-serif text-[#8a6d5d] animate-float-reverse">{timeLeft.hours}</div>
          <div className="text-sm text-[#8a6d5d]">Hours</div>
        </div>
        <div className="flex flex-col items-center bg-white/50 backdrop-blur-sm p-4 rounded-lg">
          <div className="text-3xl md:text-4xl font-serif text-[#8a6d5d] animate-float">{timeLeft.minutes}</div>
          <div className="text-sm text-[#8a6d5d]">Minutes</div>
        </div>
        <div className="flex flex-col items-center bg-white/50 backdrop-blur-sm p-4 rounded-lg">
          <div className="text-3xl md:text-4xl font-serif text-[#8a6d5d] animate-float-reverse">{timeLeft.seconds}</div>
          <div className="text-sm text-[#8a6d5d]">Seconds</div>
        </div>
      </div>
    </div>
  )
}

