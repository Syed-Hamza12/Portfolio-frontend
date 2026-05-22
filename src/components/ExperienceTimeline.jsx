import React, { useEffect, useState } from 'react';
import { api } from '../api/client';
import { Briefcase } from 'lucide-react';

export default function ExperienceTimeline() {
  const [experience, setExperience] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getExperience().then(res => {
      setExperience(res.data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="text-center text-blue-900 py-12">Loading Experience...</div>;

  return (
    <section id="experience" className="px-4 max-w-7xl mx-auto w-full animate-slide-up" style={{ animationDelay: '0.4s' }}>
      <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-3">
        <span className="w-8 h-1 bg-blue-500 rounded-full"></span>
        Experience Timeline
      </h2>
      <div className="relative border-l border-white/10 ml-4 md:ml-0">
        {experience.map((exp, index) => (
          <div key={exp.company + '-' + index} className="mb-10 ml-8 relative group">
            <div className="absolute -left-[41px] top-1 w-5 h-5 bg-dark border-2 border-blue-500 rounded-full group-hover:bg-blue-500 transition-colors shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
            <div className="glass-panel p-6 transform transition-transform group-hover:-translate-y-1">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Briefcase size={18} className="text-blue-400" /> {exp.role}
                </h3>
                <span className="text-blue-500/80 font-mono text-sm mt-1 md:mt-0 bg-blue-900/20 px-2 py-1 rounded">
                  {exp.duration}
                </span>
              </div>
              <h4 className="text-lg text-gray-400 mb-4">{exp.company}</h4>
              <ul className="list-disc pl-5 text-gray-300 space-y-2 leading-relaxed">
                {exp.description_json && exp.description_json.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
