import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { X, ZoomIn } from 'lucide-react'

export const Route = createFileRoute('/gallery')({
  component: Gallery,
})

type GalleryItem = {
  id: string
  src: string
  alt: string
  category: string
  span?: 'wide' | 'tall' | 'normal'
}

const items: GalleryItem[] = [
  {
    id: '1',
    src: 'https://images.unsplash.com/photo-1486325212027-8081e485255e',
    alt: 'Minimalist architecture with geometric lines',
    category: 'Architecture',
    span: 'wide',
  },
  {
    id: '2',
    src: 'https://images.unsplash.com/photo-1518770660439-4636190af475',
    alt: 'Circuit board macro photography',
    category: 'Technology',
  },
  {
    id: '3',
    src: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6',
    alt: 'Developer workspace with code on screen',
    category: 'Technology',
  },
  {
    id: '4',
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4',
    alt: 'Mountain landscape at golden hour',
    category: 'Nature',
    span: 'tall',
  },
  {
    id: '5',
    src: 'https://images.unsplash.com/photo-1561070791-2526d30994b5',
    alt: 'Abstract digital art composition',
    category: 'Design',
  },
  {
    id: '6',
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64',
    alt: 'Coffee and notebook on wooden desk',
    category: 'Workspace',
  },
  {
    id: '7',
    src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac',
    alt: 'Urban night cityscape with lights',
    category: 'Architecture',
    span: 'wide',
  },
  {
    id: '8',
    src: 'https://images.unsplash.com/photo-1551650975-87deedd944c3',
    alt: 'Mobile UI design on phone screen',
    category: 'Design',
  },
  {
    id: '9',
    src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
    alt: 'Laptop with code in a coffee shop',
    category: 'Technology',
  },
  {
    id: '10',
    src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c',
    alt: 'Team brainstorming at a whiteboard',
    category: 'Workspace',
  },
  {
    id: '11',
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
    alt: 'Portrait photography with soft light',
    category: 'Portrait',
  },
  {
    id: '12',
    src: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c',
    alt: 'Aerial view of green forest',
    category: 'Nature',
  },
]

const categories = ['All', ...Array.from(new Set(items.map((i) => i.category)))]

function netlifyImgUrl(src: string, w: number, h: number) {
  return `/.netlify/images?url=${encodeURIComponent(src)}&w=${w}&h=${h}&fit=cover`
}

function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null)

  const filtered = activeCategory === 'All'
    ? items
    : items.filter((i) => i.category === activeCategory)

  return (
    <div className="min-h-screen py-20 max-w-7xl mx-auto px-6">
      {/* Header */}
      <div className="mb-12">
        <p
          className="text-sm font-semibold tracking-widest uppercase mb-3"
          style={{ color: 'var(--primary-light)' }}
        >
          Visual Work
        </p>
        <h1 className="font-display text-5xl font-bold mb-4">Gallery</h1>
        <p className="text-base max-w-xl" style={{ color: 'var(--foreground-muted)' }}>
          A curated collection of photography, design work, and visual inspiration. All images are
          served through Netlify Image CDN for optimal performance.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className="px-4 py-2 rounded-xl text-sm font-medium transition-all"
            style={
              activeCategory === cat
                ? { background: 'var(--primary)', color: '#fff' }
                : { background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--foreground-muted)' }
            }
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]"
        style={{ gridAutoRows: '200px' }}
      >
        {filtered.map((item) => (
          <div
            key={item.id}
            className="relative overflow-hidden rounded-2xl cursor-pointer group"
            style={{
              gridColumn: item.span === 'wide' ? 'span 2' : 'span 1',
              gridRow: item.span === 'tall' ? 'span 2' : 'span 1',
              border: '1px solid var(--border)',
            }}
            onClick={() => setLightbox(item)}
          >
            <img
              src={netlifyImgUrl(
                item.src,
                item.span === 'wide' ? 800 : 400,
                item.span === 'tall' ? 800 : 400,
              )}
              alt={item.alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            {/* Overlay */}
            <div
              className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: 'linear-gradient(to top, rgba(8,8,14,0.85) 0%, transparent 60%)' }}
            >
              <span
                className="text-xs font-semibold tracking-widest uppercase mb-1"
                style={{ color: 'var(--primary-light)' }}
              >
                {item.category}
              </span>
              <p className="text-sm font-medium text-white line-clamp-1">{item.alt}</p>
            </div>
            {/* Zoom icon */}
            <div
              className="absolute top-3 right-3 w-8 h-8 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: 'rgba(8,8,14,0.7)', backdropFilter: 'blur(4px)' }}
            >
              <ZoomIn size={14} className="text-white" />
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-12"
          style={{ background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(8px)' }}
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center text-white transition-colors"
            style={{ background: 'var(--surface-2)', border: '1px solid var(--border-2)' }}
            onClick={() => setLightbox(null)}
            aria-label="Close lightbox"
          >
            <X size={18} />
          </button>

          <div
            className="relative max-w-4xl w-full rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={netlifyImgUrl(lightbox.src, 1200, 800)}
              alt={lightbox.alt}
              className="w-full"
            />
            <div
              className="px-6 py-4"
              style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)' }}
            >
              <span
                className="text-xs font-semibold tracking-widest uppercase"
                style={{ color: 'var(--primary-light)' }}
              >
                {lightbox.category}
              </span>
              <p className="text-sm mt-1" style={{ color: 'var(--foreground-muted)' }}>
                {lightbox.alt}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
