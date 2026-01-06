'use client'
import { supabase } from '@/lib/supabase/client'
import { useState } from 'react'
import EditTask from './EditTask'

const getStoragePath = (url: string) => {
  const i = url.indexOf('task-images/')
  return url.substring(i + 'task-images/'.length)
}

export default function TaskItem({ task, refresh }: any) {
  const [edit, setEdit] = useState(false)

  const deleteTask = async () => {
    if (task.image_url) {
      const path = getStoragePath(task.image_url)
      await supabase.storage.from('task-images').remove([path])
    }

    await supabase.from('tasks').delete().eq('id', task.id)
    refresh()
  }

  return (
    <>
      <div className="bg-white dark:bg-zinc-800 p-4 rounded-xl shadow flex justify-between">
        <div>
          <p className={task.is_completed ? 'line-through text-gray-400' : ''}>
            {task.title}
          </p>

          {task.image_url && (
            <img
              src={task.image_url}
              className="mt-2 w-24 h-24 rounded object-cover"
            />
          )}
        </div>

        <div className="flex gap-3">
          <button onClick={() => setEdit(true)}>✏️</button>
          <button onClick={deleteTask}>🗑️</button>
        </div>
      </div>

      {edit && (
        <EditTask
          task={task}
          refresh={refresh}
          close={() => setEdit(false)}
        />
      )}
    </>
  )
}
