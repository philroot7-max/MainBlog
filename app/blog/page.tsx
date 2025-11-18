'use client'

import { useMemo, useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import { Search, Filter } from 'lucide-react'
import BlogCard from '../components/BlogCard'

const blogPosts = [
  {
    id: '1',
    title: 'Kenya Ranks #3 in African Cybersecurity Threats',
    excerpt: 'Recent data shows Kenya has experienced a 201% surge in cyber threats in 2024, making it critical for businesses to strengthen their security posture...',
    category: 'News',
    date: '2025-01-15T09:30:00Z',
    readTime: '5 min',
  },
  {
    id: '2',
    title: 'How to Protect Your Startup from Ransomware',
    excerpt: 'Practical steps Kenyan businesses can take to avoid falling victim to ransomware attacks that are targeting SMEs in East Africa...',
    category: 'Tutorial',
    date: '2025-02-12T10:10:00Z',
    readTime: '8 min',
  },
  {
    id: '3',
    title: 'CTF Writeup: Kenyan Banking System Penetration Test',
    excerpt: 'Deep dive into how we identified and exploited vulnerabilities in a local banking system, with step-by-step analysis and remediation advice...',
    category: 'CTF Writeup',
    date: '2025-03-10T14:45:00Z',
    readTime: '12 min',
  },
  {
    id: '4',
    title: 'M-Pesa Security: What You Need to Know',
    excerpt: 'Understanding the security measures behind Kenya\'s most popular mobile money platform and how to protect yourself from fraud...',
    category: 'Security',
    date: '2025-04-08T11:20:00Z',
    readTime: '6 min',
  },
  {
    id: '5',
    title: 'The Rise of AI-Powered Cyber Attacks in Kenya',
    excerpt: 'How artificial intelligence is being used by threat actors to launch sophisticated attacks on Kenyan organizations...',
    category: 'Analysis',
    date: '2025-05-05T16:05:00Z',
    readTime: '10 min',
  },
  {
    id: '6',
    title: 'Kenya Data Protection Act: A Complete Guide',
    excerpt: 'Everything you need to know about Kenya\'s Data Protection Act and how it affects businesses in the country...',
    category: 'Legal',
    date: '2025-06-03T08:15:00Z',
    readTime: '15 min',
  },
  // Added related Kenya-focused tech/cyber articles
  {
    id: '7',
    title: 'Inside Kenya’s SIM Swap Fraud: How to Stay Safe',
    excerpt: 'A practical guide to SIM swap tactics in Kenya, how attackers hijack numbers, and what you can do to prevent it.',
    category: 'Security',
    date: '2025-07-18T13:40:00Z',
    readTime: '7 min',
  },
  {
    id: '8',
    title: 'Bug Bounty in Kenya: Getting Started the Right Way',
    excerpt: 'Where to practice, how to report responsibly, and how Kenyan hunters are earning with ethics.',
    category: 'Tutorial',
    date: '2025-08-14T09:05:00Z',
    readTime: '9 min',
  },
  {
    id: '9',
    title: 'SOC on a Budget: Blueprint for Kenyan SMEs',
    excerpt: 'Build visibility, detection, and response without breaking the bank—tools, process, and playbooks.',
    category: 'Analysis',
    date: '2025-09-11T17:25:00Z',
    readTime: '8 min',
  },
  {
    id: '10',
    title: 'CTF Writeup: Nairobi Smart Parking Vulnerabilities',
    excerpt: 'A CTF-style exploration of common misconfigurations found in smart city integrations, and how to mitigate them.',
    category: 'CTF Writeup',
    date: '2025-10-07T15:55:00Z',
    readTime: '11 min',
  },
]

// Hidden international batch to load on demand
const moreArticles = [
  {
    id: '11',
    title: 'Global DeFi & Blockchain Security: 2025 Threats to Watch',
    excerpt: 'From smart contract exploits to cross-chain bridge attacks, how blockchain security is evolving worldwide—and what teams must do now.',
    category: 'International',
    date: '2025-01-21',
    readTime: '9 min',
  },
  {
    id: '12',
    title: 'Post-Quantum Cryptography: Preparing for a World After RSA',
    excerpt: 'Why governments and tech giants are migrating to PQC, what NIST is standardizing, and how it impacts everyday products.',
    category: 'International',
    date: '2025-01-20',
    readTime: '10 min',
  },
  {
    id: '13',
    title: 'AI-Driven Phishing Goes Global: Defenses That Actually Work',
    excerpt: 'LLM-crafted lures and deepfake voice scams are exploding. We break down practical, high-signal defenses that scale.',
    category: 'International',
    date: '2025-01-19',
    readTime: '8 min',
  },
]

const categories = ['All', 'News', 'Tutorial', 'CTF Writeup', 'Security', 'Analysis', 'Legal', 'International']

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [showMore, setShowMore] = useState<boolean>(false)
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 300], [0, 60])
  const opacity = useTransform(scrollY, [0, 300], [1, 0.85])

  // When showing international only, default category to International
  useEffect(() => {
    if (showMore) {
      setSelectedCategory('International')
    }
  }, [showMore])

  const allPosts = useMemo(() => (showMore ? moreArticles : blogPosts), [showMore])

  const filteredPosts = useMemo(() => {
    return allPosts
      .filter((post) => {
        if (selectedCategory === 'All') return true
        return post.category === selectedCategory
      })
      .filter((post) => {
        if (!searchQuery) return true
        return post.title.toLowerCase().startsWith(searchQuery.toLowerCase())
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }, [selectedCategory, searchQuery, allPosts])

  return (
    <div className="pt-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <motion.div style={{ y, opacity }} className="absolute inset-0 bg-gradient-to-b from-cyber-dark-gradient to-transparent pointer-events-none" />
        <div className="container mx-auto px-4 py-20 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-2 pb-2 leading-tight md:leading-[1.15] bg-gradient-to-r from-cyber-blue to-cyber-green bg-clip-text text-transparent">
            Blog Articles
          </h1> 
          <br/>
          <p className="text-xl text-gray-400">
            Stay informed with the latest cybersecurity news, tutorials, and CTF writeups from Kenya and beyond
          </p>
        </motion.div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="container mx-auto px-4 mb-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative flex-1 max-w-xl">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-cyber-darkGray border border-cyber-green/20 rounded-lg text-gray-100 placeholder-gray-500 focus:border-cyber-green focus:outline-none"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-500" />
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  disabled={showMore && category !== 'International' && category !== 'All'}
                  className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                    selectedCategory === category
                      ? 'bg-cyber-green text-black'
                      : 'bg-cyber-darkGray border border-cyber-green/20 text-gray-300 hover:border-cyber-green'
                  } ${showMore && category !== 'International' && category !== 'All' ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((blog, index) => (
            <BlogCard key={blog.id} blog={blog} index={index} />
          ))}
        </div>

        {/* Navigation and Load More */}
        <div className="flex flex-col items-center gap-4 mt-12">
          {!showMore ? (
            <button onClick={() => setShowMore(true)} className="cyber-button">
              Load More Articles
            </button>
          ) : null}
          <Link href="/news" className="px-6 py-3 border border-cyber-blue/40 rounded-lg text-cyber-blue hover:bg-cyber-blue/10 transition-colors font-semibold">
            Explore Tech News →
          </Link>
        </div>
      </section>
    </div>
  )
}

