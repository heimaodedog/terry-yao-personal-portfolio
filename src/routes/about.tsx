import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: About,
})

const techStack = [
  'TypeScript', 'React', 'Next.js', 'TanStack', 'Node.js',
  'PostgreSQL', 'Tailwind CSS', 'Figma', 'GraphQL', 'Vite',
  'Docker', 'AWS', 'Netlify', 'Git', 'Framer Motion',
]

const values = [
  {
    emoji: '🎯',
    title: 'Intentional Design',
    desc: 'Every pixel and interaction should serve a purpose. Beauty and function are not opposites.',
  },
  {
    emoji: '⚡',
    title: 'Speed Matters',
    desc: 'Performance is a feature. I obsess over load times, rendering, and perceived speed.',
  },
  {
    emoji: '♿',
    title: 'Built for Everyone',
    desc: 'Accessibility is not an afterthought. Products should work for all people, always.',
  },
  {
    emoji: '🔍',
    title: 'Attention to Detail',
    desc: 'The small things compound. A great product is the sum of a thousand tiny right decisions.',
  },
]

function About() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-24 max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p
              className="text-sm font-semibold tracking-widest uppercase mb-4"
              style={{ color: 'var(--primary-light)' }}
            >
              About Me
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-bold leading-tight mb-6">
              Developer.<br />
              <span className="text-gradient">Designer.</span><br />
              Creator.
            </h1>
            <div className="space-y-4 text-base leading-relaxed" style={{ color: 'var(--foreground-muted)' }}>
              <p>
                Hi, I'm <strong className="text-white">Alex Rivera</strong> — a full-stack developer based in San Francisco
                with a love for crafting interfaces that feel inevitable. The kind where everything just <em>fits</em>.
              </p>
              <p>
                I started coding at 14, broke my first server at 16, and have been building obsessively ever since.
                Over the years I've shipped products used by hundreds of thousands of people across fintech, creative
                tools, and developer platforms.
              </p>
              <p>
                When I'm not at a keyboard, I'm hiking trails, shooting film photography, or hunting for the best
                espresso in the city.
              </p>
            </div>
          </div>

          {/* Photo */}
          <div className="relative">
            <div
              className="absolute inset-0 rounded-3xl blur-2xl"
              style={{ background: 'radial-gradient(circle at 50% 50%, rgba(124,58,237,0.2) 0%, transparent 70%)' }}
            />
            <div
              className="relative rounded-3xl overflow-hidden"
              style={{ border: '1px solid var(--border-2)' }}
            >
              <img
                src="/.netlify/images?url=/headshot-on-white.jpg&w=600&h=700&fit=cover"
                alt="Alex Rivera"
                className="w-full"
                style={{ background: 'var(--surface-2)' }}
              />
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(8,8,14,0.4) 0%, transparent 60%)' }}
              />
              <div className="absolute bottom-6 left-6">
                <span
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold text-white"
                  style={{ background: 'rgba(8,8,14,0.7)', backdropFilter: 'blur(8px)', border: '1px solid var(--border-2)' }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  San Francisco, CA
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20" style={{ background: 'var(--surface)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-12">
            <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: 'var(--accent)' }}>
              How I Work
            </p>
            <h2 className="font-display text-4xl font-bold">Core values</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="p-6 rounded-2xl card-hover"
                style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
              >
                <div className="text-3xl mb-4">{v.emoji}</div>
                <h3 className="font-semibold mb-2">{v.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--foreground-muted)' }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-24 max-w-6xl mx-auto px-6">
        <div className="mb-10">
          <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: 'var(--primary-light)' }}>
            Toolkit
          </p>
          <h2 className="font-display text-4xl font-bold">Technologies I love</h2>
        </div>

        <div className="flex flex-wrap gap-3">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 rounded-xl text-sm font-medium transition-all hover:border-white/20"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                color: 'var(--foreground-muted)',
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Experience timeline */}
      <section className="py-20" style={{ background: 'var(--surface)' }}>
        <div className="max-w-4xl mx-auto px-6">
          <div className="mb-12">
            <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: 'var(--accent)' }}>
              Journey
            </p>
            <h2 className="font-display text-4xl font-bold">Career timeline</h2>
          </div>

          <div className="space-y-8">
            {[
              {
                year: '2022 – Present',
                role: 'Senior Frontend Engineer',
                company: 'Veritas Labs',
                desc: 'Leading the design system team, building component libraries used across 6 product lines.',
              },
              {
                year: '2020 – 2022',
                role: 'Full-Stack Developer',
                company: 'Orbit Digital',
                desc: 'Built real-time collaboration features handling 50k concurrent users. Reduced bundle size by 60%.',
              },
              {
                year: '2018 – 2020',
                role: 'Junior Developer',
                company: 'Spark Agency',
                desc: 'Delivered 20+ client projects ranging from marketing sites to custom CMS platforms.',
              },
            ].map((item, i) => (
              <div key={i} className="relative flex gap-6">
                <div className="flex flex-col items-center">
                  <div
                    className="w-3 h-3 rounded-full mt-1.5 shrink-0"
                    style={{ background: 'var(--primary-light)', boxShadow: '0 0 0 3px rgba(168,85,247,0.2)' }}
                  />
                  {i < 2 && (
                    <div className="w-px flex-1 mt-2" style={{ background: 'var(--border)' }} />
                  )}
                </div>
                <div className="pb-8">
                  <span
                    className="text-xs font-semibold tracking-wider uppercase mb-1 block"
                    style={{ color: 'var(--foreground-dim)' }}
                  >
                    {item.year}
                  </span>
                  <h3 className="font-semibold text-lg">{item.role}</h3>
                  <p className="text-sm font-medium mb-2" style={{ color: 'var(--primary-light)' }}>
                    {item.company}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--foreground-muted)' }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
