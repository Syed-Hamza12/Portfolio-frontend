import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-black/70 backdrop-blur-md border-t border-white/10 py-6 mt-12">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400">
        <div className="text-sm">
          © {new Date().getFullYear()} Syed Hamza – AI Engineer | AI & Data Intern
        </div>
      
      </div>
    </footer>
  );
}
