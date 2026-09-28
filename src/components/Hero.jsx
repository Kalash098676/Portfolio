import React from 'react';
import { ArrowRight, Mail, FileText, Sparkles, Terminal, Code2, Database, Brain, Cpu } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export default function Hero({ onOpenResume }) {
  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        paddingTop: 'calc(var(--nav-height) + 40px)',
        paddingBottom: '80px',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          padding: '0 24px',
          width: '100%',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '50px',
            alignItems: 'center',
          }}
          className="hero-grid"
        >
          {/* Hero Content Left */}
          <div>
            {/* Welcome Pill */}
            <div
              className="badge-pink"
              style={{
                marginBottom: '20px',
                padding: '8px 18px',
                fontSize: '0.9rem',
              }}
            >
              <Sparkles size={16} />
              Welcome to my portfolio
            </div>

            {/* Greeting & Headline */}
            <h2
              style={{
                fontSize: '1.5rem',
                color: 'var(--text-secondary)',
                fontWeight: 500,
                marginBottom: '8px',
              }}
            >
              Hi, I'm <span style={{ color: '#ffffff', fontWeight: 700 }}>Kalash Tyagi</span> 👋
            </h2>

            <h1
              style={{
                fontSize: '3.4rem',
                lineHeight: 1.15,
                fontWeight: 800,
                marginBottom: '24px',
                letterSpacing: '-0.03em',
              }}
              className="hero-title"
            >
              Full Stack <span className="text-gradient-pink">Developer</span> & <br />
              <span className="text-gradient-purple">Data Analyst</span>
            </h1>

            {/* Short Introduction */}
            <p
              style={{
                fontSize: '1.12rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                marginBottom: '36px',
                maxWidth: '560px',
              }}
            >
              I am an IT Engineering student passionate about crafting high-performance web applications, uncovering insights through data analytics, and implementing machine learning solutions to solve real-world problems.
            </p>

            {/* CTA Buttons */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '14px',
                marginBottom: '40px',
              }}
            >
              <a href="#projects" className="btn-primary">
                View My Projects
                <ArrowRight size={18} />
              </a>

              <a href="#contact" className="btn-secondary">
                <Mail size={18} />
                Contact Me
              </a>

              <button onClick={onOpenResume} className="btn-outline-pink">
                <FileText size={18} />
                Download Resume
              </button>
            </div>

            {/* Social Links */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                paddingTop: '20px',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                CONNECT WITH ME:
              </span>
              <div style={{ display: 'flex', gap: '12px' }}>
                <a
                  href="https://github.com/Kalash098676"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="social-icon-btn"
                  title="GitHub Profile (Kalash098676)"
                >
                  <GithubIcon size={20} />
                </a>

                <a
                  href="https://www.linkedin.com/in/kalash-tyagi-72a16b333/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="social-icon-btn"
                  title="LinkedIn Profile"
                >
                  <LinkedinIcon size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Hero Visual Right */}
          <div style={{ position: 'relative' }} className="hero-visual-container">
            {/* Ambient Background Glow */}
            <div
              style={{
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                bottom: '-20px',
                left: '-20px',
                background: 'radial-gradient(circle, rgba(236, 72, 153, 0.25) 0%, rgba(168, 85, 247, 0.2) 50%, rgba(0,0,0,0) 80%)',
                borderRadius: '30px',
                filter: 'blur(30px)',
                zIndex: -1,
              }}
            />

            {/* Hero Main Visual Glass Card */}
            <div
              className="glass-card animate-float"
              style={{
                padding: '16px',
                position: 'relative',
                overflow: 'hidden',
                borderColor: 'rgba(236, 72, 153, 0.3)',
              }}
            >
              {/* Header Terminal Bar */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 12px',
                  marginBottom: '12px',
                  background: 'rgba(0, 0, 0, 0.4)',
                  borderRadius: '10px',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                }}
              >
                <div style={{ display: 'flex', gap: '6px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }} />
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b' }} />
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10b981' }} />
                </div>
                <div
                  style={{
                    fontSize: '0.75rem',
                    fontFamily: 'var(--font-code)',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <Terminal size={14} color="var(--pink-light)" />
                  kalash@workstation:~
                </div>
                <span className="badge-pink" style={{ padding: '2px 8px', fontSize: '0.7rem' }}>
                  ONLINE
                </span>
              </div>

              {/* Developer Image Artwork */}
              <div
                style={{
                  position: 'relative',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  maxHeight: '380px',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                <img
                  src="/assets/hero_visual.jpg"
                  alt="Kalash Tyagi Developer Workspace"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(7, 7, 12, 0.1) 0%, rgba(7, 7, 12, 0.75) 100%)',
                  }}
                />
              </div>

              {/* Interactive Code Overlay Box */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '24px',
                  left: '24px',
                  right: '24px',
                  background: 'rgba(12, 12, 22, 0.92)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid var(--border-pink)',
                  borderRadius: '14px',
                  padding: '16px',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '8px',
                  }}
                >
                  <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--pink-light)', fontFamily: 'var(--font-code)' }}>
                    const dev = new Developer('Kalash Tyagi');
                  </span>
                  <Code2 size={16} color="var(--purple-light)" />
                </div>
                <div
                  style={{
                    fontSize: '0.78rem',
                    fontFamily: 'var(--font-code)',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.5,
                  }}
                >
                  <div><span style={{ color: '#ec4899' }}>focus:</span> ['Web Development', 'Data Analytics', 'ML']</div>
                  <div><span style={{ color: '#a855f7' }}>status:</span> 'Building & Optimizing Real-World Apps'</div>
                </div>
              </div>
            </div>

            {/* Floating Floating Feature Pills */}
            <div
              className="glass-card"
              style={{
                position: 'absolute',
                top: '-15px',
                left: '-20px',
                padding: '10px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                borderRadius: '12px',
                borderColor: 'var(--border-pink)',
                boxShadow: '0 8px 24px rgba(236, 72, 153, 0.25)',
              }}
            >
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: 'rgba(236, 72, 153, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--pink-light)',
                }}
              >
                <Cpu size={18} />
              </div>
              <div>
                <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#ffffff' }}>Web Developer</div>
              </div>
            </div>

            <div
              className="glass-card"
              style={{
                position: 'absolute',
                bottom: '120px',
                right: '-25px',
                padding: '10px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                borderRadius: '12px',
                borderColor: 'var(--border-purple)',
                boxShadow: '0 8px 24px rgba(168, 85, 247, 0.25)',
              }}
            >
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: 'rgba(168, 85, 247, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--purple-light)',
                }}
              >
                <Database size={18} />
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>ANALYTICS</div>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#ffffff' }}>Python | Power BI | SQL</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .social-icon-btn {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .social-icon-btn:hover {
          background: rgba(236, 72, 153, 0.15);
          border-color: var(--pink-light);
          color: var(--pink-light);
          transform: translateY(-3px);
          box-shadow: 0 4px 15px rgba(236, 72, 153, 0.3);
        }

        @media (max-width: 960px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .hero-title {
            font-size: 2.5rem !important;
          }
          .hero-visual-container {
            margin-top: 20px;
          }
        }
      `}</style>
    </section>
  );
}
