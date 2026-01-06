'use client'

export default function ImageDropzone({ setFile }: { setFile: (f: File | null) => void }) {
  return (
    <label className="border-2 border-dashed rounded-xl p-4 text-center cursor-pointer hover:bg-gray-100 dark:hover:bg-zinc-800">
      <input
        type="file"
        hidden
        accept="image/*"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
      />
      📤 Drag & Drop image or click
    </label>
  )
}
