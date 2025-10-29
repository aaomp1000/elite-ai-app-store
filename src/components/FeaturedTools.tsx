"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { Tool } from "@/types"
import { ToolCard } from "@/components/ToolCard"
import { motion } from "framer-motion"

interface FeaturedToolsProps {
  limit?: number
}

export function FeaturedTools({ limit = 6 }: FeaturedToolsProps) {
  const [tools, setTools] = useState<Tool[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchFeaturedTools() {
      try {
        const { data, error } = await supabase
          .from("tools")
          .select("*")
          .eq("featured", true)
          .eq("approved", true)
          .limit(limit)

        if (error) throw error
        setTools(data || [])
      } catch (error) {
        console.error("Error fetching featured tools:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchFeaturedTools()
  }, [limit])

  if (loading) {
    return <div className="text-center py-12">Loading featured tools...</div>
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
