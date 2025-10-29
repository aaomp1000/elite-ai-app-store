"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { supabase } from "@/lib/supabase"
import { Tool } from "@/types"
import { ToolCard } from "@/components/ToolCard"
import { SearchBar } from "@/components/SearchBar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { categories } from "@/lib/constants"

export default function DirectoryPage() {
  const searchParams = useSearchParams()
  const [tools, setTools] = useState<Tool[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    searchParams.get("category")
  )
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "")
  const [selectedPricing, setSelectedPricing] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState<"newest" | "trending" | "popular">("newest")
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)

  useEffect(() => {
    fetchTools()
  }, [selectedCategory, searchQuery, selectedPricing, sortBy, page])

  async function fetchTools() {
    setLoading(true)
    try {
      let query = supabase
        .from("tools")
        .select("*")
        .eq("approved", true)

      if (selectedCategory) {
        query = query.eq("category", selectedCategory)
      }

      if (searchQuery) {
        query = query.or(
          `name.ilike.%${searchQuery}%,short_description.ilike.%${searchQuery}%,category.ilike.%${searchQuery}%`
        )
      }

      if (selectedPricing) {
        query = query.eq("pricing", selectedPricing)
      }

      switch (sortBy) {
        case "newest":
          query = query.order("created_at", { ascending: false })
          break
        case "trending":
          // In a real app, calculate trending based on views/favorites
          query = query.order("created_at", { ascending: false })
          break
        case "popular":
          query = query.order("created_at", { ascending: false })
          break
      }

      query = query.range((page - 1) * 12, page * 12 - 1)

      const { data, error } = await query

      if (error) throw error

      if (page === 1) {
        setTools(data || [])
      } else {
        setTools((prev) => [...prev, ...(data || [])])
      }

      setHasMore((data || []).length === 12)
    } catch (error) {
      console.error("Error fetching tools:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleLoadMore = () => {
    setPage((prev) => prev + 1)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-white">AI Tools Directory</h1>

        <div className="mb-8">
          <SearchBar />
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              onClick={() => setSelectedCategory(null)}
              size="sm"
            >
              All Categories
            </Button>
            {categories.map((cat) => (
              <Button
                key={cat.id}
                variant={selectedCategory === cat.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(cat.id)}
                size="sm"
              >
                {cat.name}
              </Button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedPricing === null ? "default" : "outline"}
              onClick={() => setSelectedPricing(null)}
              size="sm"
            >
              All Pricing
            </Button>
            <Button
              variant={selectedPricing === "Free" ? "default" : "outline"}
              onClick={() => setSelectedPricing("Free")}
              size="sm"
            >
              Free
            </Button>
            <Button
              variant={selectedPricing === "Freemium" ? "default" : "outline"}
              onClick={() => setSelectedPricing("Freemium")}
              size="sm"
            >
              Freemium
            </Button>
            <Button
              variant={selectedPricing === "Paid" ? "default" : "outline"}
              onClick={() => setSelectedPricing("Paid")}
              size="sm"
            >
              Paid
            </Button>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="text-white self-center">Sort by:</span>
            <Button
              variant={sortBy === "newest" ? "default" : "outline"}
              onClick={() => setSortBy("newest")}
              size="sm"
            >
              Newest
            </Button>
            <Button
              variant={sortBy === "trending" ? "default" : "outline"}
              onClick={() => setSortBy("trending")}
              size="sm"
            >
              Trending
            </Button>
            <Button
              variant={sortBy === "popular" ? "default" : "outline"}
              onClick={() => setSortBy("popular")}
              size="sm"
            >
              Popular
            </Button>
          </div>
        </div>

        {/* Tools Grid */}
        {loading && page === 1 ? (
          <div className="text-center py-12 text-white">Loading tools...</div>
        ) : tools.length === 0 ? (
          <div className="text-center py-12 text-white">No tools found</div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {tools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
            {hasMore && (
              <div className="text-center">
                <Button onClick={handleLoadMore} disabled={loading}>
                  {loading ? "Loading..." : "Load More"}
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
