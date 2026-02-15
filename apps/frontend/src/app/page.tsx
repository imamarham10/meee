'use client';

import Image from 'next/image';
import { Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import FeaturedArticles from '@/components/FeaturedArticles';
import GithubHeatmap from '@/components/GithubHeatmap';

const skills = {
  languages: ['JavaScript', 'TypeScript', 'Node.js', 'Java'],
  frontend: ['React.js', 'Next.js', 'Tailwind CSS', 'HTML/CSS'],
  backend: ['Express.js', 'Spring Boot', 'RESTful APIs'],
  databases: ['PostgreSQL', 'MongoDB', 'MySQL'],
  devops: ['Docker', 'Kubernetes', 'Google Cloud', 'CI/CD', 'Git', 'Vercel'],
};

const allSkills = [
  ...skills.languages,
  ...skills.frontend,
  ...skills.backend,
  ...skills.databases,
  ...skills.devops,
];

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

export default function HomePage() {
  return (
    <main className="min-h-screen pb-32">
      <div className="max-w-5xl mx-auto px-6 py-20">
        {/* Hero Section */}
        <motion.section
          className="mb-20"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div
            className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-8"
            variants={itemVariants}
          >
            <div className="flex-1">
              <motion.h1
                className="text-5xl md:text-6xl font-bold mb-4"
                variants={itemVariants}
              >
                Hi, I&apos;m Arham
              </motion.h1>
              <motion.p
                className="text-xl text-white/60 leading-relaxed max-w-2xl"
                variants={itemVariants}
              >
                Full-stack Software Engineer with over 2 years of experience building scalable SaaS platforms. 
                Expertise in system design, cloud optimization, and delivering high-performance products.
              </motion.p>
            </div>
            <motion.div
              className="w-48 h-48 rounded-2xl bg-white/5 border border-white/10 overflow-hidden flex-shrink-0"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {/* Placeholder for profile image */}
              <div className="w-full h-full flex items-center justify-center text-white/20 text-6xl font-bold">
                MA
              </div>
            </motion.div>
          </motion.div>
          <motion.div
            className="h-px bg-white/10 w-full"
            variants={itemVariants}
          />
        </motion.section>

        {/* About Section */}
        <motion.section
          className="mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          <motion.h2 className="text-3xl font-bold mb-6" variants={itemVariants}>
            About
          </motion.h2>
          <motion.div
            className="text-white/60 leading-relaxed space-y-4"
            variants={itemVariants}
          >
            <p>
              I began my software engineering journey in 2022 and am currently a <strong className="text-white">Software Engineer at Programming Pathshala</strong>, 
              where I&apos;m helping build scalable assessment platforms serving 11,500+ students and handling 1,000+ concurrent users.
            </p>
            <p>
              You might also find me optimizing cloud infrastructure on <strong className="text-white">Google Cloud Platform</strong>, 
              architecting microservices, or leading teams of engineers to deliver impactful products. I&apos;m passionate about performance  
              optimization, having reduced API latencies by up to 35% and cut cloud costs by ₹180K/year.
            </p>
          </motion.div>
        </motion.section>

        {/* Skills Section */}
        <motion.section
          className="mb-20 overflow-hidden"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          <motion.h2 className="text-3xl font-bold mb-8 text-center" variants={itemVariants}>
            Skills
          </motion.h2>
          
          <div className="space-y-6">
            {/* Row 1 - Right to Left */}
            <div className="relative overflow-hidden">
              <motion.div
                className="flex gap-3 whitespace-nowrap"
                animate={{
                  x: [0, -1000],
                }}
                transition={{
                  x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 20,
                    ease: "linear",
                  },
                }}
              >
                {/* Duplicate items for seamless loop */}
                {[...Array(3)].map((_, index) => (
                  <div key={index} className="flex gap-3">
                    {[...skills.languages, ...skills.frontend].map((skill, i) => (
                      <span
                        key={`${skill}-${i}`}
                        className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm cursor-default inline-block"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Row 2 - Left to Right */}
            <div className="relative overflow-hidden">
              <motion.div
                className="flex gap-3 whitespace-nowrap"
                animate={{
                  x: [-1000, 0],
                }}
                transition={{
                  x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 20,
                    ease: "linear",
                  },
                }}
              >
                {/* Duplicate items for seamless loop */}
                {[...Array(3)].map((_, index) => (
                  <div key={index} className="flex gap-3">
                    {[...skills.backend, ...skills.databases].map((skill, i) => (
                      <span
                        key={`${skill}-${i}`}
                        className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm cursor-default inline-block"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Row 3 - Right to Left */}
            <div className="relative overflow-hidden">
              <motion.div
                className="flex gap-3 whitespace-nowrap"
                animate={{
                  x: [0, -1000],
                }}
                transition={{
                  x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 20,
                    ease: "linear",
                  },
                }}
              >
                {/* Duplicate items for seamless loop */}
                {[...Array(3)].map((_, index) => (
                  <div key={index} className="flex gap-3">
                    {skills.devops.map((skill, i) => (
                      <span
                        key={`${skill}-${i}`}
                        className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm cursor-default inline-block"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Featured Articles */}
        <FeaturedArticles />

        {/* Featured Projects */}
        <motion.section
          className="mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          <motion.div
            className="flex items-center justify-between mb-6"
            variants={itemVariants}
          >
            <h2 className="text-3xl font-bold">Featured Projects</h2>
            <a
              href="/projects"
              className="text-white/60 hover:text-white transition-colors text-sm"
            >
              View all →
            </a>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-2">
            {/* Project 1 - Kickpik */}
            <motion.div
              className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-white/20 transition-all"
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-semibold mb-2">Kickpik</h3>
              <p className="text-sm text-white/40 mb-4">E-commerce Platform</p>
              <p className="text-white/60 mb-4 text-sm leading-relaxed">
                Full-stack e-commerce platform for sneaker trading with integrated PayPal payments. 
                Implemented image optimization techniques that improved load times by 70%.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-xs px-2 py-1 bg-white/10 rounded">React</span>
                <span className="text-xs px-2 py-1 bg-white/10 rounded">Redux</span>
                <span className="text-xs px-2 py-1 bg-white/10 rounded">Node.js</span>
                <span className="text-xs px-2 py-1 bg-white/10 rounded">PayPal API</span>
                <span className="text-xs px-2 py-1 bg-white/10 rounded">MongoDB</span>
              </div>
              <a
                href="https://github.com/imamarham10"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm transition-colors"
              >
                <Github className="w-4 h-4" />
                Source
              </a>
            </motion.div>

            {/* Project 2 - Nazariya */}
            <motion.div
              className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-white/20 transition-all"
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-semibold mb-2">Nazariya</h3>
              <p className="text-sm text-white/40 mb-4">Blogging Platform</p>
              <p className="text-white/60 mb-4 text-sm leading-relaxed">
                Full-stack blogging platform with JWT-based authentication. 
                Features rich text editor, user profiles, and improved data privacy by 50%.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-xs px-2 py-1 bg-white/10 rounded">React</span>
                <span className="text-xs px-2 py-1 bg-white/10 rounded">Node.js</span>
                <span className="text-xs px-2 py-1 bg-white/10 rounded">MongoDB</span>
                <span className="text-xs px-2 py-1 bg-white/10 rounded">JWT</span>
                <span className="text-xs px-2 py-1 bg-white/10 rounded">Express</span>
              </div>
              <a
                href="https://github.com/imamarham10"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm transition-colors"
              >
                <Github className="w-4 h-4" />
                Source
              </a>
            </motion.div>
          </div>
        </motion.section>

        {/* GitHub Activity Heatmap */}
        <GithubHeatmap />
      </div>
    </main>
  );
}
