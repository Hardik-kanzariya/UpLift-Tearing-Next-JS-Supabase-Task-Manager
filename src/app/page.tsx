import Link from 'next/link'


export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-r from-purple-400 via-pink-500 to-red-400 p-4">
      <main className="w-full max-w-xl p-10 bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl text-center">
        <h1 className="text-5xl font-extrabold mb-6 text-gray-900 dark:text-white">
          🚀 Task Manager
        </h1>
        <p className="mb-8 text-lg text-gray-700 dark:text-gray-300">
          Organize your tasks, track progress, and boost productivity effortlessly.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="/login"
            className="px-6 py-3 rounded-full bg-linear-to-r from-indigo-500 to-purple-600 text-white font-semibold shadow-lg hover:scale-105 transform transition"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="px-6 py-3 rounded-full bg-linear-to-r from-indigo-500 to-purple-600 text-white font-semibold shadow-lg hover:scale-105 transform transition"
          >
            Register
          </Link>
        </div>
        <div className="mt-10">
          <p className="text-gray-600 dark:text-gray-400">
            Already have an account? <Link href="/login" className="text-purple-600 hover:underline">Login here</Link>
          </p>
        </div>
      </main>
    </div>
  )
}

