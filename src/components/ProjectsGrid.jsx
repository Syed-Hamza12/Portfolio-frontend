import React, { useEffect, useState } from 'react';
import { api } from '../api/client';
import { FolderGit2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProjectsGrid() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getProjects().then(res => {
      setProjects(res.data.projects);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="text-center text-blue-900 py-12">Loading Projects...</div>;

  return (
    <section id="projects" className="px-4 max-w-7xl mx-auto w-full animate-slide-up" style={{ animationDelay: '0.5s' }}>
      <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
        <span className="w-8 h-1 bg-blue-500 rounded-full"></span>
        Featured Projects
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(project => (
          <Link to={`/project/${project.id}`} key={project.id} className="block group">
            <div className="glass-panel h-full p-6 border-transparent hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(16,185,129,0.1)]">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-blue-500/10 rounded-lg group-hover:bg-blue-500/20 transition-colors">
                  <FolderGit2 className="text-blue-400" size={24} />
                </div>
                {project.featured && (
                  <span className="text-xs font-mono text-yellow-400 border border-yellow-400/30 px-2 py-1 rounded bg-yellow-400/10">FEATURED</span>
                )}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">{project.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {project.summary}
              </p>
              <div className="flex items-center text-blue-500 text-sm font-semibold group-hover:gap-2 transition-all">
                View Details <ArrowRight size={16} className="ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
