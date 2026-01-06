'use client'
import { supabase } from '@/lib/supabase/client'
import { useState } from 'react'

export default function CreateTask({ onAdd }: { onAdd: () => void }) {
  const [title, setTitle] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string>('')
  const [loading, setLoading] = useState(false)

  const add = async () => {
    if (!title.trim()) return alert('Enter title')

    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    let image_url: string | null = null

    if (file) {
      const path = `${user.id}/${Date.now()}-${file.name}`

      const { data, error } = await supabase.storage
        .from('task-images')
        .upload(path, file)

      if (error) {
        alert('Upload failed')
        setLoading(false)
        return
      }

      image_url = supabase
        .storage
        .from('task-images')
        .getPublicUrl(data.path).data.publicUrl
        console.log('UPLOAD PATH:', data?.path)
        console.log('PUBLIC URL:', image_url)
    }

    await supabase.from('tasks').insert({
      title,
      user_id: user.id,
      image_url,
    })


    setTitle('')
    setFile(null)
    setPreview('')
    setLoading(false)
    onAdd()
  }

  return (
    <div className="bg-white dark:bg-zinc-800 p-4 rounded-xl space-y-3 shadow">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New task"
        className="w-full p-2 border rounded"
      />

      <label className="border-2 border-dashed p-3 rounded cursor-pointer block text-center">
        <input
          hidden
          type="file"
          accept="image/*"
          onChange={(e) => {
            const f = e.target.files?.[0]
            if (!f) return
            setFile(f)
            setPreview(URL.createObjectURL(f))
          }}
        />
        {preview ? (
          <img src={preview} className="mx-auto h-32 rounded object-cover" />
        ) : (
          'Upload image'
        )}
      </label>

      <button
        onClick={add}
        disabled={loading}
        className="w-full bg-purple-600 text-white rounded p-2"
      >
        {loading ? 'Adding...' : 'Add Task'}
      </button>
    </div>
  )
}
