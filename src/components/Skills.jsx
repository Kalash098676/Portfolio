import React, { useState } from 'react';
import {
  Code,
  Globe,
  Database,
  BarChart3,
  Brain,
  Wrench,
  Sparkles,
  Terminal,
  Layers,
  Cpu
} from 'lucide-react';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Skills', icon: <Layers size={16} /> },
    { id: 'programming', label: 'Programming', icon: <Code size={16} /> },
    { id: 'web', label: 'Web Development', icon: <Globe size={16} /> },
    { id: 'databases', label: 'Databases', icon: <Database size={16} /> },
    { id: 'analytics', label: 'Data Analytics', icon: <BarChart3 size={16} /> },
    { id: 'ml', label: 'Machine Learning', icon: <Brain size={16} /> },
    { id: 'tools', label: 'Tools & Workflow', icon: <Wrench size={16} /> },
  ];

  const skillData = [
    // Programming
    { name: 'C', category: 'programming', tag: 'Core CS', desc: 'Procedural programming, memory management & algorithms', icon: '⚡' },
    { name: 'C++', category: 'programming', tag: 'OOP & DSA', desc: 'Object-oriented concepts, STL, competitive programming foundation', icon: '🚀' },
    { name: 'JavaScript', category: 'programming', tag: 'ES6+ Fullstack', desc: 'Async programming, DOM manipulation, modern JS standards', icon: '🟨' },
    { name: 'Python', category: 'programming', tag: 'Data & ML', desc: 'Data structures, automation, analytics & ML libraries', icon: '🐍' },

    // Web Development
    { name: 'HTML5', category: 'web', tag: 'Semantic Markup', desc: 'Accessible document structures, SEO, web standards', icon: '🌐' },
    { name: 'CSS3', category: 'web', tag: 'Styling & Layout', desc: 'Flexbox, CSS Grid, animations, glassmorphism, responsive UI', icon: '🎨' },
    { name: 'React', category: 'web', tag: 'Frontend Library', desc: 'Component architecture, hooks, state management, SPA routing', icon: '⚛️' },
    { name: 'Node.js', category: 'web', tag: 'Backend Runtime', desc: 'Server-side JavaScript, event loop, asynchronous IO', icon: '🟩' },
    { name: 'Express.js', category: 'web', tag: 'Web Framework', desc: 'RESTful API route handlers, middleware integration', icon: '🚂' },

    // Databases
    { name: 'MongoDB', category: 'databases', tag: 'NoSQL Database', desc: 'Document schemas, JSON queries, Mongoose ODM', icon: '🍃' },
    { name: 'SQL', category: 'databases', tag: 'Relational DB', desc: 'Complex joins, aggregation, schema design, queries', icon: '🛢️' },

    // Data Analytics
    { name: 'Excel', category: 'analytics', tag: 'Data Analysis', desc: 'Pivots, VLOOKUP, formulas, data cleaning & visualization', icon: '📊' },
    { name: 'Power BI', category: 'analytics', tag: 'Business Intelligence', desc: 'Interactive dashboards, DAX queries, visual data reports', icon: '📈' },
    { name: 'Pandas', category: 'analytics', tag: 'Python Library', desc: 'Dataframes, data cleaning, manipulation & transformation', icon: '🐼' },
    { name: 'NumPy', category: 'analytics', tag: 'Numeric Computing', desc: 'Multi-dimensional arrays, mathematical calculations', icon: '🔢' },
    { name: 'Matplotlib', category: 'analytics', tag: 'Visualization', desc: 'Plotting distribution charts, statistical graphs, visuals', icon: '🖼️' },

    // Machine Learning
    { name: 'Scikit-learn', category: 'ml', tag: 'ML Framework', desc: 'Classification, regression, clustering algorithms, pipeline', icon: '🤖' },
    { name: 'TensorFlow', category: 'ml', tag: 'Deep Learning', desc: 'Neural networks, tensor operations, model architectures', icon: '🧠' },
    { name: 'Model Evaluation', category: 'ml', tag: 'AI Metrics', desc: 'Confusion matrix, precision/recall, ROC-AUC, PCA tuning', icon: '🎯' },

    // Tools
    { name: 'Git', category: 'tools', tag: 'Version Control', desc: 'Branching, merging, commit workflows, history tracking', icon: '🌿' },
    { name: 'GitHub', category: 'tools', tag: 'Code Hosting', desc: 'Repository management, open-source collaboration, CI/CD', icon: '🐙' },
    { name: 'VS Code', category: 'tools', tag: 'Development IDE', desc: 'Custom environment, extensions, debugging tools', icon: '💻' },
  ];

  const filteredSkills = activeCategory === 'all'
    ? skillData
    : skillData.filter(s => s.category === activeCategory);

  return (
    <section id="skills" className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
      <div className="section-header">
        <div className="section-subtitle">
          <Sparkles size={14} style={{ display: 'inline', marginRight: '6px' }} />
          Tech Stack & Expertise
        </div>
        <h2 className="section-title">
          My <span className="text-gradient">Skills</span>
        </h2>
        <p className="section-desc">
          Organized breakdown of technical competencies, tools, frameworks, and analytics stacks I work with.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '10px',
          justifyContent: 'center',
          marginBottom: '40px',
        }}
      >
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 18px',
                borderRadius: '12px',
                border: isActive
                  ? '1px solid var(--pink-light)'
                  : '1px solid rgba(255, 255, 255, 0.08)',
                background: isActive
                  ? 'linear-gradient(135deg, rgba(236, 72, 153, 0.2) 0%, rgba(168, 85, 247, 0.2) 100%)'
                  : 'rgba(255, 255, 255, 0.03)',
                color: isActive ? '#ffffff' : 'var(--text-secondary)',
                fontWeight: isActive ? 600 : 500,
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: isActive ? '0 4px 15px rgba(236, 72, 153, 0.25)' : 'none',
              }}
            >
              {cat.icon}
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Skill Cards Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
          gap: '20px',
        }}
      >
        {filteredSkills.map((skill, index) => (
          <div
            key={index}
            className="glass-card"
            style={{
              padding: '22px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '12px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '1.4rem' }}>{skill.icon}</span>
                  <h3 style={{ fontSize: '1.2rem', color: '#ffffff' }}>{skill.name}</h3>
                </div>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontFamily: 'var(--font-code)',
                    padding: '3px 8px',
                    borderRadius: '6px',
                    background: 'rgba(236, 72, 153, 0.1)',
                    border: '1px solid rgba(236, 72, 153, 0.2)',
                    color: 'var(--pink-light)',
                  }}
                >
                  {skill.tag}
                </span>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                {skill.desc}
              </p>
            </div>

            <div
              style={{
                marginTop: '16px',
                paddingTop: '12px',
                borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
              }}
            >
              <span>CATEGORY</span>
              <span style={{ textTransform: 'uppercase', color: 'var(--purple-light)', fontWeight: 600 }}>
                {skill.category}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
