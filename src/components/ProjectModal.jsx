import React from 'react';
import { X, ExternalLink, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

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
        background: 'rgba(5, 5, 10, 0.85)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}
    >
      <div
        className="glass-card"
        style={{
          maxWidth: '720px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '32px',
          position: 'relative',
          borderColor: 'var(--border-pink)',
          animation: 'fadeIn 0.3s ease-out',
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
            width: '36px',
            height: '36px',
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
        <div style={{ marginBottom: '20px', paddingRight: '40px' }}>
          <span className="badge-pink" style={{ marginBottom: '10px' }}>
            {project.badge}
          </span>
          <h2 style={{ fontSize: '1.8rem', color: '#ffffff', marginBottom: '8px' }}>
            {project.title}
          </h2>
          <div style={{ fontSize: '0.85rem', color: 'var(--purple-light)', fontFamily: 'var(--font-code)' }}>
            Category: {project.category}
          </div>
        </div>

        {/* Banner Preview */}
        <div
          style={{
            borderRadius: '14px',
            overflow: 'hidden',
            marginBottom: '24px',
            height: '240px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <img
            src={project.image}
            alt={project.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* Full Description */}
        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ fontSize: '1.1rem', color: '#ffffff', marginBottom: '8px' }}>Overview</h4>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.98rem' }}>
            {project.fullDesc}
          </p>
        </div>

        {/* Tech Stack */}
        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ fontSize: '1.1rem', color: '#ffffff', marginBottom: '10px' }}>Technologies Used</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {project.techStack.map((tech, idx) => (
              <span
                key={idx}
                style={{
                  fontSize: '0.82rem',
                  fontFamily: 'var(--font-code)',
                  padding: '6px 14px',
                  borderRadius: '8px',
                  background: 'rgba(236, 72, 153, 0.1)',
                  border: '1px solid rgba(236, 72, 153, 0.25)',
                  color: 'var(--pink-light)',
                  fontWeight: 500,
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Key Highlights */}
        {project.highlights && (
          <div style={{ marginBottom: '24px' }}>
            <h4 style={{ fontSize: '1.1rem', color: '#ffffff', marginBottom: '12px' }}>Key Highlights</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {project.highlights.map((item, idx) => (
                <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                  <CheckCircle2 size={16} color="var(--purple-light)" style={{ flexShrink: 0 }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Editable Placeholder Note */}
        <div
          style={{
            padding: '12px 16px',
            background: 'rgba(245, 158, 11, 0.08)',
            border: '1px solid rgba(245, 158, 11, 0.25)',
            borderRadius: '10px',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <AlertCircle size={18} color="#fbbf24" style={{ flexShrink: 0 }} />
          <span style={{ fontSize: '0.8rem', color: '#fbbf24', fontFamily: 'var(--font-code)' }}>
            Note: GitHub repository URL, live demo link, and project asset paths are set to editable placeholders.
          </span>
        </div>

        {/* Modal Action Buttons */}
        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            style={{ flex: 1, justifyContent: 'center' }}
          >
            <GithubIcon size={18} />
            GitHub Repository
          </a>

          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ flex: 1, justifyContent: 'center' }}
          >
            <ExternalLink size={18} />
            Live Demo Preview
          </a>
        </div>
      </div>
    </div>
  );
}
