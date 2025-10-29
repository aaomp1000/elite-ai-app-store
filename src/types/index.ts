export interface Tool {
  id: string
  name: string
  short_description: string | null
  primary_task: string | null
  applicable_tasks: string | null
  full_description: string | null
  pros: string | null
  cons: string | null
  pricing: string | null
  website_url: string | null
  logo_url: string | null
  category: string | null
  tags: string[] | null
  questions: Array<{ question: string; answer: string }> | null
  created_at: string
  updated_at: string
  featured: boolean
  approved: boolean
}

export interface User {
  id: string
  name: string | null
  email: string | null
  avatar_url: string | null
  role: string
  created_at: string
}

export interface Favorite {
  id: string
  user_id: string
  tool_id: string
  created_at: string
}
