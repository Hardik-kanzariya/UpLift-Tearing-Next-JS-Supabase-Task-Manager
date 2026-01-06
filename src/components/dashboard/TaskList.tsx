'use client'
import { supabase } from '@/lib/supabase/client'
import { useEffect, useState } from 'react'
import TaskItem from './TaskItem'

export default function TaskList({ refresh }: { refresh: number }) {
  const [tasks, setTasks] = useState<any[]>([])

  useEffect(() => {
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data } = await supabase
        .from('tasks')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      setTasks(data || [])
    }

    load()
  }, [refresh])

  return (
    <div className="space-y-2">
      {tasks.map(t => (
        <TaskItem
          key={t.id}
          task={t}
          refresh={() =>
            setTasks(tasks => tasks.filter(x => x.id !== t.id))
          }
        />
      ))}
    </div>
  )
}
