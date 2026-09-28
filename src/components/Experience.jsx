import React from 'react';
import { Briefcase, Award, CheckCircle2, Calendar, Sparkles, Code2, Globe } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: 'Software Engineer Intern',
      company: 'True Knock Tech',
      period: 'Jul 2026 – Aug 2026',
      location: 'Remote / Hybrid',
      highlights: [
        'Developed and shipped new features for a live production application across 4 sprint cycles, collaborating closely with a cross-functional engineering team.',
        'Identified and resolved 15+ functional bugs through systematic testing and debugging, cutting post-deployment defects by 20%.',
        'Conducted peer code reviews and enforced coding standards during agile ceremonies, boosting sprint velocity by 15%.',
      ],
    },
  ];

  const certifications = [
    { title: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', icon: '☁️' },
    { title: 'Essentials of Solution Development in IT', issuer: 'NSQF Level 5 Certification', icon: '🛠️' },
    { title: 'C Programming Foundations', issuer: 'LinkedIn Learning', icon: '📜' },
    { title: 'Complete Web Development Course', issuer: 'Udemy', icon: '🌐' },
    { title: 'A1 Level German Certification', issuer: '160 Hours Language Training', icon: '🇩🇪' },
    { title: 'NoSQL Course Training', issuer: 'Infosys Springboard', icon: '🍃' },
    { title: 'INNOTECH Tech Fest Participant', issuer: 'College Tech Fest (2024 & 2025)', icon: '🏆' },
  ];

  return (
    <section className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
      <div className="section-header">
        <div className="section-subtitle">
          <Briefcase size={14} style={{ display: 'inline', marginRight: '6px' }} />
          Professional Experience & Credentials
        </div>
        <h2 className="section-title">
          Experience & <span className="text-gradient">Certifications</span>
        </h2>
        <p className="section-desc">
          My internship experience in software engineering alongside professional certifications and co-curricular achievements.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '36px',
        }}
        className="exp-grid"
      >
        {/* Left: Internship Experience */}
        <div>
          <h3 style={{ fontSize: '1.35rem', color: '#ffffff', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Briefcase size={20} color="var(--pink-light)" />
            Work Experience
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: '30px',
                  borderColor: 'var(--border-pink)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '12px',
                    marginBottom: '16px',
                  }}
                >
                  <div>
                    <h4 style={{ fontSize: '1.25rem', color: '#ffffff', marginBottom: '4px' }}>
                      {exp.role}
                    </h4>
                    <div style={{ color: 'var(--pink-light)', fontWeight: 600, fontSize: '0.96rem' }}>
                      {exp.company}
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '0.82rem',
                      fontFamily: 'var(--font-code)',
                      color: 'var(--purple-light)',
                      background: 'rgba(168, 85, 247, 0.1)',
                      padding: '6px 12px',
                      borderRadius: '8px',
                      border: '1px solid rgba(168, 85, 247, 0.2)',
                    }}
                  >
                    <Calendar size={14} />
                    {exp.period}
                  </div>
                </div>

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {exp.highlights.map((h, i) => (
                    <li
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '10px',
                        color: 'var(--text-secondary)',
                        fontSize: '0.94rem',
                        lineHeight: 1.6,
                      }}
                    >
                      <CheckCircle2 size={16} color="var(--pink-light)" style={{ flexShrink: 0, marginTop: '4px' }} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Certifications & Achievements */}
        <div>
          <h3 style={{ fontSize: '1.35rem', color: '#ffffff', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Award size={20} color="var(--purple-light)" />
            Certifications & Activities
          </h3>

          <div
            className="glass-card"
            style={{
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              borderColor: 'var(--border-purple)',
            }}
          >
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  transition: 'all 0.2s ease',
                }}
              >
                <span style={{ fontSize: '1.4rem' }}>{cert.icon}</span>
                <div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#ffffff' }}>
                    {cert.title}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {cert.issuer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 880px) {
          .exp-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
