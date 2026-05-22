import React, { useState } from 'react';

export default function SectionNavigator({ project }) {
  // Format arrays into markdown/HTML for display
  const renderList = (items) => {
    if (!items || !items.length) return null;
    if (typeof items[0] === 'string') {
      return <ul className="list-disc pl-5 space-y-2">{items.map((i, idx) => <li key={idx}>{i}</li>)}</ul>;
    }
    // Handle tools_used / engineering_decisions / tradeoffs objects
    return (
      <div className="space-y-4">
        {items.map((item, idx) => (
          <div key={idx} className="bg-white/5 p-4 rounded-lg border border-white/10">
            {item.name && <><h4 className="font-bold text-blue-400">{item.name}</h4><p>{item.reason}</p></>}
            {item.decision && <><h4 className="font-bold text-blue-400">{item.decision}</h4><p>{item.rationale}</p></>}
            {item.option_a && (
              <>
                <p><span className="font-semibold text-gray-300">Option A:</span> {item.option_a}</p>
                <p><span className="font-semibold text-gray-300">Option B:</span> {item.option_b}</p>
                <p className="mt-2 text-blue-400 font-medium">Chosen: {item.chosen}</p>
                <p className="text-sm mt-1">{item.reason}</p>
              </>
            )}
          </div>
        ))}
      </div>
    );
  };

  const tabs = [
    { id: 'Description', label: 'Description', content: project.description ? <p>{project.description}</p> : null },
    { id: 'problem', label: 'Problem Statement', content: project.problem_statement ? <p>{project.problem_statement}</p> : null },
    { id: 'architecture', label: 'Architecture', content: project.architecture_type ? <p className="font-mono text-blue-400">{project.architecture_type}</p> : null },
    { id: 'tools', label: 'Tools Used', content: renderList(project.tools_used) },
    { id: 'decisions', label: 'Engineering Decisions', content: renderList(project.engineering_decisions) },
    { id: 'tradeoffs', label: 'Tradeoffs', content: renderList(project.tradeoffs) },
    { id: 'challenges', label: 'Challenges', content: renderList(project.challenges) },
    { id: 'learnings', label: 'Learnings', content: renderList(project.learnings) },
    { id: 'impact', label: 'Impact', content: (
      project.impact_performance ? (
        <ul className="space-y-2">
          <li><strong>Performance:</strong> {project.impact_performance}</li>
          <li><strong>Quality:</strong> {project.impact_quality}</li>
          <li><strong>Cost:</strong> {project.impact_cost}</li>
        </ul>
      ) : null
    )},
  ].filter(tab => tab.content);

  const [activeTab, setActiveTab] = useState(tabs[0]?.id);

  if (tabs.length === 0) return null;

  return (
    <div className="glass-panel mt-8 overflow-hidden">
      <div className="flex overflow-x-auto border-b border-white/10 scrollbar-hide bg-black/30">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors relative ${
              activeTab === tab.id ? 'text-blue-400' : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500 rounded-t-full"></span>
            )}
          </button>
        ))}
      </div>
      <div className="p-6 text-gray-300 leading-relaxed min-h-[150px]">
        {tabs.find(t => t.id === activeTab)?.content}
      </div>
    </div>
  );
}
