import React from 'react';
import { User, Code2, LineChart, BrainCircuit, GraduationCap, CheckCircle2, Sparkles } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: <GraduationCap size={24} color="var(--pink-light)" />,
      title: 'IT Engineering Student',
      subtitle: 'B.Tech in Information Technology',
      desc: 'Solid foundation in computer science core subjects, data structures, algorithms, and software design principles.',
    },
    {
      icon: <Code2 size={24} color="var(--purple-light)" />,
      title: 'Full Stack Web Dev',
      subtitle: 'React, Node.js, JS, C++',
      desc: 'Building responsive, scalable web applications with clean user interfaces and resilient backend systems.',
    },
    {
      icon: <LineChart size={24} color="var(--pink-light)" />,
      title: 'Data Analytics & Insights',
      subtitle: 'Python, SQL, Power BI, Excel',
      desc: 'Transforming raw dataset numbers into actionable business insights, visual dashboards, and analytical reports.',
    },
    {
      icon: <BrainCircuit size={24} color="var(--purple-light)" />,
      title: 'Machine Learning',
      subtitle: 'Scikit-learn, DNN, Evaluation',
      desc: 'Exploring predictive model architectures, feature engineering, and security analytics like intrusion detection.',
    },
  ];

  const coreStrengths = [
    'Clean, Modular & Maintainable Code',
    'Exploratory Data Analysis & Visualizations',
    'Interactive React Web App Development',
    'Machine Learning Pipeline Construction',
    'Relational (SQL) & NoSQL (MongoDB) Databases',
    'Analytical & Engineering Problem Solving',
  ];

  return (
    <section id="about" className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
      <div className="section-header">
        <div className="section-subtitle">
          <User size={14} style={{ display: 'inline', marginRight: '6px' }} />
          Get To Know Me
        </div>
        <h2 className="section-title">
          About <span className="text-gradient">Kalash Tyagi</span>
        </h2>
        <p className="section-desc">
          Passionate Information Technology student bridging the gap between web software development and data-driven intelligence.
        </p>
      </div>

      {/* Main Grid: Bio + Core Strengths */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '40px',
          marginBottom: '50px',
        }}
        className="about-grid"
      >
        {/* Left Bio Card */}
        <div className="glass-card" style={{ padding: '36px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '20px',
            }}
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: 'rgba(236, 72, 153, 0.15)',
                border: '1px solid var(--border-pink)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--pink-light)',
              }}
            >
              <Sparkles size={20} />
            </div>
            <h3 style={{ fontSize: '1.4rem' }}>Professional Profile</h3>
          </div>

          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '1.05rem', marginBottom: '20px' }}>
            Hello! I'm <strong>Kalash Tyagi</strong>, an Information Technology engineering student dedicated to leveraging technology to build intuitive applications and extract meaningful insights from complex datasets.
          </p>

          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '1.05rem', marginBottom: '20px' }}>
            My technical journey spans across <strong>Full Stack Web Development</strong> using modern tools like React, Node.js, JavaScript, and C++, alongside <strong>Data Analytics and Machine Learning</strong> using Python, SQL, Power BI, Excel, Pandas, and Scikit-learn.
          </p>

          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '1.05rem' }}>
            Whether designing responsive user interfaces, engineering backend endpoints, or evaluating machine learning intrusion detection models, I thrive on continuous learning and solving real-world challenges with elegant, efficient code.
          </p>
        </div>

        {/* Right Core Capabilities */}
        <div className="glass-card" style={{ padding: '36px', borderColor: 'var(--border-purple)' }}>
          <h3 style={{ fontSize: '1.3rem', marginBottom: '20px', color: '#ffffff' }}>
            Core Capabilities
          </h3>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {coreStrengths.map((strength, index) => (
              <li
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  color: 'var(--text-secondary)',
                  fontSize: '0.96rem',
                }}
              >
                <CheckCircle2 size={18} color="var(--pink-light)" style={{ flexShrink: 0 }} />
                <span>{strength}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 4 Feature Pillar Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '24px',
        }}
      >
        {highlights.map((item, idx) => (
          <div key={idx} className="glass-card" style={{ padding: '28px' }}>
            <div style={{ marginBottom: '16px' }}>{item.icon}</div>
            <h4 style={{ fontSize: '1.15rem', marginBottom: '6px', color: '#ffffff' }}>{item.title}</h4>
            <div
              style={{
                fontSize: '0.8rem',
                fontFamily: 'var(--font-code)',
                color: 'var(--pink-light)',
                marginBottom: '12px',
              }}
            >
              {item.subtitle}
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 880px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
