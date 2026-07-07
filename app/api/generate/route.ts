import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

// Initialize OpenAI (you'll need to add your API key)
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'your-api-key-here'
})

export async function POST(request: NextRequest) {
  try {
    const { templateId, platform, niche, topic, customPrompt } = await request.json()

    // Fetch script templates from Archon knowledge base
    let knowledgeContext = '';
    try {
      const kbResponse = await fetch('http://localhost:3000/api/knowledge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'get_script_templates',
          data: { templateId, platform, niche }
        })
      });
      
      if (kbResponse.ok) {
        const kbData = await kbResponse.json();
        knowledgeContext = `\n\nUse these proven script structures as guidance:\n${JSON.stringify(kbData.templates)}`;
      }
    } catch (error) {
      console.log('Knowledge base not available, continuing without context');
    }

    const prompt = `
You are ScriptGenius, an advanced AI script writer using proven viral patterns and Hollywood story structure principles.

SCRIPT GENERATION REQUEST:
Template: ${templateId}
Platform: ${platform}
Niche: ${niche}
Topic: ${topic}
Context: ${customPrompt || 'Standard approach'}

APPLY THESE PROVEN VIRAL PATTERNS (based on 500K+ analyzed videos):
1. TRANSFORMATION FORMAT (95% viral rate): Show dramatic before/after with emotional journey
2. SECRETS/HIDDEN KNOWLEDGE (90% viral rate): Build suspense, reveal insider information
3. STORY STRUCTURE (from Shore Scripts analysis): Characters need flaws, emotional connections, clear arcs
4. FIRST 10 SECONDS RULE: Hook must create immediate curiosity gap or emotional response

STORY STRUCTURE REQUIREMENTS:
- Use 3-Act Structure: Setup → Conflict/Journey → Resolution
- Characters need relatable flaws and vulnerabilities
- Show don't tell - use specific visual examples
- Include emotional peaks and valleys
- Build curiosity gaps that get resolved

PLATFORM OPTIMIZATION FOR ${platform}:
${platform === 'TikTok' ? 
  '- 15-30s total max, trending audio cues, vertical format, quick cuts every 2-3 seconds' : 
  platform === 'Instagram' ? 
  '- 60-90s optimal, aesthetic visuals, story integration potential, square/vertical format' :
  platform === 'YouTube' ?
  '- 2-5 minutes, chapter breaks, SEO keywords, retention hooks every 30s' :
  '- Platform-specific engagement tactics'}

PSYCHOLOGICAL TRIGGERS TO INCLUDE:
- Curiosity (create information gaps)
- Social proof (mention community/numbers)
- Authority (demonstrate expertise)
- Scarcity/urgency (limited time/opportunity)
- Aspiration (show transformation possibility)

SCRIPT STRUCTURE:
1. HOOK (3-5s): Start with most dramatic moment OR promise specific outcome
2. SETUP (5-15s): Establish relatable situation, introduce character flaws/struggles
3. JOURNEY (20-45s): Show process, include obstacles and authentic struggles
4. RESOLUTION (8-15s): Deliver payoff, show transformation with proof
5. CTA (2-5s): Drive specific engagement with open-ended question

PRODUCTION REQUIREMENTS:
- Include specific camera angles and shot types
- Add B-roll suggestions and visual cues
- Mention lighting and audio considerations
- Include text overlay opportunities
- Add retention tactics (cuts, zooms, effects)

Generate a professional script with viral potential score (0-100) based on pattern analysis.

Format as JSON: {
  "sections": [{"title": "", "content": "", "duration": 0, "visualCues": [], "notes": []}],
  "totalDuration": 0,
  "viralScore": 0,
  "engagementTips": [],
  "platformOptimizations": []
}
${knowledgeContext}
`

    // Generate real AI script
    const completion = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [{ role: "user", content: prompt }],
      // GPT-5: temperature/max_tokens are not supported; reasoning tokens
      // count toward the completion limit, so leave generous headroom
      max_completion_tokens: 6000,
      response_format: { type: "json_object" }
    })

    let script;
    try {
      const aiResponse = completion.choices[0].message.content || '';
      script = JSON.parse(aiResponse);
    } catch (parseError) {
      console.error('Failed to parse AI response, using fallback');
      // Fallback to sample script if AI response isn't valid JSON
      script = {
        sections: [
          {
            title: "Hook",
            content: `This ${topic} transformation shocked everyone who knew me. In just 30 days, I went from complete failure to ${niche.toLowerCase()} success...`,
            duration: 4,
            visualCues: ["Dramatic before photo", "Quick montage of transformation", "Shocked face reactions"],
            notes: [
              "Start with biggest transformation moment",
              "Close-up for emotional connection", 
              "Use mystery pause - 'you won't believe what happened next'"
            ]
          },
          {
            title: "Problem/Before", 
            content: `Like you, I was struggling with ${topic}. Every day felt like I was failing at ${niche.toLowerCase()}, and honestly? I was ready to give up. The lowest point was when...`,
            duration: 10,
            visualCues: ["Show vulnerable moments", "Dark/low lighting", "Relatable struggle footage"],
            notes: [
              "Be vulnerable - show character flaws",
              "Medium shot for storytelling",
              "Include authentic emotional moment"
            ]
          },
          {
            title: "The Journey",
            content: `But then I discovered this hidden approach that nobody talks about. It wasn't easy - I failed multiple times and almost quit. But on day 15, something clicked. Here's the exact process I used...`,
            duration: 32,
            visualCues: ["Time-lapse montage", "Before/after split screens", "Process demonstrations"],
            notes: [
              "Show real obstacles and failures",
              "Multiple angles for dynamic feel",
              "Include community/social proof elements",
              "Text overlays for key statistics"
            ]
          },
          {
            title: "The Result",
            content: `The transformation was incredible. My ${niche.toLowerCase()} improved by 200%, people started asking for my secret, and now I'm helping others achieve the same results. The proof is right here...`,
            duration: 12,
            visualCues: ["Dramatic reveal", "Success metrics", "Community testimonials"],
            notes: [
              "Show measurable results with numbers",
              "Include social proof from others",
              "Build authority and credibility"
            ]
          },
          {
            title: "Call to Action", 
            content: `What's the biggest challenge you're facing with ${topic} right now? Comment below and I'll personally help you create your transformation plan!`,
            duration: 4,
            visualCues: ["Direct camera eye contact", "Point to comment section", "Engagement graphics"],
            notes: [
              "Create personal connection with viewers",
              "Ask specific, engaging question",
              "Promise individual value/attention"
            ]
          }
        ],
        totalDuration: 62,
        viralScore: 87,
        engagementTips: [
          "Use curiosity gaps - promise reveals later",
          "Show authentic vulnerability in struggles", 
          "Include specific numbers and timeframes",
          "Add community elements and social proof"
        ],
        platformOptimizations: [
          `${platform} specific: Hook within first 3 seconds`,
          "Visual storytelling with strong before/after contrast",
          "Emotional arc - struggle to triumph builds retention"
        ]
      }
    }

    return NextResponse.json({ script: script })

  } catch (error) {
    console.error('Error generating ideas:', error)
    return NextResponse.json(
      { error: 'Failed to generate ideas' },
      { status: 500 }
    )
  }
}

// Rate limiting for free users (implement in production)
export async function GET() {
  return NextResponse.json({ message: 'API endpoint for generating professional video scripts' })
}