import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Terminal, CalendarPlus, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const triggerMeeting = () => {
    window.dispatchEvent(new CustomEvent('open-meeting-form'));
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-neutral-950/70 backdrop-blur-xl border-b border-neutral-800/60">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="p-2 bg-blue-600/10 rounded-xl border border-blue-500/20">
              <Terminal className="text-blue-500" size={20} />
            </div>
            <span className="text-white font-semibold text-lg tracking-tight">
              AI<span className="text-blue-500">.Engineer</span>
            </span>
          </Link>

          {/* CTA */}
          <button
            onClick={triggerMeeting}
            className="hidden md:flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-full text-xs font-semibold"
          >
            <CalendarPlus size={14} /> Book a Meeting
          </button>

          {/* Mobile Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-neutral-400"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden fixed inset-x-0 top-[80px] bg-neutral-950 border-b border-neutral-800 px-6 py-6 space-y-4">

          <button
            onClick={triggerMeeting}
            className="w-full bg-blue-600 text-white py-3 rounded-xl"
          >
            Book a Meeting
          </button>
        </div>
      )}
    </nav>
  );
}