import { createFileRoute } from '@tanstack/react-router'
import { allProjects } from 'content-collections'
import { ExternalLink, Github } from 'lucide-react'

export const Route = createFileRoute('/projects')({
  component: Projects,
})

function netlifyImgUrl(src: string, w: number, h: number) {
  return `/.netlify/images?url=${encodeURIComponent(src)}&w=${w}&h=${h}&fit=cover`
}

function Projects() {
  return (
    <div className="min-h-screen py-20 max-w-6xl mx-auto px-6">
      <div className="mb-14">
        <p
          className="text-sm font-semibold tracking-widest uppercase mb-3"
          style={{ color: 'var(--primary-light)' }}
        >
          My Work
        </p>
        <h1 className="font-display text-5xl font-bold mb-4">Projects</h1>
        <p className="text-base max-w-xl" style={{ color: 'var(--foreground-muted)' }}>
          A curated selection of projects I've built, from solo side-projects to collaborative products.
          Each one taught me something new.
        </p>
      </div>

      <div className="space-y-6">
        {allProjects.map((project, i) => (
          <div
            key={project._meta.path}
            className="rounded-2xl overflow-hidden card-hover"
            style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
          >
            <div className="grid md:grid-cols-5 gap-0">
              {/* Image */}
              {project.image && (
                <div className="md:col-span-2 aspect-video md:aspect-auto min-h-48 overflow-hidden">
                  <img
                    src={netlifyImgUrl(project.image, 600, 400)}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                </div>
              )}

              {/* Content */}
              <div className={`p-8 flex flex-col justify-between ${project.image ? 'md:col-span-3' : 'md:col-span-5'}`}>
                <div>
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h2 className="font-display text-2xl font-bold">{project.title}</h2>
                    <span
                      className="text-xs font-semibold px-2.5 py-1 rounded-full shrink-0"
                      style={{ background: 'var(--primary-dim)', color: 'var(--primary-light)' }}
                    >
                      #{String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--foreground-muted)' }}>
                    {project.description}
                  </p>
                </div>

                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-lg text-xs font-medium"
                        style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'var(--foreground-muted)' }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-white"
                        style={{ color: 'var(--foreground-muted)' }}
                      >
                        <Github size={16} />
                        Source
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-opacity hover:opacity-90"
                        style={{ background: 'var(--primary)' }}
                      >
                        <ExternalLink size={14} />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
