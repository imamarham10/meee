'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface ContributionData {
  totalContributions: number;
  days: ContributionDay[];
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const cellVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.2,
    },
  },
};

export default function GithubHeatmap() {
  const [contributions, setContributions] = useState<ContributionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  useEffect(() => {
    const fetchContributions = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/github/contributions`
        );
        
        if (!response.ok) {
          throw new Error('Failed to fetch contributions');
        }

        const data = await response.json();
        setContributions(data);
      } catch (error) {
        console.error('Failed to fetch contributions:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchContributions();
  }, []);

  // Grayscale color scale matching the design
  const getColorForLevel = (level: number): string => {
    const colors = [
      'bg-white/5',   // level 0 - empty (dark gray)
      'bg-white/20',  // level 1 - low (dim gray)
      'bg-white/40',  // level 2 - medium (light gray)
      'bg-white/70',  // level 3 - high (bright gray)
      'bg-white',     // level 4 - peak (pure white)
    ];
    return colors[level] || colors[0];
  };

  const groupByWeeks = (days: ContributionDay[]) => {
    const weeks: ContributionDay[][] = [];
    for (let i = 0; i < days.length; i += 7) {
      weeks.push(days.slice(i, i + 7));
    }
    return weeks;
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getMonthLabels = (weeks: ContributionDay[][]) => {
    const labels: { text: string; index: number }[] = [];
    let lastMonth = -1;

    weeks.forEach((week, index) => {
      const firstDayOfWeek = new Date(week[0].date);
      const month = firstDayOfWeek.getMonth();
      
      // Add label if month changes and it's not too close to the end
      if (month !== lastMonth && index < weeks.length - 2) {
        labels.push({ 
          text: firstDayOfWeek.toLocaleDateString('en-US', { month: 'short' }), 
          index 
        });
        lastMonth = month;
      }
    });
    return labels;
  };

  if (loading) {
    return (
      <div className="mb-20 animate-pulse">
        <h2 className="text-3xl font-bold mb-6">GitHub Activity</h2>
        <div className="h-64 bg-white/5 rounded-2xl border border-white/10" />
      </div>
    );
  }

  if (!contributions) {
    return null;
  }

  const weeks = groupByWeeks(contributions.days);
  // Show ~1 year of weeks (52-53 weeks)
  const recentWeeks = weeks.slice(-53);
  const monthLabels = getMonthLabels(recentWeeks);

  return (
    <motion.section
      className="mb-20"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      variants={containerVariants}
    >
      <motion.div className="mb-6" variants={cellVariants}>
        <h2 className="text-3xl font-bold">GitHub Activity</h2>
      </motion.div>

      <motion.div
        className="p-8 bg-black/40 border border-white/10 rounded-2xl backdrop-blur-sm"
        variants={cellVariants}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Github className="w-6 h-6 text-white" />
            <h3 className="text-lg font-semibold text-white">Contribution Graph</h3>
          </div>
          <a
            href="https://github.com/imamarham10"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors group"
          >
            View Profile
            <span className="block transition-transform group-hover:translate-x-1">→</span>
          </a>
        </div>

        {/* Heatmap Container */}
        <div className="overflow-x-auto pb-4">
          <div className="min-w-max">
            {/* Month Labels */}
            <div className="flex mb-3 text-xs text-white/40 relative h-5">
              {monthLabels.map((label) => (
                <div
                  key={label.index}
                  className="absolute"
                  style={{ left: `${label.index * 15}px` }} // 12px width + 3px gap
                >
                  {label.text}
                </div>
              ))}
            </div>

            {/* Grid */}
            <div className="flex gap-[3px]">
              {recentWeeks.map((week, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-[3px]">
                  {week.map((day) => (
                    <motion.div
                      key={day.date}
                      className={`w-[12px] h-[12px] rounded-[2px] ${getColorForLevel(day.level)} cursor-default`}
                      variants={cellVariants}
                      whileHover={{ scale: 1.4, zIndex: 10, borderColor: 'rgba(255,255,255,0.5)' }}
                      onHoverStart={() => setHoveredDay(day)}
                      onHoverEnd={() => setHoveredDay(null)}
                      style={{ border: '1px solid rgba(255,255,255,0.05)' }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-6 pt-6 border-t border-white/5 gap-4">
          <div className="text-sm text-white/60">
            <span className="text-white font-medium">{contributions.totalContributions}</span> contributions in the last year
          </div>

          <div className="flex items-center gap-2 text-xs text-white/40">
            <span>Less</span>
            {[0, 1, 2, 3, 4].map((level) => (
              <div
                key={level}
                className={`w-[12px] h-[12px] rounded-[2px] ${getColorForLevel(level)} border border-white/5`}
              />
            ))}
            <span>More</span>
          </div>
        </div>

        {/* Tooltip (Fixed Position relative to container or inline) */}
        {hoveredDay && (
          <motion.div
            className="absolute z-20 pointer-events-none px-3 py-2 bg-zinc-800 text-white text-xs rounded shadow-xl border border-white/10 whitespace-nowrap"
            style={{ 
               // Simple positioning logic could be improved with real coordinate tracking
               // For now, we rely on the flex layout not breaking this too much
               top: 80, 
               right: 32 
            }}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="font-medium text-white">
              {hoveredDay.count} contribution{hoveredDay.count !== 1 ? 's' : ''}
            </div>
            <div className="text-white/50">{formatDate(hoveredDay.date)}</div>
          </motion.div>
        )}
      </motion.div>
    </motion.section>
  );
}
