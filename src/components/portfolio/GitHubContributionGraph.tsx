import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getContrastTextColor } from "@/lib/color-utils";

interface GitHubContributionGraphProps {
  username: string;
  themeMode?: "light" | "dark";
  gradient?: { from: string; to: string };
}

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionWeek {
  days: ContributionDay[];
}

interface GitHubStats {
  totalContributions: number;
  weeks: ContributionWeek[];
}

export const GitHubContributionGraph = ({ username, themeMode = "dark", gradient }: GitHubContributionGraphProps) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<GitHubStats | null>(null);

  useEffect(() => {
    if (!username) return;

    const fetchContributions = async () => {
      setLoading(true);
      setError(null);

      try {
        // Use GitHub's contribution calendar API via a proxy service
        const response = await fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`);
        
        if (!response.ok) {
          throw new Error(`User "${username}" not found`);
        }
        
        const data = await response.json();
        
        // Transform the data into our format
        const weeks: ContributionWeek[] = [];
        const contributions = data.contributions || [];
        
        // Group by weeks (7 days each)
        for (let i = 0; i < contributions.length; i += 7) {
          const weekDays = contributions.slice(i, i + 7).map((day: any) => ({
            date: day.date,
            count: day.count,
            level: day.level as 0 | 1 | 2 | 3 | 4
          }));
          if (weekDays.length > 0) {
            weeks.push({ days: weekDays });
          }
        }
        
        setStats({
          totalContributions: data.total?.lastYear || contributions.reduce((sum: number, d: any) => sum + d.count, 0),
          weeks
        });
        setLoading(false);
      } catch (err) {
        console.error('GitHub API error:', err);
        setError(err instanceof Error ? err.message : 'Failed to load GitHub data');
        setLoading(false);
      }
    };

    fetchContributions();
  }, [username]);

  const isLight = themeMode === "light";
  const primaryColor = gradient?.from || (isLight ? "#1a1a1a" : "#22c55e");
  const textContrast = getContrastTextColor(gradient?.from || (isLight ? "#ffffff" : "#1a1a1a"));
  
  const textColor = isLight ? "#1a1a1a" : "#e5e5e5";
  const mutedColor = isLight ? "#666666" : "#a0a0a0";
  const emptyColor = isLight ? "#ebedf0" : "#161b22";
  const borderColor = isLight ? "#e5e5e5" : "#333333";

  // Generate contribution colors based on primary color
  const getContributionColor = (level: number): string => {
    if (level === 0) return emptyColor;
    const opacity = [0, 0.25, 0.5, 0.75, 1][level];
    // Parse hex and apply opacity
    const hex = primaryColor.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  };

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const days = ['', 'Mon', '', 'Wed', '', 'Fri', ''];

  if (!username) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" style={{ color: textColor }}>
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
          </svg>
          <span className="font-semibold" style={{ color: textColor }}>@{username}</span>
          <a 
            href={`https://github.com/${username}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm hover:underline ml-2"
            style={{ color: mutedColor }}
          >
            View Profile →
          </a>
        </div>
        {stats && (
          <div className="text-right">
            <span className="text-2xl font-bold" style={{ color: primaryColor }}>
              {stats.totalContributions.toLocaleString()}
            </span>
            <span className="text-sm ml-2" style={{ color: mutedColor }}>
              contributions in the last year
            </span>
          </div>
        )}
      </div>

      {loading && (
        <div 
          className="rounded-lg p-8 flex items-center justify-center"
          style={{ background: isLight ? '#f5f5f5' : '#0d1117', border: `1px solid ${borderColor}` }}
        >
          <div className="flex items-center gap-3" style={{ color: mutedColor }}>
            <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
            <span>Fetching GitHub contributions...</span>
          </div>
        </div>
      )}
      
      {error && (
        <div 
          className="rounded-lg p-8 text-center"
          style={{ background: isLight ? '#fef2f2' : '#1c1917', border: `1px solid ${isLight ? '#fecaca' : '#7f1d1d'}` }}
        >
          <svg className="w-12 h-12 mx-auto mb-3 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <p className="text-red-500 font-medium mb-2">{error}</p>
          <p style={{ color: mutedColor }} className="text-sm">
            Make sure the username is correct and the profile is public.
          </p>
        </div>
      )}

      {stats && !loading && !error && (
        <div 
          className="rounded-lg p-4 overflow-x-auto"
          style={{ background: isLight ? '#ffffff' : '#0d1117', border: `1px solid ${borderColor}` }}
        >
          {/* Month labels */}
          <div className="flex mb-2" style={{ marginLeft: '32px' }}>
            {months.map((month, i) => (
              <span 
                key={month + i} 
                className="text-xs flex-1 text-center"
                style={{ color: mutedColor, minWidth: '40px' }}
              >
                {month}
              </span>
            ))}
          </div>
          
          {/* Contribution grid */}
          <div className="flex">
            {/* Day labels */}
            <div className="flex flex-col mr-2" style={{ width: '24px' }}>
              {days.map((day, i) => (
                <span 
                  key={i} 
                  className="text-xs h-3"
                  style={{ color: mutedColor, lineHeight: '12px' }}
                >
                  {day}
                </span>
              ))}
            </div>
            
            {/* Weeks */}
            <div className="flex gap-[3px]">
              {stats.weeks.map((week, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-[3px]">
                  {week.days.map((day, dayIndex) => (
                    <motion.div
                      key={day.date}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: weekIndex * 0.01 + dayIndex * 0.005 }}
                      className="w-3 h-3 rounded-sm cursor-pointer transition-transform hover:scale-125"
                      style={{ 
                        backgroundColor: getContributionColor(day.level),
                        border: day.level === 0 ? `1px solid ${borderColor}` : 'none'
                      }}
                      title={`${day.count} contributions on ${new Date(day.date).toLocaleDateString()}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
          
          {/* Legend */}
          <div className="flex items-center justify-end gap-2 mt-4">
            <span className="text-xs" style={{ color: mutedColor }}>Less</span>
            {[0, 1, 2, 3, 4].map((level) => (
              <div
                key={level}
                className="w-3 h-3 rounded-sm"
                style={{ 
                  backgroundColor: getContributionColor(level),
                  border: level === 0 ? `1px solid ${borderColor}` : 'none'
                }}
              />
            ))}
            <span className="text-xs" style={{ color: mutedColor }}>More</span>
          </div>
        </div>
      )}
    </motion.div>
  );
};
