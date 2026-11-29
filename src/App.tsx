import { useState } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Code2,
  GraduationCap,
  Mail,
  Menu,
  MonitorSmartphone,
  Send,
  Sparkles,
  X
} from 'lucide-react';

type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  stack: string[];
  live: string;
  github: string;
  server?: string;
  image: string;
  challenge: string;
  improvements: string;
  theme: string;
  mark: string;
};

const projects: Project[] = [
  {
    slug: 'geargrid',
    name: 'GearGrid',
    category: 'Full-stack Equipment Rental Marketplace',
    summary:
      'A full-stack equipment rental marketplace where owners can list their gear and customers can browse, book, and rent it for specific periods. GearGrid focuses on transparent rates, verified profiles, and a smooth booking experience.',
    stack: [
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'REST API'
    ],
    live: 'https://equipment-rental-platform-client-six.vercel.app/',
    github:
      'https://github.com/Habiba22Akter/equipment-rental-platform-client',
    server:
      'https://github.com/Habiba22Akter/equipment-rental-platform-server',
    image: '/projects/geargrid.png',
    challenge:
      'Building a complete equipment rental workflow, managing equipment listings and booking operations, integrating frontend and backend APIs, and maintaining a responsive and user-friendly experience.',
    improvements:
      'Enhance booking management, introduce advanced search and filtering, improve notification features, and expand the platform with additional rental management capabilities.',
    theme: 'blue',
    mark: 'GG'
  },
  {
    slug: 'bazar-dor',
    name: 'Bazar Dor',
    category: 'Full-stack web application',
    summary:
      'A product browsing experience designed to help users explore everyday products through a clean, responsive interface.',
    stack: ['Next.js', 'React', 'JavaScript', 'CSS', 'Better Auth'],
    live: 'https://bazar-dor-ten-livid.vercel.app/',
    github: 'https://github.com/Habiba22Akter/bazar-dor',
    image: '/projects/bazar-dor.png',
    challenge:
      'Building reusable product UI, organizing the App Router structure, and handling authentication consistently across local and deployed environments.',
    improvements:
      'Complete production authentication configuration, connect a verified product API, add search and filters, and improve accessibility and loading states.',
    theme: 'mint',
    mark: 'BD'
  },
  {
    slug: 'fitness-tracker',
    name: 'FitTrack',
    category: 'Fitness web application',
    summary:
      'A fitness-focused web app concept for presenting workout information and helping users keep their exercise routine organized.',
    stack: ['React', 'TypeScript', 'CSS', 'REST API'],
    live: 'https://fit-log-pi-nine.vercel.app/',
    github: 'https://github.com/Habiba22Akter/fit-log',
    image: '/projects/fittrack.png',
    challenge:
      'Keeping the interface easy to navigate on smaller screens and structuring components so workout information can be reused.',
    improvements:
      'Add user accounts, workout history, progress charts, and a verified backend for saving personal plans.',
    theme: 'lavender',
    mark: 'FT'
  },
  {
    slug: 'dev-stack',
    name: 'Dev Stack Builder',
    category: 'Interactive technology catalogue',
    summary:
      'A responsive React application that lets developers explore popular frontend, backend, database, programming language, styling, and DevOps technologies, then build a personalized development stack.',
    stack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Vite',
      'React Toastify',
      'JSON'
    ],
    live: 'https://ubiquitous-wisp-d3c212.netlify.app/',
    github: 'https://github.com/Habiba22Akter/A05-DevStack',
    image: '/projects/devstack.png',
    challenge:
      'Managing the available technology list and the user-selected stack, preventing duplicate selections, and providing clear feedback for add, remove, and clear actions.',
    improvements:
      'Add search and category filters, allow users to save or export their selected stack, and improve accessibility and persistence across sessions.',
    theme: 'blue',
    mark: 'DS'
  }
];

const skills = [
  {
    title: 'Frontend',
    items: [
      { name: 'HTML5', level: 90 },
      { name: 'CSS3', level: 86 },
      { name: 'JavaScript', level: 78 },
      { name: 'React', level: 76 },
      { name: 'Next.js', level: 68 },
      { name: 'TypeScript', level: 60 }
    ]
  },
  {
    title: 'Backend & Data',
    items: [
      { name: 'REST API integration', level: 72 },
      { name: 'MySQL', level: 60 },
      { name: 'Laravel', level: 55 },
      { name: 'Python / ML basics', level: 58 }
    ]
  },
  {
    title: 'Tools & Workflow',
    items: [
      { name: 'Git & GitHub', level: 72 },
      { name: 'Responsive UI', level: 85 },
      { name: 'Debugging', level: 70 },
      { name: 'Figma / UI handoff', level: 55 }
    ]
  }
];

const social = {
  github: 'https://github.com/Habiba22Akter',
  linkedin: 'https://www.linkedin.com/in/22-habiba-akter',
  facebook: 'https://www.facebook.com/habiba.shifa.jemi/'
};

function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const links = [
    { label: 'Home', href: '/#home' },
    { label: 'About', href: '/#about' },
    { label: 'Skills', href: '/#skills' },
    { label: 'Education', href: '/#education' },
    { label: 'Projects', href: '/#projects' },
    { label: 'Contact', href: '/#contact' }
  ];

  return (
    <header className="nav-wrap">
      <nav className="nav container">
        <Link
          className="brand"
          to="/#home"
          onClick={() => setOpen(false)}
        >
          <span className="brand-mark">H</span>
          <span>
            habiba<span className="brand-dot">.</span>
          </span>
        </Link>

        <button
          className="mobile-menu"
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${open ? 'is-open' : ''}`}>
          {links.map(link => (
            <a
              key={link.label}
              href={link.href}
              className={
                location.hash === link.href.slice(1) ? 'active' : ''
              }
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}

          <a
            className="nav-cta"
            href="/#contact"
            onClick={() => setOpen(false)}
          >
            Let's talk <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>
    </header>
  );
}

function SocialLinks() {
  return (
    <div className="socials">
      <a
        href={social.github}
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
      >
        <Code2 size={18} />
      </a>
      <a
        href={social.linkedin}
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
      >
        <BriefcaseBusiness size={18} />
      </a>
      <a
        href={social.facebook}
        target="_blank"
        rel="noreferrer"
        aria-label="Facebook"
      >
        <Send size={17} />
      </a>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  text
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">
        <span className="eyebrow-line" />
        {eyebrow}
      </span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="availability">
            <span />
            Available for opportunities
          </div>

          <p className="hero-intro">Hello, I'm</p>
          <h1>
            Habiba Akter<span className="blue-dot">.</span>
          </h1>
          <h2>
            Full Stack Developer{' '}
            <span className="muted">& Web Developer</span>
          </h2>

          <p className="hero-description">
            I build clean, responsive, and user-friendly web experiences.
            I enjoy turning ideas into practical digital products with
            thoughtful design and maintainable code.
          </p>

          <div className="hero-actions">
            <a
              className="button button-primary"
              href="/Habiba Akter Resume.pdf"
              download
            >
              Download Resume <ArrowDown size={17} />
            </a>
            <a className="button button-secondary" href="#projects">
              Explore Projects <ArrowRight size={17} />
            </a>
          </div>

          <div className="hero-social">
            <span>Find me on</span>
            <SocialLinks />
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow" />

          <div className="profile-frame">
            <div className="profile-top">
              <span />
              <span />
              <span />
              <p>HELLO, WORLD!</p>
            </div>

            <div className="profile-placeholder">
              <img
                src="/profile.jpg"
                alt="Habiba Akter"
                className="profile-photo"
              />
            </div>

            <div className="profile-caption">
              <div>
                <strong>Habiba Akter</strong>
                <span>Full Stack Developer</span>
              </div>
              <div className="caption-icon">
                <Code2 size={21} />
              </div>
            </div>
          </div>

          <div className="floating-card floating-code">
            <span className="float-icon">
              <Code2 size={17} />
            </span>
            <div>
              <strong>Clean code</strong>
              <small>Built with care</small>
            </div>
          </div>

          <div className="floating-card floating-responsive">
            <span className="float-icon green">
              <MonitorSmartphone size={17} />
            </span>
            <div>
              <strong>Responsive</strong>
              <small>Every screen</small>
            </div>
          </div>

          <div className="decor-dot dot-one" />
          <div className="decor-dot dot-two" />
        </div>
      </div>

      <a href="#about" className="scroll-cue">
        <span className="scroll-mouse" />
        Scroll to explore
      </a>
    </section>
  );
}

function About() {
  return (
    <section className="section section-soft" id="about">
      <div className="container about-grid">
        <div className="about-visual">
          <div className="about-shape">
            <div className="about-initials">
              HA<span>.</span>
            </div>
            <div className="about-sticker">
              <Sparkles size={17} /> Always learning
            </div>
          </div>

          <div className="experience-note">
            <strong>Curious by nature.</strong>
            <span>Developer by choice.</span>
          </div>
        </div>

        <div className="about-copy">
          <SectionHeading
            eyebrow="A little about me"
            title="Building with curiosity & purpose."
          />

          <p>
            I'm Habiba Akter, a B.Sc. Engineering graduate in
            Information and Communication Engineering (ICE) from
            Noakhali Science and Technology University (NSTU).
            I enjoy building modern, responsive, and user-friendly
            web applications and turning ideas into practical
            digital solutions.
          </p>

          <p>
            My interests include full-stack web development,
            frontend engineering, backend development, and exploring
            new technologies. I enjoy working with React, Next.js,
            TypeScript, Node.js, Express.js, and databases to build
            meaningful digital products.
          </p>

          <p>
            I also have an academic background in data analysis and
            machine learning through my undergraduate thesis research.
            I value continuous learning, problem-solving, teamwork,
            and collaboration, and I'm eager to grow as a software
            developer.
          </p>

          <div className="about-points">
            <div>
              <Check size={17} />
              <span>Thoughtful, user-first interfaces</span>
            </div>
            <div>
              <Check size={17} />
              <span>Continuous learning and growth</span>
            </div>
            <div>
              <Check size={17} />
              <span>Teamwork and clear communication</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHeading
          eyebrow="What I work with"
          title="Skills & technologies"
          text="A growing toolkit for building modern, reliable digital experiences."
        />

        <div className="skills-grid">
          {skills.map(group => (
            <article className="skill-card" key={group.title}>
              <div className="skill-card-head">
                <span className="skill-icon">
                  <Code2 size={20} />
                </span>
                <h3>{group.title}</h3>
              </div>

              {group.items.map(skill => (
                <div className="skill-row" key={skill.name}>
                  <div className="skill-label">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="skill-track">
                    <span style={{ width: `${skill.level}%` }} />
                  </div>
                </div>
              ))}
            </article>
          ))}
        </div>

        <p className="skills-note">
          Skill levels are approximate self-assessments and will grow
          with hands-on experience.
        </p>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section section-soft" id="education">
      <div className="container">
        <SectionHeading
          eyebrow="My background"
          title="Education & experience"
          text="My academic background and practical development experience."
        />

        <div className="timeline">
          <div className="timeline-icon">
            <GraduationCap size={23} />
          </div>

          <div className="timeline-card">
            <span className="timeline-date">Session 2020–2021</span>

            <h3>
              B.Sc. in Information and Communication Engineering
            </h3>

            <p className="timeline-place">
              Noakhali Science and Technology University (NSTU)
            </p>

            <p>
              Successfully completed my undergraduate degree in
              Information and Communication Engineering. Developed
              a foundation in computing, communication systems,
              software development, and machine learning through
              academic coursework and research.
            </p>

            <span className="timeline-tag">
              B.Sc. Engineering Graduate
            </span>
          </div>
        </div>

        <div className="experience-card">
          <div className="experience-icon">
            <BriefcaseBusiness size={21} />
          </div>

          <div>
            <h3>Project-based experience</h3>
            <p>
              Hands-on experience in developing full-stack web
              applications through personal and team projects.
              Experienced in building responsive interfaces,
              developing REST APIs, integrating databases,
              implementing authentication, and collaborating
              on software development projects.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectArt({ project }: { project: Project }) {
  return (
    <div className={`project-art art-${project.theme}`}>
      <img
        src={project.image}
        alt={`${project.name} website screenshot`}
        className="project-screenshot"
        loading="lazy"
      />
      <span className="art-badge">{project.mark}</span>
    </div>
  );
}

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects I've worked on"
          text="A selection of web development projects. Select a project to see screenshots, technologies, challenges, and future improvements."
        />

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.slug}>
              <ProjectArt project={project} />

              <div className="project-info">
                <div className="project-meta">
                  <span>{project.category}</span>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </div>

                <h3>{project.name}</h3>
                <p>{project.summary}</p>

                <div className="project-tags">
                  {project.stack.slice(0, 3).map(tag => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <Link
                  className="project-link"
                  to={`/projects/${project.slug}`}
                >
                  View project details <ArrowUpRight size={17} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-panel">
        <div className="contact-copy">
          <span className="eyebrow">
            <span className="eyebrow-line" />
            Get in touch
          </span>

          <h2>
            Have a project in mind?
            <br />
            <span>Let's make it happen.</span>
          </h2>

          <p>
            I'm always happy to connect about opportunities,
            collaborations, or interesting ideas. Send me a message
            and let's talk.
          </p>

          <a
            className="button button-light"
            href="mailto:habiba22akter39@gmail.com"
          >
            Say hello <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="contact-details">
          <a href="mailto:habiba22akter39@gmail.com">
            <span className="contact-icon">
              <Mail size={19} />
            </span>

            <span>
              <small>Email me at</small>
              <strong>habiba22akter39@gmail.com</strong>
            </span>

            <ArrowUpRight size={17} />
          </a>

          <div className="contact-detail-note">
            Available for opportunities, collaboration, and project
            discussions.
          </div>

          <div className="contact-social">
            <span>Follow along</span>
            <SocialLinks />
          </div>
        </div>

        <div className="contact-orb" />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Link className="brand" to="/#home">
          <span className="brand-mark">H</span>
          <span>
            habiba<span className="brand-dot">.</span>
          </span>
        </Link>

        <span>Designed & built with care by Habiba Akter.</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function ProjectDetails() {
  const slug = useLocation().pathname.split('/').filter(Boolean).pop();
  const project = projects.find(p => p.slug === slug);

  if (!project) {
    return (
      <>
        <Navbar />
        <main className="not-found container">
          <h1>Project not found</h1>
          <Link className="button button-primary" to="/#projects">
            Back to projects
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="detail-page container">
        <Link className="back-link" to="/#projects">
          <ArrowLeft size={17} /> Back to all projects
        </Link>

        <div className="detail-hero">
          <span className="eyebrow">
            <span className="eyebrow-line" />
            Project spotlight
          </span>

          <h1>
            {project.name}
            <span className="blue-dot">.</span>
          </h1>

          <p>{project.summary}</p>

          <div className="project-tags">
            {project.stack.map(tag => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          <ProjectArt project={project} />
        </div>

        <div className="detail-grid">
          <article className="detail-block">
            <span className="detail-number">01 / OVERVIEW</span>
            <h2>About the project</h2>
            <p>
              {project.summary} The focus is on a clear user experience,
              reusable structure, and a foundation that can be extended
              as requirements grow.
            </p>
          </article>

          <article className="detail-block">
            <span className="detail-number">02 / TECHNOLOGY</span>
            <h2>Main tech stack</h2>
            <div className="detail-stack">
              {project.stack.map(tag => (
                <span key={tag}>
                  <Check size={15} />
                  {tag}
                </span>
              ))}
            </div>
          </article>

          <article className="detail-block">
            <span className="detail-number">03 / CHALLENGES</span>
            <h2>Challenges faced</h2>
            <p>{project.challenge}</p>
          </article>

          <article className="detail-block">
            <span className="detail-number">04 / NEXT STEPS</span>
            <h2>Future improvements</h2>
            <p>{project.improvements}</p>
          </article>
        </div>

        <div className="detail-actions">
          {project.live && (
            <a
              className="button button-primary"
              href={project.live}
              target="_blank"
              rel="noreferrer"
            >
              View Live Website <ArrowUpRight size={17} />
            </a>
          )}

          <a
            className="button button-secondary"
            href={project.github}
            target="_blank"
            rel="noreferrer"
          >
            <Code2 size={17} />
            {project.server ? 'Client Repository' : 'GitHub Repository'}
            <ArrowUpRight size={16} />
          </a>

          {project.server && (
            <a
              className="button button-secondary"
              href={project.server}
              target="_blank"
              rel="noreferrer"
            >
              <Code2 size={17} />
              Server Repository
              <ArrowUpRight size={16} />
            </a>
          )}
        </div>

        {project.live && (
          <p className="placeholder-warning">
            Live demo and repository links are provided for this project.
          </p>
        )}
      </main>

      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects/:slug" element={<ProjectDetails />} />
    </Routes>
  );
}
