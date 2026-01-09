'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '../contexts/AuthContext'
import Link from 'next/link'
import Image from 'next/image'

export default function DashboardPage() {
  const { user, logout, subscribe, bookSession } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push('/login')
    }
  }, [user, router])

  if (!user) {
    return null
  }

  const handleSubscribe = (packageType: 'basic' | 'standard' | 'premium' | 'free-vod') => {
    subscribe(packageType)
    alert('Package subscribed! Check your subscriptions below.')
  }

  const handleBookSession = (subscriptionId: string) => {
    const scheduledAt = prompt('Enter session date and time (e.g., 2024-01-15 14:00):')
    if (scheduledAt) {
      bookSession(subscriptionId, scheduledAt)
      alert('Session booked!')
    }
  }

  const availableSubscriptions = user.subscriptions.filter(
    s => s.sessionsUsed < s.sessions
  )

  return (
    <main className="min-h-screen bg-esports-dark text-white">
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/">
            <Image
              src="/assets/icons/Exterminia_logo.png"
              alt="Exterminia Logo"
              width={120}
              height={40}
              className="h-auto"
            />
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-gray-300">Welcome, {user.name}</span>
            <button
              onClick={logout}
              className="px-4 py-2 border border-gray-700 rounded-lg hover:bg-gray-800 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-8 gradient-text">Dashboard</h1>

        {/* First Time User - Free VOD Review */}
        {user.isFirstTime && (
          <div className="mb-8 bg-gradient-to-br from-esports-purple/20 to-esports-cyan/20 border-2 border-esports-purple rounded-2xl p-6">
            <h2 className="text-2xl font-bold mb-4">🎁 Welcome! Claim Your Free VOD Review</h2>
            <p className="text-gray-300 mb-4">
              As a first-time user, you get a free 30-minute VOD review session to get started!
            </p>
            <button
              onClick={() => handleSubscribe('free-vod')}
              className="px-6 py-3 bg-gradient-to-r from-esports-purple to-esports-cyan rounded-lg font-semibold hover:scale-105 transition-transform"
            >
              Claim Free VOD Review
            </button>
          </div>
        )}

        {/* Active Subscriptions */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Your Subscriptions</h2>
          {user.subscriptions.length === 0 ? (
            <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6 text-center text-gray-400">
              No active subscriptions. Browse packages below to get started!
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {user.subscriptions.map((sub) => (
                <div
                  key={sub.id}
                  className="bg-gray-800/50 border border-gray-700 rounded-lg p-6"
                >
                  <h3 className="text-xl font-bold mb-2">{sub.packageName}</h3>
                  <p className="text-gray-400 mb-4">
                    {sub.duration} minutes • {sub.sessions - sub.sessionsUsed} session(s) remaining
                  </p>
                  <div className="mb-4">
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-esports-cyan h-2 rounded-full"
                        style={{ width: `${(sub.sessionsUsed / sub.sessions) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  {sub.sessionsUsed < sub.sessions && (
                    <button
                      onClick={() => handleBookSession(sub.id)}
                      className="w-full py-2 bg-esports-purple rounded-lg hover:bg-esports-purple/80 transition-colors"
                    >
                      Book Session
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Available Packages */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Available Packages</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Basic Package */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
              <h3 className="text-2xl font-bold mb-2">Basic</h3>
              <div className="text-4xl font-bold mb-4">$45</div>
              <ul className="space-y-2 mb-6 text-gray-300">
                <li>✓ 30 minutes</li>
                <li>✓ 1 session</li>
                <li>✓ Training plan</li>
                <li className="text-sm text-gray-400">Basics and essential stuff</li>
              </ul>
              <button
                onClick={() => handleSubscribe('basic')}
                className="w-full py-3 bg-gradient-to-r from-esports-purple to-esports-cyan rounded-lg font-semibold hover:scale-105 transition-transform"
              >
                Subscribe
              </button>
            </div>

            {/* Standard Package */}
            <div className="bg-gradient-to-br from-esports-purple/20 to-esports-cyan/20 border-2 border-esports-purple rounded-xl p-6 relative">
              <div className="absolute top-4 right-4 bg-esports-pink text-white px-3 py-1 rounded-full text-sm font-semibold">
                POPULAR
              </div>
              <h3 className="text-2xl font-bold mb-2">Standard</h3>
              <div className="text-4xl font-bold mb-4">$60</div>
              <ul className="space-y-2 mb-6 text-gray-300">
                <li>✓ 60 minutes</li>
                <li>✓ 1 session</li>
                <li>✓ Training plan</li>
                <li className="text-sm text-gray-400">Professional coaching techniques</li>
              </ul>
              <button
                onClick={() => handleSubscribe('standard')}
                className="w-full py-3 bg-gradient-to-r from-esports-purple to-esports-cyan rounded-lg font-semibold hover:scale-105 transition-transform"
              >
                Subscribe
              </button>
            </div>

            {/* Premium Package */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
              <h3 className="text-2xl font-bold mb-2">Premium</h3>
              <div className="text-4xl font-bold mb-4">$250</div>
              <ul className="space-y-2 mb-6 text-gray-300">
                <li>✓ 60 minutes</li>
                <li>✓ 5 sessions</li>
                <li>✓ Training plan</li>
                <li className="text-sm text-gray-400">Month program - Ideal for going pro</li>
              </ul>
              <button
                onClick={() => handleSubscribe('premium')}
                className="w-full py-3 bg-gradient-to-r from-esports-purple to-esports-cyan rounded-lg font-semibold hover:scale-105 transition-transform"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Sessions History */}
        {user.sessions.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">Session History</h2>
            <div className="space-y-4">
              {user.sessions.map((session) => (
                <div
                  key={session.id}
                  className="bg-gray-800/50 border border-gray-700 rounded-lg p-4"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-semibold">{session.type.toUpperCase()} Session</p>
                      {session.scheduledAt && (
                        <p className="text-gray-400 text-sm">
                          Scheduled: {new Date(session.scheduledAt).toLocaleString()}
                        </p>
                      )}
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      session.completed ? 'bg-green-900/30 text-green-300' : 'bg-yellow-900/30 text-yellow-300'
                    }`}>
                      {session.completed ? 'Completed' : 'Pending'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
