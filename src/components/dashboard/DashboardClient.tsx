'use client'
import { useState } from 'react'
import CreateTask from './CreateTask'
import TaskList from './TaskList'

export default function DashboardClient() {
  const [refresh, setRefresh] = useState(0)

  return (
    <div className="max-w-xl mx-auto mt-10 p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">📝 My Tasks</h1>
      <CreateTask onAdd={() => setRefresh((r) => r + 1)} />
      <TaskList refresh={refresh} />
    </div>
  )
}
