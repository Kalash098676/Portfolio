import React, { useState } from 'react';
import { Mail, MessageSquare, Copy, Check, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export default function Contact({ onShowToast }) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const contactEmail = 'kalashtyagi23339@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactEmail);
    setCopiedEmail(true);
    onShowToast('📋 Email copied to clipboard: ' + contactEmail);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
      <div className="section-header">
        <div className="section-subtitle">
          <MessageSquare size={14} style={{ display: 'inline', marginRight: '6px' }} />
          Get In Touch
        </div>
        <h2 className="section-title">
          Contact <span className="text-gradient">Me</span>
        </h2>
        <p className="section-desc">
          Have a project inquiry, internship opportunity, or data analytics proposal? I'd love to connect with you!
        </p>
      </div>

      <div style={{ maxWidth: '640px', margin: '0 auto' }}>
        <div
          className="glass-card"
          style={{
            padding: '40px',
            textAlign: 'center',
            borderColor: 'var(--border-pink)',
            boxShadow: '0 10px 40px -10px var(--pink-glow)',
          }}
        >
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.2) 0%, rgba(168, 85, 247, 0.2) 100%)',
              border: '1px solid var(--border-pink)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px',
              color: 'var(--pink-light)',
            }}
          >
            <Mail size={28} />
          </div>

          <h3 style={{ fontSize: '1.6rem', color: '#ffffff', marginBottom: '12px' }}>
            Let's Connect & Collaborate 👋
          </h3>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1rem', marginBottom: '28px' }}>
            I am open to full-stack web development roles, software engineering internships, and data analytics projects. Feel free to reach out directly via email or connect on LinkedIn and GitHub!
          </p>

          {/* Email Box */}
          <div
            style={{
              padding: '18px 24px',
              borderRadius: '16px',
              background: 'rgba(236, 72, 153, 0.08)',
              border: '1px solid var(--border-pink)',
              marginBottom: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Mail size={20} color="var(--pink-light)" />
              <span style={{ fontSize: '1.08rem', fontWeight: 600, color: '#ffffff', fontFamily: 'var(--font-code)' }}>
                {contactEmail}
              </span>
            </div>
            <button
              onClick={handleCopyEmail}
              title="Copy email to clipboard"
              className="btn-outline-pink"
              style={{
                padding: '8px 16px',
                fontSize: '0.85rem',
                borderRadius: '10px',
              }}
            >
              {copiedEmail ? <Check size={16} color="#10b981" /> : <Copy size={16} />}
              {copiedEmail ? 'Copied!' : 'Copy Email'}
            </button>
          </div>

          {/* Social Profiles */}
          <div>
            <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '16px', fontWeight: 600, letterSpacing: '0.05em' }}>
              CONNECT ON SOCIAL PROFILES
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
              <a
                href="https://github.com/Kalash098676"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                title="GitHub Profile (Kalash098676)"
                style={{ width: '52px', height: '52px' }}
              >
                <GithubIcon size={24} />
              </a>

              <a
                href="https://www.linkedin.com/in/kalash-tyagi-72a16b333/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                title="LinkedIn Profile"
                style={{ width: '52px', height: '52px' }}
              >
                <LinkedinIcon size={24} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
