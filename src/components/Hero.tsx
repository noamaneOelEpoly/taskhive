import { ArrowRight, Sparkles } from 'lucide-react'

interface HeroProps {
  onTryDemo: () => void
}

export default function Hero({ onTryDemo }: HeroProps) {
  return (
    <section className="relative pt-24 pb-20 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-200/30 rounded-full blur-3xl animate-pulse-gentle" />
        <div className="absolute top-40 right-10 w-96 h-96 bg-amber-100/40 rounded-full blur-3xl animate-pulse-gentle" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-amber-50/50 rounded-full blur-3xl" />
        {/* Hexagon pattern */}
        <div className="absolute top-32 right-20 w-16 h-16 opacity-10 animate-hexagon-spin">
          <svg viewBox="0 0 100 100"><polygon points="50,5 93.3,27.5 93.3,72.5 50,95 6.7,72.5 6.7,27.5" fill="currentColor" className="text-amber-500" /></svg>
        </div>
        <div className="absolute bottom-40 left-20 w-12 h-12 opacity-10 animate-hexagon-spin" style={{ animationDirection: 'reverse' }}>
          <svg viewBox="0 0 100 100"><polygon points="50,5 93.3,27.5 93.3,72.5 50,95 6.7,72.5 6.7,27.5" fill="currentColor" className="text-amber-500" /></svg>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5 mb-8 animate-fade-in-up">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span className="text-sm font-medium text-amber-700">Now in Public Beta — Free to try!</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            The{' '}
            <span className="bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 bg-clip-text text-transparent">
              sweetest
            </span>{' '}
            way to manage
            <br />
            your projects
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Organize tasks, collaborate with your team, and deliver projects on time — 
            all with a Kanban board that feels as smooth as honey. 🍯
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <button
              onClick={onTryDemo}
              className="group bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-white px-8 py-3.5 rounded-full text-base font-semibold shadow-lg hover:shadow-xl hover:shadow-amber-300/30 transition-all duration-200 active:scale-95 flex items-center gap-2"
            >
              Try the Live Demo
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="#features"
              className="text-gray-600 hover:text-amber-600 px-8 py-3.5 rounded-full text-base font-medium border border-gray-200 hover:border-amber-300 transition-all duration-200"
            >
              Learn More
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-amber-600">10K+</div>
              <div className="text-sm text-gray-400 mt-1">Active Users</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-amber-600">50K+</div>
              <div className="text-sm text-gray-400 mt-1">Tasks Managed</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-amber-600">99.9%</div>
              <div className="text-sm text-gray-400 mt-1">Uptime</div>
            </div>
          </div>
        </div>

        {/* Preview Card */}
        <div className="mt-16 max-w-5xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          <div className="bg-white rounded-2xl shadow-2xl shadow-amber-200/30 border border-amber-100/50 p-4 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-amber-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <span className="ml-2 text-xs text-gray-400 font-mono">taskhive.app/board/my-project</span>
            </div>
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {/* Preview columns */}
              {[
                { title: '📋 To Do', count: 4, color: 'bg-gray-50' },
                { title: '🔄 In Progress', count: 2, color: 'bg-amber-50' },
                { title: '✅ Done', count: 3, color: 'bg-green-50' },
              ].map((col) => (
                <div key={col.title} className={`${col.color} rounded-xl p-3`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs sm:text-sm font-semibold text-gray-700">{col.title}</span>
                    <span className="text-xs bg-white rounded-full px-2 py-0.5 text-gray-400">{col.count}</span>
                  </div>
                  {Array.from({ length: col.count }).map((_, i) => (
                    <div
                      key={i}
                      className="bg-white rounded-lg p-2.5 mb-2 shadow-sm border border-gray-100 hover:shadow-md hover:border-amber-200 transition-all duration-200"
                    >
                      <div className="h-2 bg-gray-200 rounded-full w-3/4 mb-2" />
                      <div className="h-1.5 bg-gray-100 rounded-full w-1/2" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
