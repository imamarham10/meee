'use client';

import { useState, useEffect } from 'react';
import { Github, ExternalLink, ChevronDown, Star, GitFork, Pin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface GitHubProject {
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  language_color: string | null;
  topics: string[];
  updated_at: string;
  homepage: string | null;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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

interface ProjectAccordionProps {
  projects: GitHubProject[];
  openIndex: number | null;
  onToggle: (index: number) => void;
  indexOffset?: number;
}

function ProjectAccordion({ projects, openIndex, onToggle, indexOffset = 0 }: ProjectAccordionProps) {
  return (
    <>
      {projects.map((project, index) => {
        const actualIndex = index + indexOffset;
        return (
          <motion.div
            key={project.name}
            variants={itemVariants}
            className="border border-white/10 rounded-2xl overflow-hidden bg-white/5 hover:border-white/20 transition-colors"
          >
            {/* Accordion Header */}
            <button
              onClick={() => onToggle(actualIndex)}
              className="w-full p-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-2xl font-bold">{project.name}</h2>
                  {project.language && (
                    <span className="flex items-center gap-1 text-sm text-white/60">
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: project.language_color || '#888' }}
                      />
                      {project.language}
                    </span>
                  )}
                </div>
                
                {project.description && (
                  <p className="text-white/60 text-sm line-clamp-2">
                    {project.description}
                  </p>
                )}

                <div className="flex items-center gap-4 mt-3 text-sm text-white/40">
                  <span className="flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    {project.stargazers_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="w-4 h-4" />
                    {project.forks_count}
                  </span>
                </div>
              </div>

              <motion.div
                animate={{ rotate: openIndex === actualIndex ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="ml-4"
              >
                <ChevronDown className="w-6 h-6 text-white/60" />
              </motion.div>
            </button>

            {/* Accordion Content */}
            <AnimatePresence>
              {openIndex === actualIndex && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 border-t border-white/10 pt-6">
                    {/* Topics */}
                    {project.topics.length > 0 && (
                      <div className="mb-6">
                        <h3 className="text-sm font-semibold text-white/80 mb-3">Topics</h3>
                        <div className="flex flex-wrap gap-2">
                          {project.topics.map((topic) => (
                            <span
                              key={topic}
                              className="text-xs px-3 py-1 bg-white/10 text-white/80 rounded-full"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Full Description */}
                    {project.description && (
                      <div className="mb-6">
                        <h3 className="text-sm font-semibold text-white/80 mb-3">Description</h3>
                        <p className="text-white/60 leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                    )}

                    {/* Links */}
                    <div className="flex gap-3">
                      <motion.a
                        href={project.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Github className="w-4 h-4" />
                        View on GitHub
                      </motion.a>

                      {project.homepage && (
                        <motion.a
                          href={project.homepage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm transition-colors"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <ExternalLink className="w-4 h-4" />
                          Live Demo
                        </motion.a>
                      )}
                    </div>

                    {/* Last Updated */}
                    <div className="mt-4 text-xs text-white/40">
                      Last updated: {new Date(project.updated_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </>
  );
}

export default function ProjectsPage() {
  const [pinnedProjects, setPinnedProjects] = useState<GitHubProject[]>([]);
  const [allProjects, setAllProjects] = useState<GitHubProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const [pinnedResponse, allResponse] = await Promise.all([
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/github/pinned-repos`),
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/github/repos`)
        ]);
        
        if (!pinnedResponse.ok || !allResponse.ok) {
          throw new Error('Failed to fetch projects');
        }

        const pinnedData = await pinnedResponse.json();
        const allData = await allResponse.json();
        
        setPinnedProjects(pinnedData);
        setAllProjects(allData);
      } catch (error) {
        console.error('Failed to fetch projects:', error);
        setPinnedProjects([]);
        setAllProjects([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  if (loading) {
    return (
      <main className="min-h-screen pb-32">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl font-bold mb-4">Projects</h1>
            <p className="text-xl text-white/60 mb-12">
              A collection of things I&apos;ve built
            </p>
          </motion.div>

          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="p-6 bg-white/5 border border-white/10 rounded-2xl animate-pulse"
              >
                <div className="h-6 bg-white/10 rounded w-1/3 mb-4" />
                <div className="h-4 bg-white/10 rounded w-2/3" />
              </div>
            ))}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pb-32">
      <div className="max-w-5xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-5xl font-bold mb-4">Projects</h1>
          <p className="text-xl text-white/60 mb-12">
            A collection of things I&apos;ve built
          </p>
        </motion.div>

        {/* Pinned Repositories Section */}
        {pinnedProjects.length > 0 && (
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <Pin className="w-5 h-5 text-white/80" />
              <h2 className="text-2xl font-bold">Pinned Repositories</h2>
              <span className="text-sm text-white/40 ml-2">({pinnedProjects.length})</span>
            </div>
            
            <motion.div
              className="space-y-4"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <ProjectAccordion
                projects={pinnedProjects}
                openIndex={openIndex}
                onToggle={toggleAccordion}
                indexOffset={0}
              />
            </motion.div>
          </motion.div>
        )}

        {/* All Repositories Section */}
        {allProjects.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <Github className="w-5 h-5 text-white/80" />
              <h2 className="text-2xl font-bold">All Repositories</h2>
              <span className="text-sm text-white/40 ml-2">({allProjects.length})</span>
            </div>
            
            <motion.div
              className="space-y-4"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <ProjectAccordion
                projects={allProjects}
                openIndex={openIndex}
                onToggle={toggleAccordion}
                indexOffset={pinnedProjects.length}
              />
            </motion.div>
          </motion.div>
        )}
      </div>
    </main>
  );
}
