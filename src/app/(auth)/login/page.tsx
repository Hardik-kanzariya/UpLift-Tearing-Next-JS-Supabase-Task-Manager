// 'use client'

// import { supabase } from '@/lib/supabase/client'
// import { useRouter } from 'next/navigation'
// import { useEffect, useState } from 'react'

// export default function Login() {
//   const router = useRouter()

//   const [email, setEmail] = useState('')
//   const [password, setPassword] = useState('')
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState('')

//   // Already logged-in user → dashboard
//   useEffect(() => {
//     const checkUser = async () => {
//       const { data: { user } } = await supabase.auth.getUser()
//       if (user) router.replace('/dashboard')
//     }
//     checkUser()
//   }, [router])

//   const login = async () => {
//     if (!email || !password) {
//       setError('Email and password required')
//       return
//     }

//     setLoading(true)
//     setError('')

//     const { data, error } = await supabase.auth.signInWithPassword({
//       email,
//       password,
//     })

//     if (error) {
//       setLoading(false)
//       setError(error.message)
//       return
//     }

//     const user = data.user

//     // 🔥 AUTO-SAVE PROFILE DATA AFTER LOGIN
//     if (user) {
//       const firstName = user.user_metadata?.first_name
//       const lastName = user.user_metadata?.last_name

//       if (firstName && lastName) {
//         await supabase
//           .from('profiles')
//           .update({
//             first_name: firstName,
//             last_name: lastName,
//             email: user.email,
//           })
//           .eq('id', user.id)
//       }
//     }

//     setLoading(false)
//     router.push('/dashboard')
//   }

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-tr from-purple-400 via-pink-500 to-red-400 p-4">
//       <div className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-2xl shadow-xl p-8">
//         <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white text-center">
//           Login
//         </h2>

//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           className="w-full mb-4 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           className="w-full mb-6 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
//         />

//         <button
//           onClick={login}
//           disabled={loading || !email || !password}
//           className="w-full bg-linear-to-r from-indigo-500 to-purple-600 text-white p-3 rounded-lg font-semibold shadow-lg hover:scale-105 transform transition disabled:opacity-50"
//         >
//           {loading ? 'Logging in...' : 'Login'}
//         </button>

//         {error && (
//           <p className="text-red-500 mt-3 text-center">
//             {error}
//           </p>
//         )}
//       </div>
//     </div>
//   )
// }

import GoogleLogin from "@/components/GoogleLogin";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-tr from-purple-400 via-pink-500 to-red-400 p-4">
      <div className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-2xl shadow-xl p-8">
        <h2 className="text-2xl font-bold text-center mb-6">
          Login
        </h2>

        <GoogleLogin />
      </div>
    </div>
  );
}


