'use client'
import { supabase } from '@/lib/supabase/client'
import { useState } from 'react'
import ImageDropzone from './ImageDropzone'

const getStoragePath = (url: string) => {
  const i = url.indexOf('task-images/')
  return url.substring(i + 'task-images/'.length)
}

export default function EditTask({ task, refresh, close }: any) {
  const [title, setTitle] = useState(task.title)
  const [completed, setCompleted] = useState(task.is_completed)
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)

  const updateTask = async () => {
    setLoading(true)
    let image_url = task.image_url

    if (file) {
      if (task.image_url) {
        const oldPath = getStoragePath(task.image_url)
        await supabase.storage.from('task-images').remove([oldPath])
      }

      const path = `${task.user_id}/${Date.now()}-${file.name}`
      const { data } = await supabase.storage.from('task-images').upload(path, file)

      image_url = supabase
        .storage
        .from('task-images')
        .getPublicUrl(data!.path).data.publicUrl
    }

    await supabase.from('tasks').update({
      title,
      is_completed: completed,
      image_url,
    }).eq('id', task.id)

    setLoading(false)
    refresh()
    close()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl w-full max-w-md">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border p-2 rounded mb-3"
        />

        <ImageDropzone setFile={setFile} />

        <label className="flex gap-2 mt-3">
          <input
            type="checkbox"
            checked={completed}
            onChange={(e) => setCompleted(e.target.checked)}
          />
          Completed
        </label>

        <div className="flex justify-end gap-3 mt-4">
          <button onClick={close}>Cancel</button>
          <button onClick={updateTask} className="bg-purple-600 text-white px-4 py-2 rounded">
            {loading ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  )
}
