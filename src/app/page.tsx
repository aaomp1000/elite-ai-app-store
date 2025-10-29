"use client"

import { SearchBar } from "@/components/SearchBar"
import { CategoryGrid } from "@/components/CategoryGrid"
import { FeaturedTools } from "@/components/FeaturedTools"
import { TrendingTools } from "@/components/TrendingTools"
import { motion } from "framer-motion"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-blue-600 bg-clip-text text-transparent">
            Discover the Best AI Tools
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Explore thousands of AI-powered tools to supercharge your workflow
          </p>
          <SearchBar />
        </motion.div>

        {/* Featured Tools */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6 text-white">Featured Tools</h2>
          <FeaturedTools limit={6} />
        </section>

        {/* Categories */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6 text-white">Browse by Category</h2>
          <CategoryGrid />
        </section>

        {/* Trending Tools */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6 text-white">Trending Now</h2>
          <TrendingTools limit={6} />
        </section>
      </div>
    </div>
  )
}
