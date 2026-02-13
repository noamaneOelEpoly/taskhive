import { ClipboardList, Columns3, Rocket } from 'lucide-react'

const steps = [
  {
    icon: ClipboardList,
    step: '01',
    title: 'Create Your Board',
    description: 'Set up a new board in seconds. Define your columns and invite your team — no complex configuration needed.',
  },
  {
    icon: Columns3,
    step: '02',
    title: 'Organize & Collaborate',
    description: 'Add tasks, assign teammates, set labels and deadlines. Drag cards between columns as work progresses.',
  },
  {
    icon: Rocket,
    step: '03',
    title: 'Ship & Celebrate',
    description: "Watch tasks flow from To Do to Done. Track your team's velocity and celebrate every shipped feature. 🎉",
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-500 font-semibold text-sm uppercase tracking-wider">How It Works</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
            Simple as{' '}
            <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">1-2-3</span>
          </h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            Get started in minutes, not hours. TaskHive is designed to get out of your way and let you focus on what matters.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-24 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200" />

          {steps.map((step) => (
            <div key={step.step} className="relative text-center group">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl border-2 border-amber-200 mb-6 group-hover:scale-110 group-hover:border-amber-400 transition-all duration-300 relative z-10">
                <step.icon className="w-8 h-8 text-amber-600" />
                <span className="absolute -top-2 -right-2 w-7 h-7 bg-gradient-to-br from-amber-400 to-amber-500 rounded-full text-white text-xs font-bold flex items-center justify-center shadow-md">
                  {step.step}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
