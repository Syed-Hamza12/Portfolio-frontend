import React, { useState } from 'react';
import { api } from '../api/client'; // Adjust this path to point to your axios client file
import { MapPin, Phone, Mail, Send, Loader2 } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState({ loading: false, success: null, error: null });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: null, error: null });

    try {
      const response = await api.submitContact(formData);
      setStatus({ loading: false, success: response.data.success, error: null });
      setFormData({ name: '', email: '', subject: '', message: '' }); // Clear form
    } catch (err) {
      const errorMsg = err.response?.data?.error || 'Something went wrong. Please try again.';
      setStatus({ loading: false, success: null, error: errorMsg });
    }
  };

  return (
    <section className="w-full max-w-6xl mx-auto px-4 py-12" id="contact">
      <div className="flex flex-col md:flex-row gap-12 bg-neutral-900/50 border border-neutral-800 rounded-2xl p-8 md:p-12 backdrop-blur-sm">
        
        {/* Left Side: Contact Info */}
        <div className="flex-1 flex flex-col justify-between space-y-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-4">Get In Touch</h2>
            <p className="text-neutral-400 max-w-sm">
              Have a project in mind or want to discuss AI integration? Drop a message!
            </p>
          </div>

          <div className="space-y-6">
            {/* Location (Google Maps) */}
            <a 
              href="https://google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-neutral-300 hover:text-blue-400 transition-colors group"
            >
              <div className="p-3 bg-neutral-800 rounded-xl group-hover:bg-neutral-700 transition-colors">
                <MapPin size={22} className="text-blue-500" />
              </div>
              <div>
                <p className="text-xs text-neutral-500 font-medium">Location</p>
                <p className="text-sm font-medium">Karachi, Pakistan</p>
              </div>
            </a>

            {/* WhatsApp Contact */}
            <a 
              href="https://wa.me" // Replace with your WhatsApp number
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-neutral-300 hover:text-emerald-400 transition-colors group"
            >
              <div className="p-3 bg-neutral-800 rounded-xl group-hover:bg-neutral-700 transition-colors">
                <Phone size={22} className="text-emerald-500" />
              </div>
              <div>
                <p className="text-xs text-neutral-500 font-medium">WhatsApp</p>
                <p className="text-sm font-medium">+92 319 8018132</p>
              </div>
            </a>

            {/* Email Contact */}
            <a 
              href="mailto:your.email@example.com" // Replace with your email
              className="flex items-center gap-4 text-neutral-300 hover:text-purple-400 transition-colors group"
            >
              <div className="p-3 bg-neutral-800 rounded-xl group-hover:bg-neutral-700 transition-colors">
                <Mail size={22} className="text-purple-500" />
              </div>
              <div>
                <p className="text-xs text-neutral-500 font-medium">Email</p>
                <p className="text-sm font-medium">syedhamzase12@gmail.com</p>
              </div>
            </a>
          </div>

          <div className="text-xs text-neutral-600">
            © {new Date().getFullYear()} AI.Engineer. All rights reserved.
          </div>
        </div>

        {/* Right Side: Input Form */}
        <div className="flex-[1.2] w-full">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder=""
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder=""
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Subject</label>
              <input
                type="text"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder=""
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Message</label>
              <textarea
                name="message"
                required
                rows="4"
                value={formData.message}
                onChange={handleChange}
                placeholder=""
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:border-blue-500 transition-colors resize-none"
              ></textarea>
            </div>

            {/* Notification Badges */}
            {status.success && (
              <div className="p-3 bg-emerald-950/40 border border-emerald-800 text-emerald-400 text-sm rounded-xl">
                {status.success}
              </div>
            )}
            {status.error && (
              <div className="p-3 bg-rose-950/40 border border-rose-800 text-rose-400 text-sm rounded-xl">
                {status.error}
              </div>
            )}

            <button
              type="submit"
              disabled={status.loading}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-neutral-800 text-white font-medium py-3 px-6 rounded-xl transition-colors disabled:cursor-not-allowed"
            >
              {status.loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Sending Message...
                </>
              ) : (
                <>
                  <Send size={18} />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
