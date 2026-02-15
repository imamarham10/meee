'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface MediumArticle {
  title: string;
  link: string;
  pubDate: string;
  categories: string[];
  thumbnail?: string;
  description?: string;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function FeaturedArticles() {
  const [articles, setArticles] = useState<MediumArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/medium/articles`
        );
        
        if (!response.ok) {
          throw new Error('Failed to fetch articles');
        }

        const data = await response.json();
        // Get only the first 4 articles
        setArticles((data.articles || []).slice(0, 4));
      } catch (err) {
        console.error('Failed to fetch articles:', err);
        setArticles([]);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  if (loading) {
    return (
      <motion.section
        className="mb-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={containerVariants}
      >
        <motion.div className="flex items-center justify-between mb-6" variants={itemVariants}>
          <h2 className="text-3xl font-bold">Latest Articles</h2>
          <Link href="/articles" className="text-white/60 hover:text-white transition-colors">
            View all →
          </Link>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              className="p-6 bg-white/5 border border-white/10 rounded-2xl animate-pulse"
              variants={itemVariants}
            >
              <div className="h-40 bg-white/10 rounded-lg mb-4" />
              <div className="h-4 bg-white/10 rounded mb-2" />
              <div className="h-4 bg-white/10 rounded w-2/3" />
            </motion.div>
          ))}
        </div>
      </motion.section>
    );
  }

  if (!articles.length) {
    return null;
  }

  return (
    <motion.section
      className="mb-20"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      variants={containerVariants}
    >
      <motion.div className="flex items-center justify-between mb-6" variants={itemVariants}>
        <h2 className="text-3xl font-bold">Latest Articles</h2>
        <Link href="/articles" className="text-white/60 hover:text-white transition-colors">
          View all →
        </Link>
      </motion.div>

      <motion.div
        className="grid gap-6 md:grid-cols-2"
        variants={containerVariants}
      >
        {articles.map((article, index) => (
          <motion.a
            key={index}
            href={article.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-white/20 transition-all"
            variants={itemVariants}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
          >
            {article.thumbnail && (
              <div className="mb-4 overflow-hidden rounded-lg">
                <img
                  src={article.thumbnail}
                  alt={article.title}
                  className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            )}

            {article.categories && article.categories.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {article.categories.slice(0, 2).map((category, i) => (
                  <span
                    key={i}
                    className="text-xs px-2 py-1 bg-white/10 rounded-full"
                  >
                    {category}
                  </span>
                ))}
              </div>
            )}

            <h3 className="text-lg font-semibold mb-2 line-clamp-2 group-hover:text-white/90 transition-colors">
              {article.title}
            </h3>

            {article.description && (
              <p className="text-white/60 text-sm line-clamp-2 mb-3">
                {article.description.replace(/<[^>]*>/g, '')}
              </p>
            )}

            <div className="flex items-center justify-between text-sm">
              <span className="text-white/40">
                {new Date(article.pubDate).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
              <span className="text-white/60 group-hover:text-white transition-colors">
                Read more →
              </span>
            </div>
          </motion.a>
        ))}
      </motion.div>
    </motion.section>
  );
}
