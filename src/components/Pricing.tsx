import { Check } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    emoji: '🌱',
    price: 'Free',
    period: 'forever',
    description: 'Perfect for personal projects and small teams getting started.',
    features: [
      'Up to 3 boards',
      '5 team members',
      'Basic labels & filters',
      'Email notifications',
      '500MB file storage',
      'Community support',
    ],
    cta: 'Get Started Free',
    popular: false,
  },
  {
    name: 'Pro',
    emoji: '🐝',
    price: '$12',
    period: '/user/month',
    description: 'For growing teams that need more power and flexibility.',
    features: [
      'Unlimited boards',
      'Unlimited members',
      'Custom labels & fields',
      'Advanced automations',
      'Priority support',
      '10GB file storage',
      'Integrations (Slack, GitHub)',
      'Timeline & calendar views',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    emoji: '🏢',
    price: '$39',
    period: '/user/month',
    description: 'For large organizations with advanced security needs.',
    features: [
      'Everything in Pro',
      'SSO & SAML',
      'Advanced permissions',
      'Audit logs',
      'Dedicated account manager',
      '100GB file storage',
      'Custom integrations',
      'SLA guarantee',
      'On-premise option',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-amber-50/30 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-500 font-semibold text-sm uppercase tracking-wider">Pricing</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
            Plans that{' '}
            <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              scale with you
            </span>
          </h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            Start free, upgrade when you're ready. No hidden fees, no surprises.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-white rounded-2xl p-6 border-2 transition-all duration-300 hover:-translate-y-1 ${
                plan.popular
                  ? 'border-amber-400 shadow-xl shadow-amber-200/30'
                  : 'border-gray-100 hover:border-amber-200 hover:shadow-lg'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-400 to-amber-500 text-white text-xs font-semibold px-4 py-1 rounded-full shadow-md">
                  Most Popular 🔥
                </div>
              )}

              <div className="text-center mb-6">
                <span className="text-3xl">{plan.emoji}</span>
                <h3 className="mt-2 text-xl font-bold text-gray-900">{plan.name}</h3>
                <div className="mt-3 flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-extrabold text-gray-900">{plan.price}</span>
                  <span className="text-sm text-gray-400">{plan.period}</span>
                </div>
                <p className="mt-3 text-sm text-gray-500">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-2.5 rounded-full text-sm font-semibold transition-all duration-200 active:scale-95 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-white shadow-md hover:shadow-lg'
                    : 'bg-gray-50 hover:bg-amber-50 text-gray-700 hover:text-amber-700 border border-gray-200 hover:border-amber-300'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
