import { Tool } from "@/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { ExternalLink, Heart } from "lucide-react"

interface ToolCardProps {
  tool: Tool
  isFavorite?: boolean
  onFavoriteToggle?: (toolId: string) => void
}

export function ToolCard({ tool, isFavorite = false, onFavoriteToggle }: ToolCardProps) {
  return (
    <Card className="group hover:glow-effect transition-all duration-300 h-full flex flex-col">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3 flex-1">
            {tool.logo_url ? (
              <Image
                src={tool.logo_url}
                alt={tool.name}
                width={48}
                height={48}
                className="rounded-lg"
              />
            ) : (
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
                {tool.name.charAt(0)}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <CardTitle className="text-lg truncate">{tool.name}</CardTitle>
              {tool.category && (
                <Badge variant="secondary" className="mt-1">
                  {tool.category}
                </Badge>
              )}
            </div>
          </div>
          {onFavoriteToggle && (
            <button
              onClick={() => onFavoriteToggle(tool.id)}
              className="p-2 hover:bg-accent rounded-full transition-colors"
            >
              <Heart
                className={`w-5 h-5 ${isFavorite ? "fill-red-500 text-red-500" : ""}`}
              />
            </button>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <CardDescription className="line-clamp-2 mb-4 flex-1">
          {tool.short_description || tool.full_description || "No description available"}
        </CardDescription>
        {tool.primary_task && (
          <p className="text-sm text-muted-foreground mb-4">
            <span className="font-semibold">Task:</span> {tool.primary_task}
          </p>
        )}
        <div className="flex items-center justify-between gap-2 mt-auto">
          {tool.pricing && (
            <Badge variant="outline">{tool.pricing}</Badge>
          )}
          {tool.website_url && (
            <Button asChild size="sm" variant="default">
              <Link href={tool.website_url} target="_blank" rel="noopener noreferrer">
                Visit Tool <ExternalLink className="w-4 h-4 ml-1" />
              </Link>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
