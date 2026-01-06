// 'use client'
// import Link from 'next/link'
// import { usePathname } from 'next/navigation'

// export default function Header() {
//   const pathname = usePathname()

//   return (
//     <header className="w-full bg-white dark:bg-zinc-900 shadow-md">
//       <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
//         <Link href="/" className="text-2xl font-bold text-purple-600">
//           TaskManager
//         </Link>
//         <nav className="flex gap-4">
//           <Link
//             href="/"
//             className={`px-3 py-2 rounded-md font-medium ${
//               pathname === '/' ? 'bg-purple-600 text-white' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-800'
//             }`}
//           >
//             Home
//           </Link>
//           <Link
//             href="/dashboard"
//             className={`px-3 py-2 rounded-md font-medium ${
//               pathname.startsWith('/dashboard')
//                 ? 'bg-purple-600 text-white'
//                 : 'text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-800'
//             }`}
//           >
//             Dashboard
//           </Link>
//           <Link
//             href="/login"
//             className="px-3 py-2 rounded-md font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-800"
//           >
//             Login
//           </Link>
//           <Link
//             href="/register"
//             className="px-3 py-2 rounded-md font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-800"
//           >
//             Register
//           </Link>
//         </nav>
//       </div>
//     </header>
//   )
// }

'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase/client'

export default function Header() {
  const pathname = usePathname()
  const router = useRouter()

  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser()
      setUser(data.user)
      setLoading(false)
    }

    getUser()

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null)
      }
    )

    return () => {
      listener.subscription.unsubscribe()
    }
  }, [])

  const logout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  if (loading) return null 

  return (
    <header className="w-full bg-white dark:bg-zinc-900 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <Link href="/" className="text-2xl font-bold text-purple-600">
          TaskManager
        </Link>

        <nav className="flex gap-4 items-center">
          {/* HOME */}
          <Link
            href="/"
            className={`px-3 py-2 rounded-md font-medium ${
              pathname === '/'
                ? 'bg-purple-600 text-white'
                : 'text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-800'
            }`}
          >
            Home
          </Link>

          {/* DASHBOARD (only if logged in) */}
          {user && (
            <Link
              href="/dashboard"
              className={`px-3 py-2 rounded-md font-medium ${
                pathname.startsWith('/dashboard')
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-800'
              }`}
            > 
              Dashboard
            </Link>
          )}

          {/* AUTH BUTTONS */}
          {!user ? (
            <>
              <Link
                href="/login"
                className={`px-3 py-2 rounded-md font-medium ${
                  pathname === '/login'
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-800'
                }`}
              >
                Login
              </Link>

              <Link
                href="/register"
                className={`px-3 py-2 rounded-md font-medium ${
                  pathname === '/register'
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-800'
                }`}
              >
                Register
              </Link>
            </>
          ) : (
            <button
              onClick={logout}
              className="px-3 py-2 rounded-md font-medium text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30"
            >
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  )
}
