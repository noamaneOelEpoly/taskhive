import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Product Manager @ Vercel',
    avatar: '👩‍💻',
    text: "TaskHive completely transformed how our team manages sprints. The drag-and-drop is buttery smooth and the board feels genuinely fun to use. We've cut our planning time by 40%.",
    stars: 5,
  },
  {
    name: 'Marcus Johnson',
    role: 'CTO @ StartupHQ',
    avatar: '👨‍💼',
    text: "We switched from Jira and haven't looked back. TaskHive is simple where it needs to be and powerful where it counts. The integrations with GitHub are seamless.",
    stars: 5,
  },
  {
    name: 'Amelia Rivera',
    role: 'Freelance Designer',
    avatar: '👩‍🎨',
    text: "As a freelancer managing multiple clients, TaskHive is a lifesaver. I love the labels system and how clean the interface is. It doesn't feel like another bloated tool.",
    stars: 5,
  },
  {
    name: 'David Park',
    role: 'Engineering Lead @ Stripe',
    avatar: '🧑‍💻',
    text: "The best Kanban tool I've used. Period. The team collaboration features are exactly right — not too much, not too little. Perfect balance.",
    stars: 5,
  },
  {
    name: 'Elena Müller',
    role: 'Project Manager @ BMW',
    avatar: '👩‍💻',
    text: "We rolled out TaskHive across 3 departments. The onboarding was painless and everyone adapted within a day. Enterprise features are top-notch.",
    stars: 5,
  },
  {
    name: 'James Liu',
    role: 'Indie Developer',
    avatar: '🧑‍🔧',
    text: "Finally, a project management tool that respects my time. Clean UI, fast, and the free tier is genuinely generous. TaskHive just gets it. 🐝",
    stars: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-500 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-gray-900">
            Loved by teams{' '}
            <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              everywhere
            </span>
          </h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            Don't just take our word for it — here's what our users have to say.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-amber-200 hover:shadow-lg hover:shadow-amber-100/30 transition-all duration-300"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, si) => (
                  <Star key={si} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-50 rounded-full flex items-center justify-center text-lg">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">{t.name}</div>
                  <div className="text-xs text-gray-400">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
