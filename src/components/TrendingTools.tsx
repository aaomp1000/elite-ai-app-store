"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { Tool } from "@/types"
import { ToolCard } from "@/components/ToolCard"
import { motion } from "framer-motion"

interface TrendingToolsProps {
  limit?: number
}

export function TrendingTools({ limit = 6 }: TrendingToolsProps) {
  const [tools, setTools] = useState<Tool[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchTrendingTools() {
      try {
        // In a real app, you'd calculate trending based on views, favorites, etc.
        // For now, we'll use recently created tools
        const { data, error } = await supabase
          .from("tools")
          .select("*")
          .eq("approved", true)
          .order("created_at", { ascending: false })
          .limit(limit)

        if (error) throw error
        setTools(data || [])
      } catch (error) {
        console.error("Error fetching trending tools:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchTrendingTools()
  }, [limit])

  if (loading) {
    return <div className="text-center py-12">Loading trending tools...</div>
  }

  if (tools.length === 0) {
    return null
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tools.map((tool, index) => (
        <motion.div
          key={tool.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <ToolCard tool={tool} />
        </motion.div>
      ))}
    </div>
  )
}
