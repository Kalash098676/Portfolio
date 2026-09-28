import React, { useState } from 'react';
import { FolderGit2, ExternalLink, Eye, Sparkles, Server, Globe, Database, Brain, LineChart } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export const projectsData = [
  // WEB DEVELOPMENT (FRONTEND / FULL STACK)
  {
    id: 'campushub',
    title: 'CampusHub',
    category: 'Web Development',
    badge: 'Full Stack Website',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    shortDesc: 'A full-stack web application designed for campus community collaboration, student resource sharing, and event management.',
    fullDesc: 'CampusHub is a full-stack web application built to streamline student communication, announcements, study groups, campus events, and academic resource sharing in a clean, modern interactive platform.',
    techStack: ['JavaScript', 'React', 'Node.js', 'Express', 'MongoDB'],
    githubUrl: 'https://github.com/Kalash098676/camphub',
    demoUrl: null,
    highlights: [
      'Student announcements feed & forum discussions',
      'Campus events calendar and resource sharing',
      'Responsive user interface built with React',
    ],
  },
  {
    id: 'snapfeed',
    title: 'Snapfeed',
    category: 'Web Development',
    badge: 'Full Stack App',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1200&q=80',
    shortDesc: 'Photo-sharing application with image upload and management, supporting 100+ posts and auto-refreshing feed.',
    fullDesc: 'Built a full-stack photo-sharing application with image upload and management, plus an auto-refreshing feed supporting 100+ posts. Optimized the React.js client against the Express.js backend, cutting page load time by 30%.',
    techStack: ['React.js', 'Express.js', 'Node.js', 'MongoDB', 'JavaScript'],
    githubUrl: 'https://github.com/Kalash098676/snapFeed',
    demoUrl: 'https://snap-feed-yer8.vercel.app',
    highlights: [
      'Photo upload and management system',
      'Auto-refreshing feed supporting 100+ posts',
      'Cut page load time by 30% through client optimization',
    ],
  },
  {
    id: 'uiverse',
    title: 'Ui verse',
    category: 'Web Development',
    badge: 'Frontend UI',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
    shortDesc: 'Responsive UI showcase site with 20+ reusable, animated components, cutting reuse time for future projects by 40%.',
    fullDesc: 'Designed a responsive UI showcase site with 20+ reusable, animated components using clean HTML, CSS, and JavaScript, cutting reuse time for future web projects by 40%.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'UI/UX Design'],
    githubUrl: 'https://github.com/Kalash098676/UIverse',
    demoUrl: 'https://ui-verse-u4yt.vercel.app',
    highlights: [
      '20+ reusable, animated modern UI components',
      'Cut UI component reuse time by 40%',
      'Fully responsive glassmorphism layout',
    ],
  },
  {
    id: 'mohalla-mart',
    title: 'mohalla-Mart',
    category: 'Web Development',
    badge: 'Frontend & Web',
    image: '/assets/mohalla_mart.svg',
    shortDesc: 'Community marketplace website enabling local neighborhood commerce, product listings, and order tracking.',
    fullDesc: 'A local neighborhood e-commerce website designed to empower local vendors and residents with item listings, community marketplace updates, and interactive order tracking.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
    githubUrl: 'https://github.com/Kalash098676/mohalla-mart',
    demoUrl: null,
    highlights: [
      'Local neighborhood product catalog & marketplace website',
      'Order placement and vendor catalog display',
      'Clean responsive interactive web layout',
    ],
  },
  {
    id: 'fitness-website',
    title: 'Fitness Website',
    category: 'Web Development',
    badge: 'Frontend Only',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80',
    shortDesc: 'Responsive fitness website featuring 20+ workout plans, health content, and integrated chatbot for common queries.',
    fullDesc: 'Collaborated with a 4-person team to design and build a responsive fitness website featuring 20+ workout plans and health content. Integrated a chatbot for common user queries, cutting manual query-handling effort by 25%.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Chatbot Integration'],
    githubUrl: 'https://github.com/Kalash098676/fitness-website',
    demoUrl: 'https://fitness-vkhj.vercel.app',
    highlights: [
      '20+ workout plans and health content guides',
      'Integrated automated chatbot for user queries',
      'Cut manual query-handling effort by 25%',
    ],
  },
  {
    id: 'beauty-salon-website',
    title: 'Beauty Salon Website',
    category: 'Web Development',
    badge: 'Frontend Only',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80',
    shortDesc: 'Modern responsive frontend website for a beauty salon featuring service menus, booking layout, and gallery.',
    fullDesc: 'Designed and implemented a sleek, modern responsive frontend website for a beauty salon. Features service menus, price cards, appointment booking layout, and interactive image showcase gallery.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Responsive Web Design'],
    githubUrl: 'https://github.com/Kalash098676/beauty-salon-website',
    demoUrl: null,
    highlights: [
      'Service catalog & beauty appointment booking layout',
      'Interactive image gallery and treatment pricing',
      'Fully responsive mobile & desktop web design',
    ],
  },

  // BACKEND DEVELOPMENT
  {
    id: 'spotify-backend',
    title: 'Spotify Backend',
    category: 'Backend Development',
    badge: 'Pure Backend API',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    shortDesc: 'Spotify-inspired music streaming application backend with user authentication, playlist management, and 10+ REST APIs.',
    fullDesc: 'Built a Spotify-inspired streaming application backend end-to-end, including user authentication, playlist management, and playback logic for a 50+ track catalog. Designed and integrated 10+ REST API endpoints with Node.js and Express.js under 200ms average response time.',
    techStack: ['Node.js', 'Express.js', 'MongoDB', 'REST API Architecture'],
    githubUrl: 'https://github.com/Kalash098676/spotify_backend',
    demoUrl: 'https://spotify-backend-flax.vercel.app',
    highlights: [
      '10+ REST API endpoints with under 200ms average response time',
      'User authentication & JWT session management',
      '50+ track music catalog playback backend logic',
    ],
  },

  // DATA ANALYTICS / POWER BI / TABLEAU
  {
    id: 'real-estate-trends',
    title: 'SocialHub Real Estate Market Trends',
    category: 'Data Analytics',
    badge: 'Power BI & DAX',
    image: '/assets/data_analytics.jpg',
    shortDesc: 'Real Estate Market Trends report analyzing property pricing and demand patterns across property segments and locations.',
    fullDesc: 'Surfaced pricing and demand patterns across property segments and locations to support real estate investment decisions, by modeling and visualizing market data through DAX-driven Power BI reports.',
    techStack: ['Power BI', 'DAX', 'SQL', 'Data Modeling'],
    githubUrl: 'https://github.com/Kalash098676/codealpha_real_estate_market_trends',
    demoUrl: null,
    highlights: [
      'Property segment pricing & demand modeling',
      'Geographic market trend distribution',
      'DAX-driven interactive executive visuals',
    ],
  },
  {
    id: 'bank-loan-analysis',
    title: 'Bank Loan Analysis',
    category: 'Data Analytics',
    badge: 'Power BI & DAX',
    image: '/assets/data_analytics.jpg',
    shortDesc: 'Accelerated credit-risk review for loan officers by building an interactive Power BI dashboard with DAX-driven KPIs.',
    fullDesc: 'Accelerated credit-risk review for loan officers, cutting manual reporting time, by building an interactive Power BI dashboard with DAX-driven KPIs tracking loan applications, repayment rates, and borrower performance.',
    techStack: ['Power BI', 'DAX', 'SQL', 'Financial Analytics'],
    githubUrl: 'https://github.com/Kalash098676/Bank_loan_analysis',
    demoUrl: null,
    highlights: [
      'Accelerated credit-risk review workflow',
      'DAX KPIs for loan application & repayment rates',
      'Borrower performance segmentation dashboard',
    ],
  },
  {
    id: 'road-accident-trends',
    title: 'Road Accident Trends & Casualty Analysis',
    category: 'Data Analytics',
    badge: 'Data Analytics',
    image: '/assets/data_analytics.jpg',
    shortDesc: 'Interactive data dashboard analyzing road accident frequencies, casualty severity trends, and environmental factors.',
    fullDesc: 'Data analytics project analyzing road accident records, casualty severity levels, urban traffic spots, and environmental conditions to provide actionable insights for road safety planning.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Data Analytics', 'SQL'],
    githubUrl: 'https://github.com/Kalash098676/Road-Accident-Trends-Casualty-Analysis',
    demoUrl: null,
    highlights: [
      'Casualty severity distribution metrics',
      'Accident hotspot & environmental factor analysis',
      'Interactive data visual representation',
    ],
  },
  {
    id: 'ecommerce-interactive-dashboard',
    title: 'E-commerce Interactive Dashboard',
    category: 'Data Analytics',
    badge: 'Power BI',
    image: '/assets/data_analytics.jpg',
    shortDesc: 'Interactive Power BI dashboard rendering e-commerce sales performance, customer cohorts, and fulfillment metrics.',
    fullDesc: 'Comprehensive Power BI dashboard constructed from e-commerce transactional dataset tracking sales revenue growth, regional order fulfillment, customer retention cohorts, and product profitability.',
    techStack: ['Power BI', 'DAX', 'Excel', 'E-commerce Analytics'],
    githubUrl: 'https://github.com/Kalash098676/E-comerce-interactive-dashboard-dataset2-',
    demoUrl: null,
    highlights: [
      'Transactional sales revenue & cohort analysis',
      'Regional fulfillment & order volume metrics',
      'DAX measures & profit margin breakdowns',
    ],
  },
  {
    id: 'hr-analysis-dashboard',
    title: 'HR Analysis Dashboard',
    category: 'Data Analytics',
    badge: 'Tableau',
    image: '/assets/data_analytics.jpg',
    shortDesc: 'Tableau HR analysis dashboard examining employee retention rates, salary band distribution, and department performance.',
    fullDesc: 'Designed a Tableau HR analysis dashboard analyzing employee attrition trends, workforce demographics, and salary distributions to support proactive retention planning.',
    techStack: ['Tableau', 'Figma', 'HR Metrics'],
    githubUrl: 'https://github.com/Kalash098676/HR-analysis-Dashboard',
    demoUrl: null,
    highlights: [
      'Employee retention & attrition rate dashboards',
      'Departmental headcount & salary breakdown',
      'Tableau interactive visual filters',
    ],
  },

  // BUSINESS ANALYTICS (IN PROGRESS)
  {
    id: 'smart-waste-management',
    title: 'Smart Waste Management System',
    category: 'Business Analytics',
    badge: 'BA Project (In Progress)',
    image: '/assets/waste_management.jpg',
    shortDesc: 'Business Analytics project in progress focusing on urban waste collection optimization, route analysis, and fill level dashboards.',
    fullDesc: 'A Business Analytics project currently in progress focusing on urban waste collection optimization through data analysis, route planning algorithms, and real-time bin fill level visual dashboards.',
    techStack: ['Python', 'Power BI', 'SQL', 'Business Analytics', 'In Progress'],
    githubUrl: 'https://github.com/Kalash098676/smart-waste-management',
    demoUrl: null,
    highlights: [
      'Urban waste fill-level distribution analysis',
      'Route optimization & fleet status metrics',
      'Actionable business intelligence reporting',
    ],
  },

  // MACHINE LEARNING
  {
    id: 'ids-ciciot2023',
    title: 'Intrusion Detection System using CICIoT2023',
    category: 'Machine Learning',
    badge: 'AI & Security',
    image: '/assets/ids_ciciot.jpg',
    shortDesc: 'Machine learning cybersecurity project evaluating DNN, RNN, Random Forest, PCA feature reduction, and LSTM models.',
    fullDesc: 'An advanced machine learning cybersecurity project for IoT network protection using the CICIoT2023 dataset. Evaluates multiple classifier architectures including Deep Neural Networks (DNN), Recurrent Neural Networks (RNN), Long Short-Term Memory (LSTM), Random Forest, and Principal Component Analysis (PCA) feature reduction.',
    techStack: ['Python', 'Scikit-learn', 'TensorFlow', 'DNN', 'RNN', 'LSTM', 'Random Forest', 'PCA'],
    githubUrl: 'https://github.com/Kalash098676/intrusion-detection-ciciot2023',
    demoUrl: null,
    highlights: [
      'Multi-model evaluation (DNN, RNN, LSTM, Random Forest)',
      'PCA dimensionality reduction & feature selection',
      'IoT traffic packet anomaly detection',
    ],
  },
];

export default function Projects({ onSelectProject }) {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Web Development', 'Backend Development', 'Data Analytics', 'Business Analytics', 'Machine Learning'];

  const filteredProjects = filter === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === filter);

  return (
    <section id="projects" className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
      <div className="section-header">
        <div className="section-subtitle">
          <FolderGit2 size={14} style={{ display: 'inline', marginRight: '6px' }} />
          Portfolio Repositories & Work
        </div>
        <h2 className="section-title">
          Featured <span className="text-gradient">Projects</span>
        </h2>
        <p className="section-desc">
          Explore my featured work spanning Web Development, Backend REST APIs, Data Analytics, Business Analytics (In Progress), and Machine Learning.
        </p>
      </div>

      {/* Filter Category Tabs */}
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
          const isActive = filter === cat;
          return (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 20px',
                borderRadius: '12px',
                border: isActive ? '1px solid var(--pink-light)' : '1px solid rgba(255, 255, 255, 0.08)',
                background: isActive ? 'linear-gradient(135deg, rgba(236, 72, 153, 0.25) 0%, rgba(168, 85, 247, 0.25) 100%)' : 'rgba(255, 255, 255, 0.03)',
                color: isActive ? '#ffffff' : 'var(--text-secondary)',
                fontSize: '0.9rem',
                fontWeight: isActive ? 600 : 500,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: isActive ? '0 4px 15px rgba(236, 72, 153, 0.3)' : 'none',
              }}
            >
              {cat === 'Web Development' && <Globe size={15} />}
              {cat === 'Backend Development' && <Server size={15} />}
              {cat === 'Data Analytics' && <Database size={15} />}
              {cat === 'Business Analytics' && <LineChart size={15} />}
              {cat === 'Machine Learning' && <Brain size={15} />}
              {cat === 'All' && <Sparkles size={15} />}
              {cat}
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '28px',
        }}
        className="projects-grid"
      >
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="glass-card"
            style={{
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              borderRadius: '20px',
            }}
          >
            {/* Project Image Banner */}
            <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
              <img
                src={project.image}
                alt={project.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.5s ease',
                }}
                className="project-img"
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(7, 7, 12, 0.2) 0%, rgba(7, 7, 12, 0.85) 100%)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '16px',
                  left: '16px',
                }}
              >
                <span className="badge-pink">{project.badge}</span>
              </div>
            </div>

            {/* Content Body */}
            <div
              style={{
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                flexGrow: 1,
                justifyContent: 'space-between',
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: '1.25rem',
                    marginBottom: '10px',
                    color: '#ffffff',
                    lineHeight: 1.35,
                  }}
                >
                  {project.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--text-muted)',
                    lineHeight: 1.6,
                    marginBottom: '18px',
                  }}
                >
                  {project.shortDesc}
                </p>

                {/* Tech Badges */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '6px',
                    marginBottom: '20px',
                  }}
                >
                  {project.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontSize: '0.74rem',
                        fontFamily: 'var(--font-code)',
                        padding: '4px 10px',
                        borderRadius: '6px',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '16px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  gap: '10px',
                }}
              >
                <button
                  onClick={() => onSelectProject(project)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: 'rgba(236, 72, 153, 0.1)',
                    border: '1px solid var(--border-pink)',
                    color: 'var(--pink-light)',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <Eye size={14} />
                  View Details
                </button>

                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  {/* GitHub Repo Button */}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="View GitHub Repository"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      background: 'rgba(255, 255, 255, 0.06)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#ffffff',
                      fontSize: '0.8rem',
                      fontWeight: 500,
                      textDecoration: 'none',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <GithubIcon size={14} />
                    GitHub
                  </a>

                  {/* Live Demo Button */}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="View Live Demo"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        background: 'linear-gradient(135deg, #ec4899 0%, #a855f7 100%)',
                        color: '#ffffff',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        textDecoration: 'none',
                        transition: 'all 0.2s ease',
                        boxShadow: '0 2px 10px rgba(236, 72, 153, 0.3)',
                      }}
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .glass-card:hover .project-img {
          transform: scale(1.05);
        }
        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
