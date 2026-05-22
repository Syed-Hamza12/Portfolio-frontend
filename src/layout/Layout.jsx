import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import HomeChatbot from '../components/HomeChatbot';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-dark relative overflow-x-hidden">
      <Navbar />
      <main className="flex-grow pt-20">
        <Outlet />
      </main>
      <Footer />
      <HomeChatbot />
    </div>
  );
}