import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../api/client';
import { ArrowLeft, Star } from 'lucide-react';
import MediaViewer from '../components/MediaViewer';
import SectionNavigator from '../components/SectionNavigator';
import ProjectChatbot from '../components/ProjectChatbot';

export default function ProjectPage() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getProject(id).then(res => {
      setProject(res.data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-blue-400">Loading details...</div>;
  if (!project) return <div className="min-h-screen flex items-center justify-center text-red-400">Project not found.</div>;

  // Construct media array
  const media = [];
  if (project.youtube_video) {
    media.push({ type: 'video', url: project.youtube_video });
  }
  if (project.architecture_images && project.architecture_images.length > 0) {
    const baseURL = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/apps', '') : '';
    project.architecture_images.forEach(img => {
      media.push({ type: 'image', url: img.startsWith('http') ? img : `${baseURL}${img}` });
    });
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-slide-up mt-16">
      <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors mb-6">
        <ArrowLeft size={20} /> Back to Projects
      </Link>

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{project.title}</h1>
          {/* <p className="text-xl text-blue-400 font-mono">{project.summary}</p> */}
        </div>
        {project.is_featured && (
          <span className="flex items-center gap-1 bg-yellow-500/20 text-yellow-400 px-4 py-2 rounded-full text-sm font-medium border border-yellow-500/50 shadow-[0_0_15px_rgba(234,179,8,0.2)]">
            <Star size={18} className="fill-yellow-400" /> Featured
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Media & Content */}
        <div className="lg:col-span-2 space-y-8">
          <MediaViewer media={media} />

          <SectionNavigator project={project} />
        </div>

        {/* Right Column: Project Chatbot */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <ProjectChatbot projectId={project.id || id} projectTitle={project.title} />
          </div>
        </div>
      </div>
    </div>
  );
}
