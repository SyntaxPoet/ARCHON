'use client'

import { motion } from 'framer-motion'
import { Check, Crown, Zap, Rocket } from 'lucide-react'

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for trying out our script generator",
    icon: Zap,
    features: [
      "3 script generations per month",
      "5 proven script templates",
      "Basic teleprompter view",
      "Community support"
    ],
    cta: "Start Free",
    popular: false,
    color: "from-gray-500 to-gray-600"
  },
  {
    name: "Pro",
    price: "$19",
    period: "per month",
    description: "For serious content creators",
    icon: Crown,
    features: [
      "Unlimited script generations",
      "15+ professional templates",
      "Advanced teleprompter with timing",
      "Shot list generator",
      "Script analytics & optimization",
      "Export to multiple formats",
      "Priority support"
    ],
    cta: "Start Pro Trial",
    popular: true,
    color: "from-blue-500 to-cyan-600"
  },
  {
    name: "Agency",
    price: "$49",
    period: "per month",
    description: "For teams and agencies",
    icon: Rocket,
    features: [
      "Everything in Pro",
      "Team collaboration workspace",
      "White-label script exports",
      "API access",
      "Custom template creation",
      "Dedicated account manager",
      "Advanced analytics dashboard"
    ],
    cta: "Contact Sales",
    popular: false,
    color: "from-cyan-500 to-blue-600"
  }
]

export default function PricingSection() {
  return (
    <section id="pricing" className="relative z-10 px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Choose the plan that fits your content creation needs. Start free, upgrade anytime.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`
                relative glass rounded-2xl p-8 transition-all duration-300 hover:scale-105
                ${plan.popular ? 'ring-2 ring-pink-400 ring-opacity-50' : ''}
              `}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-2 rounded-full text-white text-sm font-medium">
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${plan.color} mb-4`}>
                  <plan.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-300 mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-gray-400 ml-2">/{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start space-x-3">
                    <Check className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`
                  w-full py-3 px-6 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105
                  ${plan.popular 
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white' 
                    : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                  }
                `}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Money Back Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center space-x-2 bg-green-500/20 px-6 py-3 rounded-full">
            <Check className="h-5 w-5 text-green-400" />
            <span className="text-green-300 font-medium">30-day money-back guarantee</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}