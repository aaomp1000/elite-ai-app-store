"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { Tool } from "@/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function AdminDashboard() {
  const [user, setUser] = useState<any>(null)
  const [tools, setTools] = useState<Tool[]>([])
  const [loading, setLoading] = useState(true)
  const [pendingCount, setPendingCount] = useState(0)
  const [importing, setImporting] = useState(false)
  const [importMessage, setImportMessage] = useState<string | null>(null)
  const [stats, setStats] = useState({
    totalTools: 0,
    approvedTools: 0,
    pendingTools: 0,
    totalUsers: 0,
  })

  useEffect(() => {
    checkUser()
  }, [])

  async function checkUser() {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) {
      window.location.href = "/auth/login"
      return
    }

    const { data: profile } = await supabase
      .from("users")
      .select("*")
      .eq("id", session.user.id)
      .single()

    if (profile?.role !== "admin") {
      window.location.href = "/"
      return
    }

    setUser(profile)
    fetchStats()
    fetchPendingTools()
  }

  async function fetchStats() {
    try {
      const [toolsRes, pendingRes, usersRes] = await Promise.all([
        supabase.from("tools").select("id", { count: "exact" }),
        supabase.from("tools").select("id", { count: "exact" }).eq("approved", false),
        supabase.from("users").select("id", { count: "exact" }),
      ])

      setStats({
        totalTools: toolsRes.count || 0,
        approvedTools: (toolsRes.count || 0) - (pendingRes.count || 0),
        pendingTools: pendingRes.count || 0,
        totalUsers: usersRes.count || 0,
      })
    } catch (error) {
      console.error("Error fetching stats:", error)
    }
  }

  async function fetchPendingTools() {
    try {
      const { data, error } = await supabase
        .from("tools")
        .select("*")
        .eq("approved", false)
        .order("created_at", { ascending: false })

      if (error) throw error
      setTools(data || [])
      setPendingCount(data?.length || 0)
    } catch (error) {
      console.error("Error fetching pending tools:", error)
    } finally {
      setLoading(false)
    }
  }

  async function approveTool(toolId: string) {
    try {
      const { error } = await supabase
        .from("tools")
        .update({ approved: true })
        .eq("id", toolId)

      if (error) throw error
      fetchPendingTools()
      fetchStats()
    } catch (error) {
      console.error("Error approving tool:", error)
    }
  }

  async function rejectTool(toolId: string) {
    try {
      const { error } = await supabase
        .from("tools")
        .delete()
        .eq("id", toolId)

      if (error) throw error
      fetchPendingTools()
      fetchStats()
    } catch (error) {
      console.error("Error rejecting tool:", error)
    }
  }

  async function handleCSVImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    setImporting(true)
    setImportMessage(null)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        throw new Error("Not authenticated")
      }

      const response = await fetch("/api/admin/import", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
        body: formData,
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Import failed")
      }

      setImportMessage(`Successfully imported ${result.count} tools`)
      fetchStats()
      fetchPendingTools()
      e.target.value = "" // Reset file input
    } catch (error: any) {
      setImportMessage(`Error: ${error.message}`)
    } finally {
      setImporting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-white">Admin Dashboard</h1>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Total Tools</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.totalTools}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Approved</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-500">{stats.approvedTools}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Pending</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-500">{stats.pendingTools}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Total Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.totalUsers}</div>
            </CardContent>
          </Card>
        </div>

        {/* Pending Tools */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-white">Pending Approvals</h2>
          {tools.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                No pending tools
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {tools.map((tool) => (
                <Card key={tool.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle>{tool.name}</CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">
                          {tool.short_description}
                        </p>
                        {tool.category && (
                          <Badge className="mt-2">{tool.category}</Badge>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => approveTool(tool.id)}
                          variant="default"
                          size="sm"
                        >
                          Approve
                        </Button>
                        <Button
                          onClick={() => rejectTool(tool.id)}
                          variant="destructive"
                          size="sm"
                        >
                          Reject
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Import Section */}
        <Card>
          <CardHeader>
            <CardTitle>CSV Import</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Input
                type="file"
                accept=".csv"
                onChange={handleCSVImport}
                disabled={importing}
              />
              {importMessage && (
                <p className={`text-sm ${importMessage.includes("Error") ? "text-red-500" : "text-green-500"}`}>
                  {importMessage}
                </p>
              )}
              {importing && (
                <p className="text-sm text-muted-foreground">Importing tools...</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
