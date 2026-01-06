'use client'

import { supabase } from '@/lib/supabase/client'
import { useState } from 'react'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const sendReset = async () => {
    if (!email) {
      setError('Email is required')
      return
    }

    setLoading(true)
    setError('')

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    })
console.log(error);
    setLoading(false)

    if (error) {
      setError(error.message)
      return
    }

    setSent(true)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-sm bg-white p-6 rounded-xl shadow">
        <h1 className="text-xl font-semibold mb-4 text-center">
          Forgot Password
        </h1>

        {sent ? (
          <p className="text-green-600 text-sm text-center">
            Reset link sent to your email 📧
          </p>
        ) : (
          <>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              className="w-full p-3 border rounded-lg mb-4"
              onChange={(e) => setEmail(e.target.value)}
            />

            <button
              onClick={sendReset}
              disabled={loading}
              className="w-full bg-indigo-600 text-white p-3 rounded-lg disabled:opacity-60"
            >
              {loading ? 'Sending...' : 'Send reset link'}
            </button>

            {error && (
              <p className="text-sm text-red-500 mt-3 text-center">
                {error}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  )
}
