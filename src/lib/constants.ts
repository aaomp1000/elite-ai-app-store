export const categories = [
  { id: 'writing', name: 'AI Writing', icon: '✍️' },
  { id: 'image', name: 'Image Generation', icon: '🎨' },
  { id: 'video', name: 'Video Creation', icon: '🎬' },
  { id: 'coding', name: 'Coding', icon: '💻' },
  { id: 'audio', name: 'Audio & Music', icon: '🎵' },
  { id: 'business', name: 'Business', icon: '💼' },
  { id: 'education', name: 'Education', icon: '📚' },
  { id: 'marketing', name: 'Marketing', icon: '📊' },
  { id: 'productivity', name: 'Productivity', icon: '⚡' },
  { id: 'research', name: 'Research', icon: '🔬' },
  { id: 'social', name: 'Social Media', icon: '📱' },
  { id: 'analytics', name: 'Analytics', icon: '📈' },
] as const

export type Category = typeof categories[number]['id']
