import React from 'react';
import { GraduationCap, BookOpen, Calendar, MapPin, Award, CheckCircle2 } from 'lucide-react';

export default function Education() {
  const educationList = [
    {
      degree: 'B.Tech in Information Technology',
      institution: 'KIET Group of Institutions',
      score: '80.5% Aggregate Score',
      period: '2023 – 2027',
      status: 'Currently Pursuing - Senior Year',
      type: 'Undergraduate Engineering',
    },
    {
      degree: 'Higher Secondary (Class XII)',
      institution: 'Fatima Convent Sr. Sec. School',
      score: '88% Score',
      period: '2023',
      status: 'ICSE Board Certification',
      type: 'Senior Secondary Education',
    },
    {
      degree: 'Lower Secondary (Class X)',
      institution: 'Fatima Convent Sr. Sec. School',
      score: '91.12% Score',
      period: '2021',
      status: 'ICSE Board Certification',
      type: 'Secondary Education',
    },
  ];

  const coursework = [
    'Data Structures & Algorithms (DSA)',
    'Object-Oriented Programming (C++)',
    'Database Management Systems (DBMS & SQL)',
    'Web Development & REST API Design',
    'Operating Systems & Computer Networks',
    'Data Analytics, DAX & Power BI Modeling',
    'Machine Learning & Software Engineering',
  ];

  return (
    <section id="education" className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
      <div className="section-header">
        <div className="section-subtitle">
          <GraduationCap size={14} style={{ display: 'inline', marginRight: '6px' }} />
          Academic Qualification
        </div>
        <h2 className="section-title">
          My <span className="text-gradient">Education</span>
        </h2>
        <p className="section-desc">
          Solid academic foundation in Information Technology Engineering and secondary education excellence.
        </p>
      </div>

      <div style={{ maxWidth: '920px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {educationList.map((edu, idx) => (
          <div
            key={idx}
            className="glass-card"
            style={{
              padding: '30px',
              borderColor: idx === 0 ? 'var(--border-pink)' : 'var(--border-color)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: '20px',
                flexWrap: 'wrap',
                marginBottom: '14px',
              }}
            >
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: idx === 0
                      ? 'linear-gradient(135deg, rgba(236, 72, 153, 0.2) 0%, rgba(168, 85, 247, 0.2) 100%)'
                      : 'rgba(255, 255, 255, 0.05)',
                    border: idx === 0 ? '1px solid var(--border-pink)' : '1px solid rgba(255, 255, 255, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--pink-light)',
                    flexShrink: 0,
                  }}
                >
                  <GraduationCap size={24} />
                </div>

                <div>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '4px' }}>
                    <span className="badge-purple" style={{ fontSize: '0.75rem', padding: '2px 10px' }}>
                      {edu.status}
                    </span>
                    <span className="badge-pink" style={{ fontSize: '0.75rem', padding: '2px 10px' }}>
                      {edu.score}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.35rem', color: '#ffffff', lineHeight: 1.3 }}>
                    {edu.degree}
                  </h3>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '0.88rem',
                  fontFamily: 'var(--font-code)',
                  color: 'var(--pink-light)',
                  background: 'rgba(236, 72, 153, 0.08)',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  border: '1px solid rgba(236, 72, 153, 0.2)',
                }}
              >
                <Calendar size={14} />
                {edu.period}
              </div>
            </div>

            <div style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-secondary)', paddingLeft: '64px' }}>
              {edu.institution}
            </div>
          </div>
        ))}

        {/* Coursework Box */}
        <div className="glass-card" style={{ padding: '30px', borderColor: 'var(--border-purple)' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: '16px',
              fontSize: '1.15rem',
              color: '#ffffff',
              fontWeight: 600,
            }}
          >
            <BookOpen size={20} color="var(--purple-light)" />
            Core Academic Engineering Coursework
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {coursework.map((course, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 14px',
                  borderRadius: '8px',
                  background: 'rgba(168, 85, 247, 0.08)',
                  border: '1px solid rgba(168, 85, 247, 0.2)',
                  fontSize: '0.88rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <Award size={14} color="var(--pink-light)" />
                {course}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
