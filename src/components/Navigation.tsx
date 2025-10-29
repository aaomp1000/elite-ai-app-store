"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { User, LogOut } from "lucide-react"

export function Navigation() {
  const pathname = usePathname()
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    checkUser()
    supabase.auth.onAuthStateChange(() => {
      checkUser()
    })
  }, [])

  async function checkUser() {
    const { data: { session } } = await supabase.auth.getSession()
    if (session) {
      const { data: profile } = await supabase
        .from("users")
        .select("*")
        .eq("id", session.user.id)
        .single()
      setUser(profile)
    } else {
      setUser(null)
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    setUser(null)
    window.location.href = "/"
  }

  return (
    <nav className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Elite AI App Store
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/directory">
              <Button variant={pathname === "/directory" ? "default" : "ghost"}>
                Directory
              </Button>
            </Link>
            <Link href="/about">
              <Button variant={pathname === "/about" ? "default" : "ghost"}>
                About
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant={pathname === "/contact" ? "default" : "ghost"}>
                Contact
              </Button>
            </Link>
            {user ? (
              <>
                {user.role === "admin" && (
                  <Link href="/admin">
                    <Button variant="outline">Admin</Button>
                  </Link>
                )}
                <Button variant="ghost" onClick={handleLogout}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </>
            ) : (
              <Link href="/auth/login">
                <Button>Login</Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
