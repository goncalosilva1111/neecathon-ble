'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import io from 'socket.io-client'

const Map = dynamic(() => import('../components/Map'), { ssr: false })

export default function Home() {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)

  useEffect(() => {
    const socket = io()

    socket.on('location', (data: { lat: number; lng: number }) => {
      setLocation(data)
    })

    return () => {
      socket.disconnect()
    }
  }, [])

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <h1 className="text-4xl font-bold">Location Tracker</h1>
      </div>

      <div className="relative flex place-items-center">
        {location ? (
          <Map center={[location.lat, location.lng]} />
        ) : (
          <p>Waiting for location data...</p>
        )}
      </div>
    </main>
  )
}