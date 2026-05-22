import React, { useEffect, useState } from 'react';
import { api } from '../api/client';
import { Code, Box, Layers, Terminal } from 'lucide-react';

const iconMap = {
  python: <Terminal size={24} className="text-blue-400" />,
  javascript: <Code size={24} className="text-yellow-400" />,
  pytorch: <Layers size={24} className="text-orange-400" />,
  tensorflow: <Box size={24} className="text-orange-500" />,
  default: <Code size={24} className="text-gray-400" />
};

export default function SkillsGrid() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getSkills().then(res => {
      setSkills(res.data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="text-center text-blue-900 py-12">Loading Skills...</div>;

  // Group by category
  const grouped = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {});

  return (
    <section id="skills" className="px-4 max-w-7xl mx-auto w-full animate-slide-up" style={{ animationDelay: '0.3s' }}>
      <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
        <span className="w-8 h-1 bg-blue-500 rounded-full"></span>
        Core Competencies
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(grouped).map(([category, items]) => (
          <div key={category} className="glass-panel p-6 border-t-4 border-t-blue-500/50">
            <h3 className="text-lg font-semibold text-white mb-4 uppercase tracking-wider text-sm font-mono">{category}</h3>
            <div className="flex flex-wrap gap-4">
              {items.map(skill => (
                <div key={skill.name} className="flex items-center gap-2 bg-black/40 px-3 py-2 rounded-lg border border-white/5 hover:border-blue-500/30 transition-colors">
                  {iconMap[skill.icon_slug] || iconMap.default}
                  <span className="text-gray-300 font-medium">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
