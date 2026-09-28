import React from 'react';
import { Compass, Flame, Rocket, Code, Database, Sparkles, CheckCircle } from 'lucide-react';

export default function LearningBuilding() {
  const currentFocusAreas = [
    {
      title: 'Advanced React & Full Stack Architecture',
      desc: 'Building responsive, scalable web applications with serverless architecture and optimized state management.',
      status: 'Active Daily Focus',
      icon: <Code size={20} color="var(--pink-light)" />,
    },
    {
      title: 'Machine Learning Model Optimization',
      desc: 'Deepening knowledge in neural network hyperparameter tuning, feature engineering, and evaluating IoT security classifiers.',
      status: 'Active Daily Focus',
      icon: <Flame size={20} color="var(--purple-light)" />,
    },
    {
      title: 'Data Analytics & Interactive Dashboards',
      desc: 'Designing end-to-end data pipelines, exploratory notebooks in Pandas/SQL, and executive Power BI dashboards.',
      status: 'Active Project Work',
      icon: <Database size={20} color="var(--pink-light)" />,
    },
    {
      title: 'Open Source & Continuous Learning',
      desc: 'Exploring modern open-source web ecosystems, competitive coding, and system design patterns.',
      status: 'Ongoing Pursuit',
      icon: <Rocket size={20} color="var(--purple-light)" />,
    },
  ];

  return (
    <section className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
      <div className="section-header">
        <div className="section-subtitle">
          <Compass size={14} style={{ display: 'inline', marginRight: '6px' }} />
          Growth & Roadmap
        </div>
        <h2 className="section-title">
          Learning & <span className="text-gradient">Building</span>
        </h2>
        <p className="section-desc">
          A transparent look at my ongoing technical journey, active project pursuits, and engineering focus.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
        }}
      >
        {currentFocusAreas.map((area, idx) => (
          <div
            key={idx}
            className="glass-card"
            style={{
              padding: '28px',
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
                  marginBottom: '16px',
                }}
              >
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    background: 'rgba(236, 72, 153, 0.12)',
                    border: '1px solid var(--border-pink)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {area.icon}
                </div>
                <span className="badge-purple" style={{ fontSize: '0.75rem' }}>
                  {area.status}
                </span>
              </div>

              <h3 style={{ fontSize: '1.15rem', color: '#ffffff', marginBottom: '10px' }}>
                {area.title}
              </h3>

              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                {area.desc}
              </p>
            </div>

            <div
              style={{
                marginTop: '20px',
                paddingTop: '12px',
                borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.8rem',
                color: 'var(--pink-light)',
                fontWeight: 600,
              }}
            >
              <CheckCircle size={14} />
              In Active Development
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
