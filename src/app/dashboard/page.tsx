import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import DashboardClient from '@/components/dashboard/DashboardClient'

export default async function Dashboard() {
  const supabase = createClient()
  const { data: { user } } = await (await supabase).auth.getUser()

  if (!user) redirect('/login')
  return <DashboardClient />
}
