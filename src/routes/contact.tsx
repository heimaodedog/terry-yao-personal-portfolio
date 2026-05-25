import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Mail, Send, CheckCircle, Github, Linkedin, Twitter, Globe } from 'lucide-react'

export const Route = createFileRoute('/contact')({
  component: Contact,
})

const socialLinks = [
  {
    icon: Github,
    label: 'GitHub',
    handle: '@alexrivera',
    href: 'https://github.com',
    color: '#f8fafc',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    handle: 'alex-rivera-dev',
    href: 'https://linkedin.com',
    color: '#0a66c2',
  },
  {
    icon: Twitter,
    label: 'Twitter / X',
    handle: '@alexcodes',
    href: 'https://twitter.com',
    color: '#1d9bf0',
  },
  {
    icon: Globe,
    label: 'Read.cv',
    handle: 'alexrivera',
    href: 'https://read.cv',
    color: '#a855f7',
  },
]

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(val)}`)
    .join('&')
}

function InputField({
  label, id, name, type = 'text', placeholder, required,
}: {
  label: string; id: string; name: string; type?: string; placeholder: string; required?: boolean
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium mb-2"
        style={{ color: 'var(--foreground-muted)' }}
      >
        {label}
      </label>
      <input
        type={type}
        id={id}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
        style={{
          background: 'var(--surface-2)',
          border: '1px solid var(--border)',
          color: 'var(--foreground)',
        }}
        onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--primary)')}
        onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
      />
    </div>
  )
}

function Contact() {
  const [fields, setFields] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields({ ...fields, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await fetch('/contact.html', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encode({ 'form-name': 'contact', ...fields }),
    })
    setLoading(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center max-w-md mx-auto">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16,185,129,0.3)' }}
          >
            <CheckCircle className="w-10 h-10" style={{ color: '#10b981' }} />
          </div>
          <h2 className="font-display text-3xl font-bold mb-3">Message received!</h2>
          <p className="mb-8" style={{ color: 'var(--foreground-muted)' }}>
            Thanks for reaching out, {fields.name}. I'll get back to you within a day or two.
          </p>
          <button
            onClick={() => { setSubmitted(false); setFields({ name: '', email: '', subject: '', message: '' }) }}
            className="px-6 py-3 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
            style={{ background: 'var(--primary)' }}
          >
            Send Another Message
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-20 max-w-6xl mx-auto px-6">
      <div className="mb-14">
        <p
          className="text-sm font-semibold tracking-widest uppercase mb-3"
          style={{ color: 'var(--primary-light)' }}
        >
          Get In Touch
        </p>
        <h1 className="font-display text-5xl font-bold mb-4">Let's talk</h1>
        <p className="text-base max-w-xl" style={{ color: 'var(--foreground-muted)' }}>
          Have a project in mind, a question, or just want to say hello? I'd love to hear from you.
          I typically respond within 24 hours.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-12">
        {/* Form */}
        <div className="lg:col-span-3">
          <form onSubmit={handleSubmit} className="space-y-5">
            <input type="hidden" name="form-name" value="contact" />
            <p hidden>
              <label>
                Don't fill this out: <input name="bot-field" />
              </label>
            </p>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2" style={{ color: 'var(--foreground-muted)' }}>
                  Name
                </label>
                <input
                  type="text" id="name" name="name" required
                  value={fields.name} onChange={handleChange}
                  placeholder="Alex Johnson"
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-colors"
                  style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--foreground)' }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--primary)')}
                  onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2" style={{ color: 'var(--foreground-muted)' }}>
                  Email
                </label>
                <input
                  type="email" id="email" name="email" required
                  value={fields.email} onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-colors"
                  style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--foreground)' }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--primary)')}
                  onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-medium mb-2" style={{ color: 'var(--foreground-muted)' }}>
                Subject
              </label>
              <input
                type="text" id="subject" name="subject"
                value={fields.subject} onChange={handleChange}
                placeholder="Project inquiry, collaboration, etc."
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-colors"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--foreground)' }}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--primary)')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2" style={{ color: 'var(--foreground-muted)' }}>
                Message
              </label>
              <textarea
                id="message" name="message" required rows={7}
                value={fields.message} onChange={handleChange}
                placeholder="Tell me about your project or idea..."
                className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-colors resize-none"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--foreground)' }}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--primary)')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border)')}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
              style={{ background: 'var(--primary)' }}
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={15} />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-2 space-y-8">
          {/* Direct email */}
          <div
            className="p-6 rounded-2xl"
            style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
              style={{ background: 'var(--primary-dim)' }}
            >
              <Mail size={18} style={{ color: 'var(--primary-light)' }} />
            </div>
            <h3 className="font-semibold mb-1">Direct Email</h3>
            <a
              href="mailto:hello@alexrivera.dev"
              className="text-sm transition-colors hover:text-white"
              style={{ color: 'var(--foreground-muted)' }}
            >
              hello@alexrivera.dev
            </a>
            <p className="text-xs mt-2" style={{ color: 'var(--foreground-dim)' }}>
              Avg. response time: &lt;24 hours
            </p>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-semibold mb-4">Find me online</h3>
            <div className="space-y-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl transition-all hover:border-white/20 group"
                  style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: `${social.color}15`, border: `1px solid ${social.color}30` }}
                  >
                    <social.icon size={16} style={{ color: social.color }} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium">{social.label}</div>
                    <div className="text-xs truncate" style={{ color: 'var(--foreground-dim)' }}>
                      {social.handle}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Availability */}
          <div
            className="p-5 rounded-2xl"
            style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.2)' }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm font-semibold" style={{ color: '#10b981' }}>Available for work</span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--foreground-muted)' }}>
              Currently accepting new freelance projects and full-time opportunities starting Q1 2025.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
