import { createFileRoute, Link } from '@tanstack/react-router'
import { allProjects } from 'content-collections'
import { ArrowRight, Code2, Layers, Zap, Github, ExternalLink } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home,
})

const stats = [
  { value: '5+', label: 'Years Experience' },
  { value: '40+', label: 'Projects Shipped' },
  { value: '12+', label: 'Happy Clients' },
  { value: '3', label: 'Open Source Libs' },
]

const skills = [
  { icon: Code2, title: 'Frontend Engineering', desc: 'React, TypeScript, TailwindCSS, Next.js, TanStack' },
  { icon: Layers, title: 'Full-Stack Development', desc: 'Node.js, PostgreSQL, REST & GraphQL APIs, serverless' },
  { icon: Zap, title: 'Performance & UX', desc: 'Core Web Vitals, accessibility, animation, design systems' },
]

function NettlifyImg({ src, w, h, fit = 'cover', alt, className }: {
  src: string; w: number; h?: number; fit?: string; alt: string; className?: string
}) {
  const params = new URLSearchParams({ url: src, w: String(w), ...(h ? { h: String(h) } : {}), fit })
  return <img src={`/.netlify/images?${params}`} alt={alt} className={className} loading="lazy" />
}

export default function Home() {
  const featuredProjects = allProjects.slice(0, 3)

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-grid">
        {/* Glow orbs */}
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.1) 0%, transparent 70%)' }}
        />

        <div className="max-w-6xl mx-auto px-6 py-24 relative z-10">
          <div className="max-w-3xl">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-8"
              style={{ background: 'var(--primary-dim)', color: 'var(--primary-light)', border: '1px solid rgba(124,58,237,0.3)' }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Available for freelance work
            </div>

            <h1 className="font-display text-6xl md:text-7xl lg:text-8xl font-bold leading-none mb-6 tracking-tight">
              <span className="block" style={{ color: 'var(--foreground)' }}>Crafting</span>
              <span className="block text-gradient">digital</span>
              <span className="block" style={{ color: 'var(--foreground)' }}>experiences.</span>
            </h1>

            <p className="text-lg md:text-xl leading-relaxed mb-10 max-w-xl" style={{ color: 'var(--foreground-muted)' }}>
              I'm <strong className="text-white font-semibold">Alex Rivera</strong>, a full-stack developer obsessed with
              building products that are both technically excellent and a joy to use.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition-all hover:opacity-90"
                style={{ background: 'var(--primary)' }}
              >
                View My Work
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all hover:border-white/30"
                style={{ color: 'var(--foreground-muted)', border: '1px solid var(--border-2)' }}
              >
                Get In Touch
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{ color: 'var(--foreground-dim)' }}
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-10" style={{ background: 'linear-gradient(to bottom, var(--border-2), transparent)' }} />
        </div>
      </section>

      {/* Stats */}
      <section className="py-16" style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-4xl font-bold text-gradient mb-1">{stat.value}</div>
                <div className="text-sm" style={{ color: 'var(--foreground-dim)' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-24 max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: 'var(--primary-light)' }}>
            What I Do
          </p>
          <h2 className="font-display text-4xl font-bold" style={{ color: 'var(--foreground)' }}>
            Building at every layer
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.title}
              className="p-6 rounded-2xl card-hover"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ background: 'var(--primary-dim)' }}
              >
                <skill.icon size={22} style={{ color: 'var(--primary-light)' }} />
              </div>
              <h3 className="font-semibold text-lg mb-2">{skill.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--foreground-muted)' }}>{skill.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24" style={{ background: 'var(--surface)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: 'var(--accent)' }}>
                Selected Work
              </p>
              <h2 className="font-display text-4xl font-bold">Featured projects</h2>
            </div>
            <Link
              to="/projects"
              className="hidden md:inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-white"
              style={{ color: 'var(--foreground-muted)' }}
            >
              All projects <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <div
                key={project._meta.path}
                className="rounded-2xl overflow-hidden card-hover"
                style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
              >
                {project.image && (
                  <div className="aspect-video overflow-hidden">
                    <NettlifyImg
                      src={project.image}
                      w={600}
                      h={338}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                )}
                <div className="p-5">
                  <h3 className="font-semibold text-lg mb-2">{project.title}</h3>
                  <p className="text-sm mb-4 line-clamp-2" style={{ color: 'var(--foreground-muted)' }}>
                    {project.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md text-xs font-medium"
                          style={{ background: 'var(--primary-dim)', color: 'var(--primary-light)' }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer"
                          style={{ color: 'var(--foreground-dim)' }}
                          className="hover:text-white transition-colors"
                        >
                          <Github size={15} />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                          style={{ color: 'var(--foreground-dim)' }}
                          className="hover:text-white transition-colors"
                        >
                          <ExternalLink size={15} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium"
              style={{ color: 'var(--primary-light)' }}
            >
              View all projects <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 max-w-6xl mx-auto px-6 text-center">
        <h2 className="font-display text-5xl font-bold mb-6">
          Ready to build <span className="text-gradient">something great</span>?
        </h2>
        <p className="text-lg mb-10 max-w-lg mx-auto" style={{ color: 'var(--foreground-muted)' }}>
          Whether you have a project in mind or just want to connect, my inbox is always open.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white text-lg transition-all hover:opacity-90"
          style={{ background: 'linear-gradient(135deg, var(--primary) 0%, #a855f7 100%)' }}
        >
          Start a Conversation
          <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  )
}
