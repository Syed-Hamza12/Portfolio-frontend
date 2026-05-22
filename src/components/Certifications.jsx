import React, { useEffect, useState } from 'react';
import { api } from '../api/client';
import { Award, Calendar } from 'lucide-react';

export default function Certifications() {
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getCertifications().then(res => {
      setCertifications(res.data || []);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="text-center text-blue-900 py-12">Loading Certifications...</div>;

  return (
    <section id="certifications" className="px-4 max-w-7xl mx-auto w-full animate-slide-up" style={{ animationDelay: '0.6s' }}>
      <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
        <span className="w-8 h-1 bg-blue-500 rounded-full"></span>
        Certifications
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certifications.map((cert, index) => (
          <div key={cert.title || index} className="glass-panel p-6 flex flex-col justify-between hover:bg-white/10 transition-colors cursor-default group">
            <div>
              <Award size={32} className="text-blue-400 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-bold text-white mb-2 leading-tight">{cert.title}</h3>
              <p className="text-gray-400 font-medium mb-4">{cert.source}</p>
            </div>
            {/* {cert.expiry_date ? (
              <div className="flex items-center gap-2 text-sm text-gray-500 font-mono">
                <Calendar size={14} /> Exp: {cert.expiry_date}
              </div>
            ) : (
              <div className="flex items-center gap-2 text-sm text-blue-500/80 font-mono">
                <Calendar size={14} /> Does not expire
              </div>
            )} */}
          </div>
        ))}
      </div>
    </section>
  );
}
