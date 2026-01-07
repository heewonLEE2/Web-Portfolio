const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to bottom right, var(--color-deep-dark), var(--color-dark-navy), var(--color-midnight-blue))'
        }}
      />

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl animate-pulse"
          style={{ backgroundColor: 'rgba(0, 217, 255, 0.2)' }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl animate-pulse"
          style={{
            backgroundColor: 'rgba(157, 78, 221, 0.2)',
            animationDelay: '1000ms'
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div className="space-y-6">
          {/* Greeting */}
          <p
            className="text-lg md:text-xl font-medium tracking-wide"
            style={{ color: 'var(--color-light-gray)' }}
          >
            안녕하세요 👋
          </p>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight">
            <span className="block" style={{ color: 'var(--color-pure-white)' }}>저는</span>
            <span className="block text-gradient mt-2">
              개발자 희원
            </span>
            <span className="block mt-2" style={{ color: 'var(--color-pure-white)' }}>입니다</span>
          </h1>

          {/* Description */}
          <p
            className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
            style={{ color: 'var(--color-light-gray)' }}
          >
            혁신적인 웹 경험을 만드는 풀스택 개발자입니다.
            <br />
            기술과 디자인의 완벽한 조화를 추구합니다.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <button
              className="px-8 py-4 rounded-lg font-semibold text-white hover:scale-105 transition-transform duration-300 shadow-lg"
              style={{
                background: 'linear-gradient(to right, var(--color-cyber-blue), var(--color-neon-purple))',
              }}
            >
              프로젝트 보기
            </button>
            <button
              className="px-8 py-4 border-2 rounded-lg font-semibold text-white hover:scale-105 transition-all duration-300 backdrop-blur-sm"
              style={{
                borderColor: 'rgba(184, 197, 214, 0.3)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-cyber-blue)';
                e.currentTarget.style.backgroundColor = 'rgba(0, 217, 255, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(184, 197, 214, 0.3)';
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              연락하기
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="flex flex-col items-center gap-2 animate-bounce">
            <span className="text-sm" style={{ color: 'var(--color-light-gray)' }}>스크롤</span>
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              style={{ color: 'var(--color-cyber-blue)' }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
