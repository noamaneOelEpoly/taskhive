import { LayoutGrid, Users, Tags, Clock, Plug, Shield } from 'lucide-react'

const features = [
  {
    icon: LayoutGrid,
    title: 'Flexible Boards',
    description: 'Create unlimited boards with customizable columns. Drag and drop tasks effortlessly between stages.',
    color: 'from-amber-400 to-amber-500',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Invite team members, assign tasks, and keep everyone in sync with real-time updates and comments.',
    color: 'from-blue-400 to-blue-500',
  },
  {
    icon: Tags,
    title: 'Smart Labels',
    description: 'Color-coded labels for bugs, features, urgent tasks, and more. Filter and find anything instantly.',
    color: 'from-purple-400 to-purple-500',
  },
  {
    icon: Clock,
    title: 'Deadlines & Reminders',
    description: "Set due dates, get notified before deadlines, and never miss a delivery. We've got your back.",
    color: 'from-green-400 to-green-500',
  },
  {
    icon: Plug,
    title: 'Integrations',
    description: 'Connect with Slack, GitHub, Figma, and 50+ tools. Your workflow, your way.',
    color: 'from-pink-400 to-pink-500',
  },
  {
    icon: Shield,
    title: 'Secure & Private',
    description: 'Enterprise-grade encryption, SSO support, and granular permissions. Your data stays yours.',
    color: 'from-indigo-400 to-indigo-500',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-24 bg-gradient-to-b from-white to-amber-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-500 font-semibold text-sm uppercase tracking-wider">Features</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
            Everything you need to{' '}
            <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              ship faster
            </span>
          </h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            TaskHive combines powerful project management with a delightfully simple interface.
            No steep learning curves — just pure productivity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-amber-200 hover:shadow-xl hover:shadow-amber-100/50 transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
