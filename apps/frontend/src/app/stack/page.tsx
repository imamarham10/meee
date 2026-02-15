'use client';

import { motion } from 'framer-motion';

const allSkills = {
  'Backend': [
    { name: 'Node.js', icon: '🟢' },
    { name: 'Express.js', icon: '⚡' },
    { name: 'Spring Boot', icon: '🍃' },
    { name: 'Java', icon: '☕' },
  ],
  'Frontend': [
    { name: 'React.js', icon: '⚛️' },
    { name: 'Next.js', icon: '▲' },
    { name: 'TypeScript', icon: '📘' },
    { name: 'JavaScript', icon: '📜' },
    { name: 'Tailwind CSS', icon: '🎨' },
    { name: 'HTML/CSS', icon: '🌐' },
  ],
  'Databases': [
    { name: 'PostgreSQL', icon: '🐘' },
    { name: 'MongoDB', icon: '🍃' },
    { name: 'MySQL', icon: '🐬' },
  ],
  'DevOps & Cloud': [
    { name: 'Google Cloud', icon: '☁️' },
    { name: 'Docker', icon: '🐳' },
    { name: 'Kubernetes', icon: '☸️' },
    { name: 'CI/CD', icon: '🔄' },
    { name: 'Git', icon: '📌' },
    { name: 'Vercel', icon: '▲' },
  ],
  'Architecture': [
    { name: 'Microservices', icon: '🏗️' },
    { name: 'RESTful APIs', icon: '🔌' },
    { name: 'System Design', icon: '📐' },
  ],
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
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

export default function StackPage() {
  return (
    <main className="min-h-screen pb-32">
      <div className="max-w-5xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-5xl font-bold mb-4">Tech Stack</h1>
          <p className="text-xl text-white/60 mb-12">
            Technologies and tools I use to build scalable applications
          </p>
        </motion.div>

        <div className="space-y-12">
          {Object.entries(allSkills).map(([category, skills], categoryIndex) => (
            <motion.div
              key={category}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={containerVariants}
            >
              <motion.h2
                className="text-2xl font-bold mb-6 text-white/80"
                variants={itemVariants}
              >
                {category}
              </motion.h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    className="p-4 bg-white/5 border border-white/10 rounded-xl hover:border-white/20 hover:bg-white/10 transition-all group cursor-default"
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, y: -4 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">
                      {skill.icon}
                    </div>
                    <div className="text-sm font-medium">{skill.name}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Experience Summary */}
        <motion.div
          className="mt-20 p-8 bg-white/5 border border-white/10 rounded-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold mb-6">Professional Highlights</h2>
          <motion.div
            className="grid md:grid-cols-2 gap-6 text-sm"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants}>
              <div className="text-3xl font-bold mb-2">2+ Years</div>
              <div className="text-white/60">Professional Experience</div>
            </motion.div>
            <motion.div variants={itemVariants}>
              <div className="text-3xl font-bold mb-2">11,500+</div>
              <div className="text-white/60">Users Served</div>
            </motion.div>
            <motion.div variants={itemVariants}>
              <div className="text-3xl font-bold mb-2">35%</div>
              <div className="text-white/60">API Latency Reduction</div>
            </motion.div>
            <motion.div variants={itemVariants}>
              <div className="text-3xl font-bold mb-2">₹180K</div>
              <div className="text-white/60">Annual Cloud Cost Savings</div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
