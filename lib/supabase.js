import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  "https://zyoohvfiziybeqmsrduk.supabase.co",
  "sb_publishable__U1f4o1iaWEDdVVVYpPEeA_EaZVR0oz"
)

export default supabase