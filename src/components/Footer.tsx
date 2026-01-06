export default function Footer() {
  return (
    <footer className="w-full bg-white dark:bg-zinc-900 shadow-inner mt-10">
      <div className="max-w-6xl mx-auto p-4 text-center text-gray-600 dark:text-gray-400">
        © {new Date().getFullYear()} TaskManager. All rights reserved.
      </div>
    </footer>
  )
}
