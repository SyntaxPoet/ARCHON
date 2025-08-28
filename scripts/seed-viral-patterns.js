// Seed Archon Knowledge Base with Viral Content Patterns
// Run this script to populate the knowledge base with proven viral content formats

const viralPatterns = [
  {
    title: "Before/After Transformation Format",
    platform: "all",
    niche: "general",
    viralPotential: 95,
    pattern: "Show dramatic change over time with emotional storytelling",
    triggers: ["curiosity", "aspiration", "comparison"],
    bestPractices: [
      "Use strong visual contrast",
      "Include personal struggle narrative",
      "Show process behind the transformation",
      "End with inspiring call-to-action"
    ],
    examples: [
      "30-day fitness transformation",
      "Home makeover series",
      "Skill learning journey"
    ]
  },
  {
    title: "Secret/Hidden Knowledge Format",
    platform: "all", 
    niche: "general",
    viralPotential: 90,
    pattern: "Reveal insider information or hidden tricks",
    triggers: ["exclusivity", "curiosity", "value"],
    bestPractices: [
      "Build suspense before the reveal",
      "Use clickbait titles ethically",
      "Provide genuine value/insight",
      "Encourage sharing for others to benefit"
    ],
    examples: [
      "Industry secrets exposed",
      "Life hacks nobody talks about",
      "Behind-the-scenes revelations"
    ]
  },
  {
    title: "Trend Testing Format",
    platform: "tiktok",
    niche: "general", 
    viralPotential: 88,
    pattern: "Test popular trends and provide honest reactions",
    triggers: ["social_proof", "authenticity", "entertainment"],
    bestPractices: [
      "Show genuine reactions",
      "Rate/rank different trends",
      "Include failures and successes",
      "Ask audience to suggest next tests"
    ],
    examples: [
      "Testing viral food trends",
      "Trying popular life hacks",
      "Rating trending products"
    ]
  },
  {
    title: "Day in the Life Format",
    platform: "instagram",
    niche: "lifestyle",
    viralPotential: 82,
    pattern: "Document authentic daily routines with aspirational elements",
    triggers: ["voyeurism", "aspiration", "relatability"],
    bestPractices: [
      "Include both glamorous and mundane moments",
      "Show productivity tips naturally",
      "Use aesthetic visuals",
      "Add voiceover for intimacy"
    ],
    examples: [
      "CEO morning routine",
      "Productive day as entrepreneur",
      "Self-care Sunday routine"
    ]
  }
];

async function seedKnowledgeBase() {
  const archonApiUrl = 'http://localhost:8181/api';
  
  console.log('🌱 Seeding Archon Knowledge Base with viral content patterns...');
  
  for (const pattern of viralPatterns) {
    try {
      const response = await fetch('http://localhost:3000/api/knowledge', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'store_viral_pattern',
          data: pattern
        })
      });
      
      if (response.ok) {
        console.log(`✅ Stored: ${pattern.title}`);
      } else {
        console.log(`❌ Failed to store: ${pattern.title}`);
      }
    } catch (error) {
      console.error(`Error storing ${pattern.title}:`, error);
    }
  }
  
  console.log('🎉 Knowledge base seeding complete!');
}

// Run if called directly
if (require.main === module) {
  seedKnowledgeBase();
}

module.exports = { seedKnowledgeBase, viralPatterns };