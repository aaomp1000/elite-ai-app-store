import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import { parse } from "papaparse"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAdminKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

const supabaseAdmin = createClient(supabaseUrl, supabaseAdminKey)

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const authHeader = request.headers.get("authorization")
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const token = authHeader.replace("Bearer ", "")
    const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(token)

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Check if user is admin
    const { data: profile } = await supabaseAdmin
      .from("users")
      .select("role")
      .eq("id", user.id)
      .single()

    if (profile?.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    const text = await file.text()

    // Parse CSV
    const results = parse<any>(text, {
      header: true,
      skipEmptyLines: true,
    })

    const tools = []

    for (const row of results.data) {
      // Build questions array
      const questions = []
      for (let i = 1; i <= 20; i++) {
        const question = row[`Question ${i}`]?.trim()
        const answer = row[`Answer ${i}`]?.trim()
        if (question && answer) {
          questions.push({ question, answer })
        }
      }

      // Parse tags if they exist
      let tags: string[] = []
      if (row["Tags"]) {
        tags = row["Tags"].split(",").map((tag: string) => tag.trim())
      }

      const tool = {
        name: row["Company/App/Tool Name"]?.trim() || "",
        short_description: row["Short Description"]?.trim() || null,
        primary_task: row["Primary Task"]?.trim() || null,
        applicable_tasks: row["Applicable Tasks"]?.trim() || null,
        full_description: row["Full Description"]?.trim() || null,
        pros: row["Pros"]?.trim() || null,
        cons: row["Cons"]?.trim() || null,
        pricing: row["Pricing"]?.trim() || null,
        website_url: row["Website URL"]?.trim() || null,
        logo_url: row["Logo URL"]?.trim() || null,
        category: row["Category"]?.trim() || null,
        tags: tags.length > 0 ? tags : null,
        questions: questions.length > 0 ? questions : null,
        approved: false, // Require admin approval
        featured: false,
      }

      if (tool.name) {
        tools.push(tool)
      }
    }

    // Batch insert tools
    const { data, error } = await supabaseAdmin
      .from("tools")
      .insert(tools)

    if (error) {
      console.error("Error importing tools:", error)
      return NextResponse.json(
        { error: error.message, count: 0 },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      count: tools.length,
      message: `Successfully imported ${tools.length} tools`,
    })
  } catch (error: any) {
    console.error("Import error:", error)
    return NextResponse.json(
      { error: error.message || "Import failed" },
      { status: 500 }
    )
  }
}
