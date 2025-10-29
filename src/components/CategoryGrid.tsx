"use client"

import Link from "next/link"
import { categories } from "@/lib/constants"
import { Card, CardContent } from "@/components/ui/card"
import { motion } from "framer-motion"

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
      {categories.map((category, index) => (
        <motion.div
          key={category.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Link href={`/directory?category=${category.id}`}>
            <Card className="hover:glow-effect transition-all duration-300 cursor-pointer h-full">
              <CardContent className="p-6 flex flex-col items-center justify-center text-center space-y-2">
                <span className="text-4xl">{category.icon}</span>
                <span className="font-medium text-sm">{category.name}</span>
              </CardContent>
            </Card>
          </Link>
        </motion.div>
      ))}
    </div>
  )
}
