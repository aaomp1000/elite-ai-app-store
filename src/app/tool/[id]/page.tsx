"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { supabase } from "@/lib/supabase"
import { Tool } from "@/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import Image from "next/image"
import Link from "next/link"
import { ExternalLink, ArrowLeft } from "lucide-react"

export default function ToolDetailPage() {
  const params = useParams()
  const toolId = params.id as string
  const [tool, setTool] = useState<Tool | null>(null)
  const [relatedTools, setRelatedTools] = useState<Tool[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (toolId) {
      fetchTool()
    }
  }, [toolId])

  async function fetchTool() {
    try {
      const { data, error } = await supabase
        .from("tools")
        .select("*")
        .eq("id", toolId)
        .eq("approved", true)
        .single()

      if (error) throw error
      setTool(data)

      // Fetch related tools
      if (data?.category) {
        const { data: related } = await supabase
          .from("tools")
          .select("*")
          .eq("category", data.category)
          .eq("approved", true)
          .neq("id", toolId)
          .limit(6)

        setRelatedTools(related || [])
      }
    } catch (error) {
      console.error("Error fetching tool:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  if (!tool) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center">
        <div className="text-white text-xl">Tool not found</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      <div className="container mx-auto px-4 py-12">
        <Link href="/directory">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Directory
          </Button>
        </Link>

        {/* Hero Section */}
        <div className="mb-12">
          <Card className="bg-gradient-to-br from-blue-900/50 to-purple-900/50 border-blue-500/50">
            <CardHeader>
              <div className="flex items-start gap-6">
                {tool.logo_url ? (
                  <Image
                    src={tool.logo_url}
                    alt={tool.name}
                    width={80}
                    height={80}
                    className="rounded-lg"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold">
                    {tool.name.charAt(0)}
                  </div>
                )}
                <div className="flex-1">
                  <CardTitle className="text-4xl mb-2">{tool.name}</CardTitle>
                  <CardDescription className="text-lg mb-4">
                    {tool.short_description || tool.full_description}
                  </CardDescription>
                  <div className="flex flex-wrap gap-2">
                    {tool.category && (
                      <Badge variant="secondary" className="text-base px-3 py-1">
                        {tool.category}
                      </Badge>
                    )}
                    {tool.pricing && (
                      <Badge variant="outline" className="text-base px-3 py-1">
                        {tool.pricing}
                      </Badge>
                    )}
                    {tool.tags?.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-sm">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  {tool.website_url && (
                    <Button asChild className="mt-4" size="lg">
                      <Link href={tool.website_url} target="_blank" rel="noopener noreferrer">
                        Visit Tool <ExternalLink className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Full Description */}
            {tool.full_description && (
              <Card>
                <CardHeader>
                  <CardTitle>About</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="whitespace-pre-line">{tool.full_description}</p>
                </CardContent>
              </Card>
            )}

            {/* Primary Task */}
            {tool.primary_task && (
              <Card>
                <CardHeader>
                  <CardTitle>Primary Task</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{tool.primary_task}</p>
                </CardContent>
              </Card>
            )}

            {/* Applicable Tasks */}
            {tool.applicable_tasks && (
              <Card>
                <CardHeader>
                  <CardTitle>Applicable Tasks</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="whitespace-pre-line">{tool.applicable_tasks}</p>
                </CardContent>
              </Card>
            )}

            {/* Pros & Cons */}
            {(tool.pros || tool.cons) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {tool.pros && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-green-400">Pros</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="whitespace-pre-line">{tool.pros}</p>
                    </CardContent>
                  </Card>
                )}
                {tool.cons && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-red-400">Cons</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="whitespace-pre-line">{tool.cons}</p>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}

            {/* FAQ */}
            {tool.questions && tool.questions.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Frequently Asked Questions</CardTitle>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {tool.questions.map((qa, index) => (
                      <AccordionItem key={index} value={`item-${index}`}>
                        <AccordionTrigger>{qa.question}</AccordionTrigger>
                        <AccordionContent>{qa.answer}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Tool Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {tool.pricing && (
                  <div>
                    <h4 className="font-semibold mb-1">Pricing</h4>
                    <p>{tool.pricing}</p>
                  </div>
                )}
                {tool.category && (
                  <div>
                    <h4 className="font-semibold mb-1">Category</h4>
                    <Badge>{tool.category}</Badge>
                  </div>
                )}
                {tool.tags && tool.tags.length > 0 && (
                  <div>
                    <h4 className="font-semibold mb-2">Tags</h4>
                    <div className="flex flex-wrap gap-2">
                      {tool.tags.map((tag) => (
                        <Badge key={tag} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Related Tools */}
        {relatedTools.length > 0 && (
          <div className="mt-12">
            <h2 className="text-3xl font-bold mb-6 text-white">Related Tools</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedTools.map((relatedTool) => (
                <ToolCard key={relatedTool.id} tool={relatedTool} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
