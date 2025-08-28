import { NextRequest, NextResponse } from 'next/server'

// Archon Knowledge Base Integration
// This connects to your Archon knowledge base to store and retrieve script templates and patterns
export async function POST(request: NextRequest) {
  try {
    const { action, data } = await request.json()
    
    const archonApiUrl = process.env.ARCHON_API_URL || 'http://localhost:8181/api'
    
    if (action === 'store_script_template') {
      // Store successful script templates in Archon's knowledge base
      const response = await fetch(`${archonApiUrl}/knowledge/upload`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: `Script Template: ${data.name}`,
          content: JSON.stringify(data),
          source_type: 'script_template',
          metadata: {
            platform: data.platform,
            category: data.category,
            difficulty: data.difficulty,
            avg_views: data.avgViews,
            niche: data.niche,
            created_at: new Date().toISOString()
          }
        })
      })
      
      if (response.ok) {
        return NextResponse.json({ success: true, message: 'Script template stored in knowledge base' })
      } else {
        throw new Error('Failed to store in knowledge base')
      }
    }
    
    if (action === 'get_script_templates') {
      // Retrieve script templates from Archon's knowledge base
      const response = await fetch(`${archonApiUrl}/knowledge/search`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: data.niche || 'script templates',
          limit: 15,
          filters: {
            source_type: 'script_template',
            platform: data.platform,
            template_id: data.templateId
          }
        })
      })
      
      if (response.ok) {
        const results = await response.json()
        return NextResponse.json({ templates: results })
      } else {
        throw new Error('Failed to retrieve from knowledge base')
      }
    }
    
    return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
    
  } catch (error) {
    console.error('Knowledge base integration error:', error)
    return NextResponse.json(
      { error: 'Knowledge base operation failed' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({ 
    message: 'Archon Knowledge Base Integration API',
    endpoints: {
      'POST /api/knowledge': {
        'store_script_template': 'Store successful script templates',
        'get_script_templates': 'Retrieve script templates by niche/platform'
      }
    }
  })
}