import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Flag, AlertTriangle, BookOpen, Calendar,
  Clock, Tag, ChevronRight, ShieldAlert,
} from 'lucide-react'
import { BLOG_POSTS, ALL_CATEGORIES, formatDate } from '../data/blogPosts'
import type { PostCategory, BlogPost } from '../data/blogPosts'
import BlogModal from './BlogModal'
import CertFrFeed from './CertFrFeed'
import { useL, useLang } from '../i18n/useL'

const CATEGORY_ACCENT: Record<string, string> = {
  CVE:     '#F43F5E',
  CTF:     '#6366F1',
  Tools:   '#10B981',
  Notes:   '#F59E0B',
  Writeup: '#818CF8',
}

const CATEGORY_CLASSES: Record<string, string> = {
  CVE:     'text-rose-400    border-rose-500/40    bg-rose-500/5',
  CTF:     'text-indigo-300  border-indigo-500/40  bg-indigo-500/5',
  Tools:   'text-emerald-400 border-emerald-500/40 bg-emerald-500/5',
  Notes:   'text-amber-300   border-amber-500/40   bg-amber-500/5',
  Writeup: 'text-indigo-300  border-indigo-500/40  bg-indigo-500/5',
}

const DIFFICULTY_CLASSES: Record<string, string> = {
  Easy:   'text-emerald-400 border-emerald-500/40',
  Medium: 'text-amber-300   border-amber-500/40',
  Hard:   'text-rose-400    border-rose-500/40',
  Insane: 'text-indigo-300  border-indigo-500/40',
}

const container = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.07 } },
}
const cardVariant = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
}

//  Blog card ─
const BlogCard = ({ post, onClick }: { post: BlogPost; onClick: () => void }) => {
  const accent = CATEGORY_ACCENT[post.category] ?? '#6366F1'
  const l = useL()
  const lang = useLang()

  return (
    <motion.article
      variants={cardVariant}
      layout
      whileHover={{ y: -3 }}
      transition={{ duration: 0.18 }}
      onClick={onClick}
      className="group cursor-pointer flex flex-col bg-[#0D1117] border border-gray-800/80 hover:border-gray-600 transition-all duration-200 overflow-hidden"
    >
      {/* Cover */}
      <div
        className="relative w-full h-32 shrink-0 overflow-hidden"
        style={{ background: post.coverGradient ?? `linear-gradient(135deg, ${accent}15 0%, ${accent}05 100%)` }}
      >
        <div
          className="absolute top-1/2 left-1/4 w-24 h-24 rounded-full blur-3xl opacity-15 pointer-events-none"
          style={{ background: accent }}
        />

        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 border text-[10px] font-semibold ${CATEGORY_CLASSES[post.category]}`}>
            {post.category === 'CVE' && <AlertTriangle className="w-2.5 h-2.5" />}
            {post.category === 'CTF' && <Flag className="w-2.5 h-2.5" />}
            {!['CVE','CTF'].includes(post.category) && <BookOpen className="w-2.5 h-2.5" />}
            {post.category}
          </span>
        </div>

        {/* CVSS badge for CVE posts */}
        {post.cvssScore && (
          <div className="absolute top-3 right-3">
            <span
              className="text-[10px] font-semibold px-2 py-0.5 border tabular-nums"
              style={{
                color: post.cvssScore >= 9 ? '#F43F5E' : post.cvssScore >= 7 ? '#FB923C' : '#F59E0B',
                borderColor: post.cvssScore >= 9 ? 'rgba(244,63,94,0.4)' : post.cvssScore >= 7 ? 'rgba(251,146,60,0.4)' : 'rgba(245,158,11,0.4)',
                background: post.cvssScore >= 9 ? 'rgba(244,63,94,0.08)' : 'rgba(251,146,60,0.08)',
              }}
            >
              CVSS {post.cvssScore.toFixed(1)}
            </span>
          </div>
        )}

        {/* Exploited in wild badge */}
        {post.exploitedInWild && (
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-rose-500/10 border border-rose-500/30 px-2 py-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
            <span className="text-[9px] text-rose-400 font-semibold tracking-widest uppercase">
              {l({ fr: 'Exploité activement', en: 'Exploited in the wild' })}
            </span>
          </div>
        )}

        {/* CVE ID or platform */}
        {post.cveId && !post.exploitedInWild && (
          <div className="absolute bottom-3 left-3 text-[10px] text-rose-400/70 tabular-nums">{post.cveId}</div>
        )}
        {post.platform && (
          <div className="absolute bottom-3 left-3 text-[10px] text-gray-500">{post.platform}</div>
        )}

        {/* Big icon faded */}
        <div className="absolute bottom-2 right-3 opacity-10 group-hover:opacity-20 transition-opacity">
          {post.category === 'CVE'
            ? <ShieldAlert className="w-12 h-12" style={{ color: accent }} />
            : post.category === 'CTF'
            ? <Flag className="w-12 h-12" style={{ color: accent }} />
            : <BookOpen className="w-12 h-12" style={{ color: accent }} />}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="font-inter font-semibold text-[0.95rem] text-white group-hover:text-indigo-300 transition-colors duration-200 leading-snug mb-2 line-clamp-2">
          {l(post.title)}
        </h3>

        <p className="text-gray-500 text-xs leading-relaxed line-clamp-2 flex-1 mb-3">
          {l(post.excerpt)}
        </p>

        {/* Meta */}
        <div className="flex flex-wrap items-center justify-between gap-2 mt-auto">
          <div className="flex items-center gap-3 text-[11px] text-gray-600">
            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{formatDate(post.date, lang)}</span>
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime} {l({ fr: 'min de lecture', en: 'min read' })}</span>
          </div>
          {post.difficulty && (
            <span className={`border px-2 py-0.5 text-[10px] ${DIFFICULTY_CLASSES[post.difficulty]}`}>
              {post.difficulty}
            </span>
          )}
        </div>

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-gray-800/60">
            {post.tags.slice(0, 5).map(tag => (
              <span key={tag} className="inline-flex items-center gap-1 px-1.5 py-0.5 border border-gray-800 text-[10px] text-gray-500">
                <Tag className="w-2 h-2" /> {tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center gap-1 mt-3 text-[11px] text-gray-500 group-hover:text-indigo-300 transition-colors duration-200">
          <span>{l({ fr: 'Lire l’article', en: 'Read article' })}</span>
          <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
        </div>
      </div>
    </motion.article>
  )
}

//  Main section
const Blog = () => {
  const [filter, setFilter]         = useState<PostCategory | 'ALL'>('ALL')
  const [activePost, setActivePost] = useState<BlogPost | null>(null)
  const l = useL()

  const visible     = filter === 'ALL' ? BLOG_POSTS : BLOG_POSTS.filter(p => p.category === filter)
  const allFilters: Array<PostCategory | 'ALL'> = ['ALL', ...ALL_CATEGORIES]
  const filterLabel = (f: PostCategory | 'ALL') => (f === 'ALL' ? l({ fr: 'Tous', en: 'All' }) : f)

  return (
    <>
      <section id="blog" className="relative px-8 md:px-14 py-20 bg-[#0D1117]">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />

        <div className="relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-10"
          >
            <p className="text-[11px] text-indigo-400 tracking-[0.2em] uppercase mb-3 font-medium">
              {l({ fr: 'Blog & veille', en: 'Blog & watch' })}
            </p>
            <h2 className="font-inter font-black text-white leading-none tracking-tight" style={{ fontSize: 'clamp(32px, 5vw, 60px)' }}>
              {l({ fr: 'Blog & write-ups', en: 'Blog & write-ups' })}
            </h2>
            <p className="text-gray-500 mt-3 text-sm max-w-md">
              {l({ fr: 'Analyses de CVE, write-ups CTF et notes techniques.', en: 'CVE analyses, CTF write-ups and technical notes.' })}
            </p>
          </motion.div>

          {/* Filter tabs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex flex-wrap gap-2 mb-10"
          >
            {allFilters.map(f => {
              const count = f === 'ALL' ? BLOG_POSTS.length : BLOG_POSTS.filter(p => p.category === f).length
              return (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3.5 py-1.5 text-xs border transition-all duration-200 ${
                    filter === f
                      ? 'border-indigo-500/50 text-indigo-300 bg-indigo-500/10'
                      : 'border-gray-800 text-gray-500 hover:border-gray-700 hover:text-gray-300'
                  }`}
                >
                  {filterLabel(f)}
                  {count > 0 && (
                    <span className={`ml-1.5 text-[10px] ${filter === f ? 'text-indigo-300/70' : 'text-gray-600'}`}>
                      ({count})
                    </span>
                  )}
                </button>
              )
            })}
          </motion.div>

          {/* Cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {visible.length === 0 ? (
                <motion.div variants={cardVariant} className="col-span-full py-24 text-center">
                  <BookOpen className="w-10 h-10 text-gray-800 mx-auto mb-3" />
                  <p className="text-sm text-gray-600">{l({ fr: 'Aucun article dans cette catégorie.', en: 'No article in this category.' })}</p>
                </motion.div>
              ) : (
                visible.map(post => (
                  <BlogCard key={post.id} post={post} onClick={() => setActivePost(post)} />
                ))
              )}
            </motion.div>
          </AnimatePresence>

          <CertFrFeed />

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center justify-between gap-4 p-4 border border-gray-800/60 bg-[#0A0C10] text-xs"
          >
            <div className="text-gray-500">
              {BLOG_POSTS.length} {l({ fr: 'articles publiés', en: 'articles published' })}
            </div>
            <div className="flex flex-wrap gap-3">
              {ALL_CATEGORIES.map(cat => {
                const n = BLOG_POSTS.filter(p => p.category === cat).length
                return n > 0 ? (
                  <span key={cat} className={`border px-2 py-0.5 ${CATEGORY_CLASSES[cat]}`}>
                    {cat} ({n})
                  </span>
                ) : null
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <BlogModal post={activePost} onClose={() => setActivePost(null)} />
    </>
  )
}

export default Blog
