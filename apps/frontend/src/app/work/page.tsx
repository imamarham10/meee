'use client';

import { motion } from 'framer-motion';

const experiences = [
  {
    company: 'Programming Pathshala',
    role: 'Software Engineer',
    period: 'Aug 2024 – Present',
    location: 'Remote',
    achievements: [
      'Built scalable SaaS assessment platform handling 1,000+ concurrent users and serving 11,500+ students',
      'Designed assessment infrastructure with coding/MCQ support, reducing API latency by 35%',
      'Engineered white-label SaaS platform with microservice authentication for 8+ institutions',
      'Cut GCP costs by ₹180K/year through resource optimization and Vercel migration',
      'Led team of 5 interns for landing pages and community platforms',
    ],
    tags: ['Node.js', 'TypeScript', 'PostgreSQL', 'Next.js', 'GCP', 'Microservices'],
  },
  {
    company: 'Tek Pyramid',
    role: 'Software Engineer',
    period: 'March 2024 – July 2024',
    location: 'Remote',
    achievements: [
      'Developed "FireFlink" certification platform for 1,500+ users',
      'Optimized Spring Boot services, increasing participation rates by 35%',
    ],
    tags: ['Spring Boot', 'Java', 'REST APIs'],
  },
  {
    company: 'XgileIt',
    role: 'Software Engineer',
    period: 'Dec 2022 – Feb 2024',
    location: 'Remote',
    achievements: [
      'Developed RESTful services for Java-based car-rental app, increasing engagement by 32% and sales by 20%',
      'Integrated payment APIs, improving online transactions by 40-45%',
      'Reduced API latency by 10-12% via MySQL optimization and boosted frontend speed by 25%',
    ],
    tags: ['Java', 'Spring Boot', 'MySQL', 'React.js', 'Payment Integration'],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function ExperiencePage() {
  return (
    <main className="min-h-screen pb-32">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-5xl font-bold mb-4">Work Experience</h1>
          <p className="text-xl text-white/60 mb-12">
            My professional journey in software engineering
          </p>
        </motion.div>

        <motion.div
          className="space-y-12"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {experiences.map((exp, index) => (
            <motion.div key={index} className="relative" variants={itemVariants}>
              {/* Timeline line */}
              {index !== experiences.length - 1 && (
                <motion.div
                  className="absolute left-0 top-16 w-px h-full bg-white/10"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  style={{ transformOrigin: 'top' }}
                />
              )}

              <div className="flex gap-6">
                {/* Timeline dot */}
                <div className="relative flex-shrink-0">
                  <motion.div
                    className="w-3 h-3 rounded-full bg-white mt-2"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 300, delay: 0.1 }}
                  />
                </div>

                {/* Content */}
                <div className="flex-1 pb-8">
                  <div className="mb-2">
                    <div className="flex flex-wrap items-baseline gap-3 mb-1">
                      <h2 className="text-2xl font-bold">{exp.company}</h2>
                      <span className="text-sm text-white/40">{exp.location}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 items-center">
                      <span className="text-white/80">{exp.role}</span>
                      <span className="text-white/40">•</span>
                      <span className="text-white/40">{exp.period}</span>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-4">
                    {exp.achievements.map((achievement, i) => (
                      <motion.li
                        key={i}
                        className="text-white/60 text-sm leading-relaxed flex gap-2"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <span className="text-white/40 flex-shrink-0">•</span>
                        <span>{achievement}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag, i) => (
                      <motion.span
                        key={tag}
                        className="text-xs px-2 py-1 bg-white/10 rounded"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                        whileHover={{ scale: 1.05 }}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Education */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-8">Education</h2>
          <motion.div
            className="p-6 bg-white/5 border border-white/10 rounded-2xl"
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <h3 className="text-xl font-semibold mb-2">Bachelor of Technology</h3>
            <p className="text-white/60 mb-2">Dr. APJ Abdul Kalam Technical University</p>
            <div className="flex gap-4 text-sm text-white/40">
              <span>2018 – 2022</span>
              <span>•</span>
              <span>GPA: 8.2</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
