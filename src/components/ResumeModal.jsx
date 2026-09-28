import React from 'react';
import { X, Download, FileText, ExternalLink, GraduationCap, Code, Database, Sparkles, Briefcase, Award } from 'lucide-react';

export default function ResumeModal({ isOpen, onClose, onShowToast }) {
  if (!isOpen) return null;

  const handleDownload = () => {
    onShowToast('📄 Resume download triggered! (Kalash Tyagi Resume PDF)');
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        background: 'rgba(5, 5, 10, 0.88)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}
    >
      <div
        className="glass-card"
        style={{
          maxWidth: '840px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '36px',
          position: 'relative',
          borderColor: 'var(--border-pink)',
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            color: '#ffffff',
            width: '38px',
            height: '38px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div className="badge-pink" style={{ marginBottom: '8px' }}>
              <FileText size={14} /> Resume Executive Summary
            </div>
            <h2 style={{ fontSize: '2rem', color: '#ffffff' }}>Kalash Tyagi</h2>
            <div style={{ color: 'var(--pink-light)', fontSize: '0.95rem', fontWeight: 600 }}>
              Full Stack Developer & Data Analyst | IT Engineering Student
            </div>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              📞 +91 9319854302 | ✉️ kalashtyagi23339@gmail.com | 🌐 GitHub: Kalash098676
            </div>
          </div>

          <button onClick={handleDownload} className="btn-primary" style={{ padding: '10px 20px', fontSize: '0.9rem' }}>
            <Download size={16} /> Download Resume PDF
          </button>
        </div>

        {/* Resume Preview Box */}
        <div
          style={{
            background: 'rgba(10, 10, 18, 0.8)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '14px',
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
          }}
        >
          {/* Summary */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '1.1rem', marginBottom: '8px', borderBottom: '1px solid var(--border-pink)', paddingBottom: '6px' }}>
              Professional Summary
            </h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.6 }}>
              Full-Stack Developer (MERN) & Data Analyst pursuing B.Tech Information Technology. Experienced in leading end-to-end development of production web applications (React, Node.js, Express, MongoDB) and building automated KPI-driven dashboards in Power BI and Tableau. AWS Certified Cloud Practitioner with strong expertise in REST API design, DAX data modeling, SQL queries, and machine learning.
            </p>
          </div>

          {/* Experience */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '1.1rem', marginBottom: '10px', borderBottom: '1px solid var(--border-purple)', paddingBottom: '6px' }}>
              Work Experience
            </h4>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: '6px' }}>
              <div>
                <strong style={{ color: '#ffffff', fontSize: '1rem' }}>Software Engineer Intern</strong> — <span style={{ color: 'var(--pink-light)' }}>True Knock Tech</span>
              </div>
              <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.85rem', color: 'var(--purple-light)' }}>
                Jul 2026 – Aug 2026
              </div>
            </div>
            <ul style={{ listStyle: 'disc', paddingLeft: '20px', color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>
              <li>Developed and shipped new features for live production app across 4 sprint cycles.</li>
              <li>Identified & resolved 15+ functional bugs, cutting post-deployment defects by 20%.</li>
              <li>Enforced coding standards during peer code reviews, boosting sprint velocity by 15%.</li>
            </ul>
          </div>

          {/* Education */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '1.1rem', marginBottom: '10px', borderBottom: '1px solid var(--border-pink)', paddingBottom: '6px' }}>
              Education
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span><strong style={{ color: '#ffffff' }}>B.Tech in Information Technology</strong> — KIET Group of Institutions (80.5%)</span>
                <span style={{ fontFamily: 'var(--font-code)', color: 'var(--pink-light)' }}>2023 – 2027</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span><strong style={{ color: '#ffffff' }}>Class XII</strong> — Fatima Convent Sr. Sec. School (88%)</span>
                <span style={{ fontFamily: 'var(--font-code)', color: 'var(--text-muted)' }}>2023</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span><strong style={{ color: '#ffffff' }}>Class X</strong> — Fatima Convent Sr. Sec. School (91.12%)</span>
                <span style={{ fontFamily: 'var(--font-code)', color: 'var(--text-muted)' }}>2021</span>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '1.1rem', marginBottom: '10px', borderBottom: '1px solid var(--border-purple)', paddingBottom: '6px' }}>
              Technical Skills Summary
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px', fontSize: '0.88rem' }}>
              <div><span style={{ color: 'var(--pink-light)', fontWeight: 600 }}>Languages:</span> JavaScript, C++, C, Python, SQL</div>
              <div><span style={{ color: 'var(--purple-light)', fontWeight: 600 }}>Frontend & Backend:</span> React.js, Node.js, Express.js, HTML, CSS, REST APIs</div>
              <div><span style={{ color: 'var(--pink-light)', fontWeight: 600 }}>BI & Analytics:</span> Power BI (DAX), Tableau, Figma, Advanced Excel, Pandas, NumPy</div>
              <div><span style={{ color: 'var(--purple-light)', fontWeight: 600 }}>Databases & Cloud:</span> MongoDB, MySQL, AWS Certified Cloud Practitioner</div>
            </div>
          </div>

          {/* Key Featured Projects */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '1.1rem', marginBottom: '10px', borderBottom: '1px solid var(--border-pink)', paddingBottom: '6px' }}>
              Featured Full Stack & Analytics Projects
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '10px', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              <div>• <strong>Spotify Backend:</strong> 10+ REST APIs (&lt;200ms) with React & Node.js</div>
              <div>• <strong>Snapfeed:</strong> Photo sharing app cut load time by 30%</div>
              <div>• <strong>Bank Loan Analysis:</strong> Power BI & DAX credit-risk review dashboard</div>
              <div>• <strong>HR Analytics Dashboard:</strong> Tableau & Figma employee retention report</div>
              <div>• <strong>Blinkit Sales Analysis:</strong> SQL & Power BI quick-commerce report</div>
              <div>• <strong>Intrusion Detection System:</strong> CICIoT2023 ML models (DNN, RNN, Random Forest)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
