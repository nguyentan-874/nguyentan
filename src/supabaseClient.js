import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://zqtuzcnkjjdeasvkacgm.supabase.co"; 

const SUPABASE_API_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpxdHV6Y25rampkZWFzdmthY2dtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIyNjYyNDIsImV4cCI6MjA3Nzg0MjI0Mn0.vOWZWedhmUem_iFQQNZTysmUpARIj8JshSxeeOFZtIU";

export const supabase = createClient(SUPABASE_URL, SUPABASE_API_KEY);