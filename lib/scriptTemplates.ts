export interface ScriptTemplate {
  id: string
  name: string
  description: string
  category: string
  platforms: string[]
  hooks: number
  avgViews: string
  duration: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  structure: ScriptSection[]
  tags: string[]
}

export interface ScriptSection {
  title: string
  content: string
  duration: number // in seconds
  tips: string[]
  placeholder?: string
}

export interface GeneratedScript {
  id: string
  template: ScriptTemplate
  niche: string
  topic: string
  generatedAt: Date
  sections: GeneratedScriptSection[]
  totalDuration: number
  wordCount: number
}

export interface GeneratedScriptSection {
  title: string
  content: string
  duration: number
  notes: string[]
}

export const SCRIPT_TEMPLATES: ScriptTemplate[] = [
  {
    id: 'transformation',
    name: 'Transformation Story',
    description: 'Show a before/after journey that captivates viewers from start to finish',
    category: 'Personal Growth',
    platforms: ['TikTok', 'Instagram', 'YouTube'],
    hooks: 5,
    avgViews: '2.3M',
    duration: '60-90s',
    difficulty: 'Beginner',
    structure: [
      {
        title: 'Hook',
        content: 'Start with the most dramatic moment or end result',
        duration: 3,
        tips: [
          'Show the transformation result first',
          'Use numbers or specific timeframes',
          'Create curiosity gap'
        ],
        placeholder: 'e.g., "This is what happened when I [TRANSFORMATION] for 30 days..."'
      },
      {
        title: 'Problem/Before',
        content: 'Establish the starting point and why change was needed',
        duration: 10,
        tips: [
          'Be vulnerable and relatable',
          'Show specific pain points',
          'Use visual evidence'
        ],
        placeholder: 'Describe your situation before the transformation'
      },
      {
        title: 'The Journey',
        content: 'Quick montage of the process and challenges faced',
        duration: 35,
        tips: [
          'Show key moments and obstacles',
          'Include failure moments for authenticity',
          'Use time-lapse or quick cuts'
        ],
        placeholder: 'Walk through your journey and key milestones'
      },
      {
        title: 'The Result',
        content: 'Reveal the transformation with proof and evidence',
        duration: 10,
        tips: [
          'Show clear before/after comparison',
          'Use metrics and specific outcomes',
          'Celebrate the achievement'
        ],
        placeholder: 'Reveal your final results and improvements'
      },
      {
        title: 'Call to Action',
        content: 'Inspire viewers to start their own transformation',
        duration: 2,
        tips: [
          'Ask a question to drive comments',
          'Encourage viewers to try it themselves',
          'Tease your next content'
        ],
        placeholder: 'What transformation do you want to make?'
      }
    ],
    tags: ['transformation', 'before-after', 'journey', 'motivation', 'results']
  },
  {
    id: 'tutorial',
    name: 'Step-by-Step Tutorial',
    description: 'Educational content that teaches valuable skills or knowledge',
    category: 'Education',
    platforms: ['TikTok', 'Instagram', 'YouTube'],
    hooks: 3,
    avgViews: '1.8M',
    duration: '45-75s',
    difficulty: 'Intermediate',
    structure: [
      {
        title: 'Hook',
        content: 'Promise a specific outcome or skill they\'ll learn',
        duration: 3,
        tips: [
          'Use specific numbers or timeframes',
          'Promise tangible results',
          'Address a common problem'
        ],
        placeholder: 'e.g., "Learn [SKILL] in just [TIME] with this simple method"'
      },
      {
        title: 'Preview/Overview',
        content: 'Quick preview of what they\'ll accomplish',
        duration: 5,
        tips: [
          'Show the end result first',
          'List the main steps briefly',
          'Build anticipation'
        ],
        placeholder: 'Here\'s what you\'ll be able to do by the end'
      },
      {
        title: 'Step 1',
        content: 'First actionable step with clear instructions',
        duration: 12,
        tips: [
          'Be specific and detailed',
          'Show, don\'t just tell',
          'Mention common mistakes'
        ],
        placeholder: 'First, you need to [ACTION]...'
      },
      {
        title: 'Step 2',
        content: 'Second step building on the first',
        duration: 12,
        tips: [
          'Connect to previous step',
          'Explain why this step matters',
          'Show the progression'
        ],
        placeholder: 'Next, [ACTION] to [RESULT]...'
      },
      {
        title: 'Step 3',
        content: 'Final step and result demonstration',
        duration: 10,
        tips: [
          'Show the completed result',
          'Reinforce the value delivered',
          'Highlight key benefits'
        ],
        placeholder: 'Finally, [ACTION] and you\'ll see [RESULT]'
      },
      {
        title: 'Wrap-up',
        content: 'Summary and engagement question',
        duration: 3,
        tips: [
          'Recap the main benefit',
          'Ask for engagement',
          'Suggest next steps'
        ],
        placeholder: 'Which step will you try first?'
      }
    ],
    tags: ['tutorial', 'education', 'how-to', 'skills', 'learning']
  },
  {
    id: 'product-review',
    name: 'Honest Product Review',
    description: 'Comprehensive review that builds trust and drives purchasing decisions',
    category: 'Reviews',
    platforms: ['TikTok', 'Instagram', 'YouTube'],
    hooks: 4,
    avgViews: '3.1M',
    duration: '60-120s',
    difficulty: 'Intermediate',
    structure: [
      {
        title: 'Hook',
        content: 'Bold claim or controversial opinion about the product',
        duration: 3,
        tips: [
          'State a surprising conclusion upfront',
          'Create controversy or debate',
          'Use strong emotional language'
        ],
        placeholder: 'This [PRODUCT] is either genius or a complete waste of money...'
      },
      {
        title: 'Context',
        content: 'Why you decided to try this product',
        duration: 7,
        tips: [
          'Share relatable motivation',
          'Mention the problem it solves',
          'Set expectations'
        ],
        placeholder: 'I bought this because [REASON]...'
      },
      {
        title: 'First Impressions',
        content: 'Initial thoughts on unboxing/setup',
        duration: 10,
        tips: [
          'Show packaging and presentation',
          'Comment on build quality',
          'Share immediate reactions'
        ],
        placeholder: 'Right out of the box, I noticed...'
      },
      {
        title: 'Testing Process',
        content: 'How you tested it and what you measured',
        duration: 20,
        tips: [
          'Show actual usage scenarios',
          'Test claims made by manufacturer',
          'Include both positives and negatives'
        ],
        placeholder: 'After using it for [TIME], here\'s what I found...'
      },
      {
        title: 'Pros & Cons',
        content: 'Balanced view of strengths and weaknesses',
        duration: 15,
        tips: [
          'Be specific with examples',
          'Compare to alternatives',
          'Address different use cases'
        ],
        placeholder: 'The good: [PROS]. The bad: [CONS]...'
      },
      {
        title: 'Final Verdict',
        content: 'Clear recommendation and who should buy it',
        duration: 5,
        tips: [
          'Give clear yes/no recommendation',
          'Specify ideal customer type',
          'Mention price considerations'
        ],
        placeholder: 'So should you buy it? Here\'s my honest answer...'
      }
    ],
    tags: ['review', 'product', 'honest', 'testing', 'recommendation']
  },
  {
    id: 'day-in-life',
    name: 'Day in the Life',
    description: 'Showcase your lifestyle, routine, or behind-the-scenes moments',
    category: 'Lifestyle',
    platforms: ['TikTok', 'Instagram', 'YouTube'],
    hooks: 2,
    avgViews: '1.5M',
    duration: '45-90s',
    difficulty: 'Beginner',
    structure: [
      {
        title: 'Morning Hook',
        content: 'Unique or interesting start to your day',
        duration: 5,
        tips: [
          'Show something unexpected',
          'Highlight what makes you different',
          'Set the tone for the day'
        ],
        placeholder: 'Morning routine of a [YOUR IDENTITY]...'
      },
      {
        title: 'Morning Activity',
        content: 'First significant activity or ritual',
        duration: 10,
        tips: [
          'Show specific habits or routines',
          'Explain why you do it this way',
          'Include personal insights'
        ],
        placeholder: 'I always start with [ACTIVITY] because...'
      },
      {
        title: 'Work/Main Activity',
        content: 'Core work or primary focus of the day',
        duration: 20,
        tips: [
          'Show the interesting parts of your work',
          'Explain challenges or decisions',
          'Give behind-the-scenes access'
        ],
        placeholder: 'Today I\'m working on [PROJECT/TASK]...'
      },
      {
        title: 'Unique Moment',
        content: 'Something special or unexpected that happened',
        duration: 10,
        tips: [
          'Capture spontaneous moments',
          'Show problem-solving in action',
          'Include emotional reactions'
        ],
        placeholder: 'Then this unexpected thing happened...'
      },
      {
        title: 'Evening Wrap-up',
        content: 'How you end the day or reflect on it',
        duration: 8,
        tips: [
          'Share lessons learned',
          'Show relaxation routine',
          'Tease tomorrow\'s content'
        ],
        placeholder: 'Wrapping up the day with [ACTIVITY]...'
      },
      {
        title: 'Engagement',
        content: 'Question to connect with audience',
        duration: 2,
        tips: [
          'Ask about their routines',
          'Request feedback or suggestions',
          'Create community feeling'
        ],
        placeholder: 'What does your day look like?'
      }
    ],
    tags: ['lifestyle', 'routine', 'behind-the-scenes', 'personal', 'day-in-life']
  },
  {
    id: 'storytelling',
    name: 'Compelling Story',
    description: 'Narrative structure that keeps viewers engaged till the end',
    category: 'Entertainment',
    platforms: ['TikTok', 'Instagram', 'YouTube'],
    hooks: 6,
    avgViews: '4.2M',
    duration: '90-180s',
    difficulty: 'Advanced',
    structure: [
      {
        title: 'Hook/Setup',
        content: 'Intriguing opening that promises a payoff',
        duration: 5,
        tips: [
          'Start with the most interesting moment',
          'Create immediate curiosity',
          'Promise emotional payoff'
        ],
        placeholder: 'You won\'t believe what happened when...'
      },
      {
        title: 'Context',
        content: 'Set the scene and introduce key characters',
        duration: 10,
        tips: [
          'Paint a vivid picture',
          'Introduce relatable characters',
          'Establish stakes'
        ],
        placeholder: 'It all started when [SITUATION]...'
      },
      {
        title: 'Rising Action',
        content: 'Build tension and develop the conflict',
        duration: 30,
        tips: [
          'Layer in complications',
          'Show character reactions',
          'Build toward climax'
        ],
        placeholder: 'Things got complicated when...'
      },
      {
        title: 'Climax',
        content: 'The moment of highest tension or revelation',
        duration: 15,
        tips: [
          'Deliver on the promise made in hook',
          'Create emotional peak',
          'Show decisive moment'
        ],
        placeholder: 'Then, at the crucial moment...'
      },
      {
        title: 'Resolution',
        content: 'How everything was resolved or concluded',
        duration: 12,
        tips: [
          'Provide satisfying conclusion',
          'Show aftermath and consequences',
          'Connect back to opening'
        ],
        placeholder: 'In the end, what happened was...'
      },
      {
        title: 'Reflection/Lesson',
        content: 'What you learned or want others to take away',
        duration: 8,
        tips: [
          'Share personal insight',
          'Connect to universal truth',
          'Make it relatable'
        ],
        placeholder: 'The lesson I learned was...'
      }
    ],
    tags: ['storytelling', 'narrative', 'entertainment', 'engaging', 'emotional']
  },
  {
    id: 'challenge',
    name: 'Trending Challenge',
    description: 'Participate in or create viral challenges that boost engagement',
    category: 'Trends',
    platforms: ['TikTok', 'Instagram'],
    hooks: 3,
    avgViews: '5.8M',
    duration: '30-60s',
    difficulty: 'Beginner',
    structure: [
      {
        title: 'Challenge Introduction',
        content: 'Explain the challenge and your unique twist',
        duration: 5,
        tips: [
          'Reference the trending challenge',
          'Announce your unique approach',
          'Build anticipation'
        ],
        placeholder: 'Trying the [CHALLENGE NAME] but with a twist...'
      },
      {
        title: 'Setup/Preparation',
        content: 'Show how you\'re preparing for the challenge',
        duration: 8,
        tips: [
          'Show behind-the-scenes prep',
          'Build suspense about outcome',
          'Include any special elements'
        ],
        placeholder: 'Here\'s how I\'m setting this up...'
      },
      {
        title: 'Execution',
        content: 'Perform the challenge with your unique element',
        duration: 30,
        tips: [
          'Show the most entertaining moments',
          'Include reactions and commentary',
          'Highlight what makes yours different'
        ],
        placeholder: 'Here we go with [YOUR TWIST]...'
      },
      {
        title: 'Result/Reaction',
        content: 'Show the outcome and your reaction',
        duration: 10,
        tips: [
          'Capture genuine reactions',
          'Show unexpected outcomes',
          'Be authentic in your response'
        ],
        placeholder: 'I can\'t believe [RESULT]...'
      },
      {
        title: 'Challenge Others',
        content: 'Invite others to try your version',
        duration: 7,
        tips: [
          'Tag friends or followers',
          'Create a specific hashtag',
          'Encourage user-generated content'
        ],
        placeholder: 'Your turn! Tag me when you try this...'
      }
    ],
    tags: ['challenge', 'trending', 'viral', 'participation', 'community']
  },
  {
    id: 'comparison',
    name: 'This vs That',
    description: 'Compare options to help viewers make informed decisions',
    category: 'Educational',
    platforms: ['TikTok', 'Instagram', 'YouTube'],
    hooks: 4,
    avgViews: '2.7M',
    duration: '60-90s',
    difficulty: 'Intermediate',
    structure: [
      {
        title: 'Hook',
        content: 'Present the comparison and why it matters',
        duration: 5,
        tips: [
          'State the dilemma clearly',
          'Mention why this comparison is important',
          'Tease an unexpected winner'
        ],
        placeholder: '[OPTION A] vs [OPTION B]: Which is actually better?'
      },
      {
        title: 'Option A Overview',
        content: 'Present the first option with key details',
        duration: 15,
        tips: [
          'Highlight main benefits',
          'Show it in action',
          'Mention price or accessibility'
        ],
        placeholder: 'First up: [OPTION A] - here\'s what it offers...'
      },
      {
        title: 'Option B Overview',
        content: 'Present the second option fairly',
        duration: 15,
        tips: [
          'Give equal treatment',
          'Focus on different strengths',
          'Show comparative usage'
        ],
        placeholder: 'Now for [OPTION B] - here\'s the difference...'
      },
      {
        title: 'Direct Comparison',
        content: 'Side-by-side comparison of key factors',
        duration: 15,
        tips: [
          'Use split screen or alternating shots',
          'Compare specific metrics',
          'Show real-world performance'
        ],
        placeholder: 'When you put them side by side...'
      },
      {
        title: 'The Verdict',
        content: 'Your conclusion and recommendation',
        duration: 7,
        tips: [
          'Give clear recommendation',
          'Explain your reasoning',
          'Acknowledge different use cases'
        ],
        placeholder: 'The winner is [CHOICE] because...'
      },
      {
        title: 'Audience Poll',
        content: 'Ask viewers for their opinion',
        duration: 3,
        tips: [
          'Use polls in stories/comments',
          'Encourage debate in comments',
          'Promise to share results'
        ],
        placeholder: 'What would you choose? Vote in comments!'
      }
    ],
    tags: ['comparison', 'versus', 'decision-help', 'analysis', 'review']
  },
  {
    id: 'reaction',
    name: 'Reaction & Commentary',
    description: 'React to trending content while adding your unique perspective',
    category: 'Commentary',
    platforms: ['TikTok', 'Instagram', 'YouTube'],
    hooks: 3,
    avgViews: '3.4M',
    duration: '45-120s',
    difficulty: 'Intermediate',
    structure: [
      {
        title: 'Context Setup',
        content: 'Introduce what you\'re reacting to and why',
        duration: 5,
        tips: [
          'Explain why this content matters',
          'Share your initial expectations',
          'Build anticipation for your take'
        ],
        placeholder: 'Everyone\'s talking about [CONTENT], so let\'s break it down...'
      },
      {
        title: 'Initial Reaction',
        content: 'Your immediate, authentic response',
        duration: 10,
        tips: [
          'Show genuine emotions',
          'Don\'t overthink your first reaction',
          'Be authentic and relatable'
        ],
        placeholder: 'Okay, my first thought is...'
      },
      {
        title: 'Analysis/Breakdown',
        content: 'Deeper dive into why you think this way',
        duration: 25,
        tips: [
          'Provide unique insights',
          'Reference your experience',
          'Explain your reasoning'
        ],
        placeholder: 'Here\'s why I think [OPINION]...'
      },
      {
        title: 'Alternative Perspective',
        content: 'Consider other viewpoints fairly',
        duration: 10,
        tips: [
          'Show you understand other sides',
          'Build credibility through balance',
          'Acknowledge complexity'
        ],
        placeholder: 'But I also understand why others might think...'
      },
      {
        title: 'Final Take',
        content: 'Your conclusive opinion and reasoning',
        duration: 8,
        tips: [
          'Be clear and decisive',
          'Summarize your main points',
          'Take a stance'
        ],
        placeholder: 'My final verdict: [OPINION] because...'
      },
      {
        title: 'Discussion Starter',
        content: 'Question to drive engagement and debate',
        duration: 2,
        tips: [
          'Ask open-ended questions',
          'Encourage respectful debate',
          'Show you value different opinions'
        ],
        placeholder: 'What\'s your take? Am I missing something?'
      }
    ],
    tags: ['reaction', 'commentary', 'opinion', 'analysis', 'discussion']
  },
  {
    id: 'behind-scenes',
    name: 'Behind the Scenes',
    description: 'Give exclusive access to your creative process or business',
    category: 'Behind-the-Scenes',
    platforms: ['Instagram', 'TikTok', 'YouTube'],
    hooks: 2,
    avgViews: '1.9M',
    duration: '60-120s',
    difficulty: 'Beginner',
    structure: [
      {
        title: 'Teaser',
        content: 'Promise exclusive behind-the-scenes access',
        duration: 3,
        tips: [
          'Hint at what you\'ll reveal',
          'Create exclusivity feeling',
          'Build anticipation'
        ],
        placeholder: 'What really goes on behind the scenes of [PROJECT]...'
      },
      {
        title: 'Setup/Context',
        content: 'Explain what project or process you\'re showing',
        duration: 10,
        tips: [
          'Set expectations',
          'Explain why this matters',
          'Show the scale or complexity'
        ],
        placeholder: 'We\'re working on [PROJECT] and here\'s what you don\'t see...'
      },
      {
        title: 'Process Reveal',
        content: 'Show the actual work being done',
        duration: 35,
        tips: [
          'Include both successes and struggles',
          'Show multiple team members',
          'Highlight decision-making moments'
        ],
        placeholder: 'This is how we actually [PROCESS]...'
      },
      {
        title: 'Challenges/Problems',
        content: 'Show difficulties and how you solve them',
        duration: 15,
        tips: [
          'Be vulnerable about struggles',
          'Show problem-solving in action',
          'Include team discussions'
        ],
        placeholder: 'Then we ran into this problem...'
      },
      {
        title: 'Resolution/Progress',
        content: 'Show how issues were resolved',
        duration: 12,
        tips: [
          'Demonstrate solutions',
          'Show teamwork in action',
          'Celebrate small wins'
        ],
        placeholder: 'Here\'s how we figured it out...'
      },
      {
        title: 'Takeaway',
        content: 'What viewers can learn from this process',
        duration: 5,
        tips: [
          'Share lessons learned',
          'Give actionable insights',
          'Connect to viewer\'s situation'
        ],
        placeholder: 'The key lesson: [INSIGHT]'
      }
    ],
    tags: ['behind-the-scenes', 'exclusive', 'process', 'authentic', 'insider']
  },
  {
    id: 'listicle',
    name: 'Top X List',
    description: 'Countdown or ranking format that\'s easy to follow and shareable',
    category: 'Educational',
    platforms: ['TikTok', 'Instagram', 'YouTube'],
    hooks: 3,
    avgViews: '2.1M',
    duration: '60-90s',
    difficulty: 'Beginner',
    structure: [
      {
        title: 'Hook',
        content: 'Promise valuable information in list format',
        duration: 3,
        tips: [
          'Use specific numbers',
          'Promise actionable value',
          'Create urgency or importance'
        ],
        placeholder: 'X things about [TOPIC] that will blow your mind...'
      },
      {
        title: 'Context',
        content: 'Explain why this list matters',
        duration: 5,
        tips: [
          'Show your expertise',
          'Explain the selection criteria',
          'Build credibility'
        ],
        placeholder: 'After [EXPERIENCE], here are the most important...'
      },
      {
        title: 'Item #3',
        content: 'Third most important point',
        duration: 10,
        tips: [
          'Start with less shocking items',
          'Include specific examples',
          'Build toward bigger reveals'
        ],
        placeholder: 'Number 3: [POINT] - here\'s why it matters...'
      },
      {
        title: 'Item #2',
        content: 'Second most important point',
        duration: 12,
        tips: [
          'Increase the stakes',
          'Show more dramatic examples',
          'Build anticipation for #1'
        ],
        placeholder: 'Number 2: [POINT] - this one surprised me...'
      },
      {
        title: 'Item #1',
        content: 'Most important or shocking point',
        duration: 15,
        tips: [
          'Save the best for last',
          'Provide compelling evidence',
          'Make it memorable'
        ],
        placeholder: 'Number 1: [POINT] - you won\'t believe this...'
      },
      {
        title: 'Wrap-up',
        content: 'Summarize and engage audience',
        duration: 5,
        tips: [
          'Recap the main value',
          'Ask which one surprised them most',
          'Encourage sharing'
        ],
        placeholder: 'Which one shocked you the most? Let me know!'
      }
    ],
    tags: ['list', 'countdown', 'ranking', 'tips', 'educational']
  }
]

export const SCRIPT_CATEGORIES = [
  'All Categories',
  'Personal Growth',
  'Education',
  'Reviews',
  'Lifestyle',
  'Entertainment',
  'Trends',
  'Commentary',
  'Behind-the-Scenes'
]

export const PLATFORMS = [
  'All Platforms',
  'TikTok',
  'Instagram',
  'YouTube',
  'Twitter'
]

export const NICHES = [
  'Lifestyle',
  'Fitness & Health',
  'Business & Finance', 
  'Technology',
  'Food & Cooking',
  'Travel',
  'Fashion & Beauty',
  'Education',
  'Entertainment',
  'DIY & Crafts',
  'Gaming',
  'Music',
  'Art & Design',
  'Parenting',
  'Relationships',
  'Self-Improvement',
  'Career',
  'Home & Garden',
  'Pets',
  'Sports'
]