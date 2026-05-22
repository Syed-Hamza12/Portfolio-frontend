import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './layout/Layout';
import HomePage from './pages/HomePage';

const ProjectPage = lazy(() => import('./pages/ProjectPage'));

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route 
          path="project/:id" 
          element={
            <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-blue-400">Loading Project...</div>}>
              <ProjectPage />
            </Suspense>
          } 
        />
      </Route>
    </Routes>
  );
}

export default App;
