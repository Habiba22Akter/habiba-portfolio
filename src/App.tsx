import { useLayoutEffect, useState } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bug,
  BriefcaseBusiness,
  Check,
  Code2,
  GraduationCap,
  Mail,
  Menu,
  MonitorSmartphone,
  Moon,
  Send,
  Sun,
  type LucideIcon,
  X
} from 'lucide-react';
import {
  siBootstrap,
  siCss,
  siExpress,
  siFigma,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siLaravel,
  siMongodb,
  siMysql,
  siNetlify,
  siNextdotjs,
  siNodedotjs,
  siPython,
  siReact,
  siTypescript,
  siVercel
} from 'simple-icons';

type SkillLogo = {
  title: string;
  hex: string;
  path: string;
};

type SkillItem = {
  name: string;
  logos?: SkillLogo[];
  icon?: LucideIcon;
};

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
    slug: 'mednexa',
    name: 'Mednexa',
    category: 'Healthcare discovery & appointment platform',
    summary:
      'A healthcare platform where patients can discover specialists, compare profiles and appointment details, book visits, manage appointments, and track payments. Providers can manage availability, while administrators review listings and transactions.',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Google OAuth',
      'Stripe Checkout',
      'ImgBB',
      'SMTP'
    ],
    live: 'https://client-five-black-11.vercel.app/',
    github: 'https://github.com/Habiba22Akter/Mednexa',
    image: '/projects/Mednexa.png',
    challenge:
      'Connecting specialist discovery, patient bookings, provider availability, payment tracking, and administration in one multi-role platform.',
    improvements:
      'Continue refining specialist discovery, appointment management, and care-journey tools as the platform grows.',
    theme: 'mint',
    mark: 'MN'
  },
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
      { name: 'HTML5', logos: [siHtml5] },
      { name: 'CSS3', logos: [siCss] },
      { name: 'Bootstrap', logos: [siBootstrap] },
      { name: 'JavaScript', logos: [siJavascript] },
      { name: 'React', logos: [siReact] },
      { name: 'Next.js', logos: [siNextdotjs] },
      { name: 'TypeScript', logos: [siTypescript] }
    ]
  },
  {
    title: 'Backend & Data',
    items: [
      { name: 'Node.js', logos: [siNodedotjs] },
      { name: 'Express.js', logos: [siExpress] },
      { name: 'MongoDB', logos: [siMongodb] },
      { name: 'REST API integration', icon: Code2 },
      { name: 'MySQL', logos: [siMysql] },
      { name: 'Laravel', logos: [siLaravel] },
      { name: 'Python / ML basics', logos: [siPython] }
    ]
  },
  {
    title: 'Tools & Workflow',
    items: [
      { name: 'Git', logos: [siGit] },
      { name: 'GitHub', logos: [siGithub] },
      { name: 'Responsive UI', icon: MonitorSmartphone },
      { name: 'Debugging', icon: Bug },
      { name: 'Figma / UI handoff', logos: [siFigma] },
      { name: 'Vercel', logos: [siVercel] },
      { name: 'Netlify', logos: [siNetlify] }
    ]
  }
] satisfies { title: string; items: SkillItem[] }[];

const social = {
  github: 'https://github.com/Habiba22Akter',
  linkedin: 'https://www.linkedin.com/in/22-habiba-akter',
  facebook: 'https://www.facebook.com/habiba.shifa.jemi/'
};

function Navbar() {
  const [open, setOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(
    () => window.localStorage.getItem('habiba-portfolio-theme') === 'dark'
  );
  const location = useLocation();

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light';
  }, [darkMode]);

  const toggleTheme = () => {
    const nextDarkMode = !darkMode;
    window.localStorage.setItem(
      'habiba-portfolio-theme',
      nextDarkMode ? 'dark' : 'light'
    );
    document.documentElement.dataset.theme = nextDarkMode ? 'dark' : 'light';
    setDarkMode(nextDarkMode);
  };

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
          Habiba<span className="brand-dot">.</span>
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
        </div>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            type="button"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={darkMode}
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={toggleTheme}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            className="nav-cta"
            href="/#contact"
            onClick={() => setOpen(false)}
          >
            Hire Me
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
          <p className="hero-intro">HELLO, I'M</p>
          <h1>
            Habiba Akter
          </h1>
          <h2>
            Full Stack Developer (MERN)
          </h2>

          <p className="hero-description">
            A B.Sc. Engineering graduate in Information and Communication
            Engineering, passionate about building modern, responsive and
            user-friendly web applications.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore Projects <ArrowRight size={17} />
            </a>
            <a
              className="button button-navy"
              href="/Full%20Stack%20Dev(MERN)_Habiba_Akter_Resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              View Resume <ArrowUpRight size={17} />
            </a>
            <a
              className="button button-secondary"
              href="/Full%20Stack%20Dev(MERN)_Habiba_Akter_Resume.pdf"
              download="Full Stack Dev(MERN)_Habiba_Akter_Resume.pdf"
            >
              Download Resume <ArrowDown size={17} />
            </a>
          </div>

          <div className="hero-social">
            <span>Find me on</span>
            <SocialLinks />
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow" />
          <div className="hero-portrait">
            <img src="/profile.jpg" alt="Habiba Akter" />
          </div>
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
        <div className="about-heading">
          <SectionHeading
            eyebrow="A little about me"
            title="Building with curiosity & purpose."
          />
        </div>

        <div className="about-copy">
          <p>
            I'm Habiba Akter, a B.Sc. Engineering graduate in Information
            and Communication Engineering from Noakhali Science and
            Technology University. I enjoy turning ideas into modern,
            responsive web applications with thoughtful design and
            maintainable code.
          </p>

          <p>
            My work and interests span frontend and full-stack development.
            I build with React, Next.js, TypeScript, Node.js, Express.js, and
            databases, and enjoy learning new tools and solving practical
            problems along the way.
          </p>

          <p>
            My undergraduate thesis also introduced me to data analysis and
            machine learning. I value continuous learning, teamwork, and
            collaboration, and I'm eager to grow as a developer while
            contributing to useful digital products.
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

              <div className="skill-list">
                {group.items.map(skill => {
                  const Icon = skill.icon;

                  return (
                    <div className="skill-item" key={skill.name}>
                      <span
                        className={`skill-logo ${
                          skill.logos && skill.logos.length > 1
                            ? 'skill-logo-multiple'
                            : ''
                        }`}
                        aria-hidden="true"
                      >
                        {skill.logos?.map(logo => (
                          <svg
                            key={logo.title}
                            viewBox="0 0 24 24"
                            style={{ color: `#${logo.hex}` }}
                          >
                            <path fill="currentColor" d={logo.path} />
                          </svg>
                        ))}
                        {Icon && <Icon size={23} />}
                      </span>
                      <span>{skill.name}</span>
                    </div>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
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
              Completed my B.Sc. in Information and Communication
              Engineering. My studies gave me a strong foundation in
              computing, communication systems, software development,
              and machine learning through coursework and research.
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
          Habiba<span className="brand-dot">.</span>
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
