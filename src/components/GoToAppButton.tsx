"use client"

import { supabase } from "@/utils/supabase/client"
import { useRouter } from "next/navigation"

export default function GoToAppButton() {
  const router = useRouter()

  const handleClick = async () => {
    const { data } = await supabase.auth.getSession()
    if (data.session) {
      router.push("/app")
    } else {
      router.push("/signup")
    }
  }

  return (
    <button
      onClick={handleClick}
      className="rounded-md bg-indigo-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
    >
      Go to the app
    </button>
  )
}
