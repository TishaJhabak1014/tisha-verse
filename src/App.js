import React, { useEffect, useState } from 'react';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#writing', label: 'Writing' },
  { href: '#contact', label: 'Contact' }
];

function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <a className="nav-brand" href="#profile" aria-label="Tisha, home"><span>T</span>J<span className="brand-dot">.</span></a>
        <button
          className={`menu-toggle${isMenuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span /><span /><span />
        </button>
        <ul id="primary-navigation" className={`nav-links${isMenuOpen ? ' is-open' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setIsMenuOpen(false)}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function ProfileSection() {
  return (
    <section id="profile" className="hero section-shell">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> HELLO, I'M TISHA <span className="hero-location">· KOLKATA, INDIA</span></p>
        <h1>Thoughtful software.<br /><span>Useful by design.</span></h1>
        <p className="hero-tagline">I love building tools that are scalable &amp; user-friendly!</p>
        <div className="hero-actions">
          <a className="button button-solid" href="#projects">Explore projects <span aria-hidden="true">↘</span></a>
          <button className="button button-outline" type="button" onClick={() => window.open(`${process.env.PUBLIC_URL}/assets/Tisha__pdf.pdf`)}>Download CV</button>
        </div>
        <div className="social-links">
          <a href="https://www.linkedin.com/in/tisha-jhabak-91a2a7206/" aria-label="LinkedIn">
            <img src={`${process.env.PUBLIC_URL}/assets/linkedin.png`} alt="" />
          </a>
          <a href="https://github.com/TishaJhabak1014" aria-label="GitHub">
            <img src={`${process.env.PUBLIC_URL}/assets/github.png`} alt="" />
          </a>
        </div>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <div className="avatar-frame">
          <img
            src="https://api.dicebear.com/8.x/avataaars/svg?seed=Zoe&eyebrows=default,defaultNatural,sadConcernedNatural,unibrowNatural,upDown,upDownNatural&eyes=default&hairColor=724133,a55728,b58143,c93305,d6b370,e8e1e1,ecdcbf,f59797,2c1b18&skinColor=ae5d29,d08b5b,edb98a,f8d25c,614335,ffdbb4"
            alt=""
          />
        </div>
        <div className="hero-code"><span>const</span> curiosity = <b>true</b>;</div>
      </div>
    </section>
  );
}

function Terminal() {
  const [showCursor, setShowCursor] = useState(true);
  const statements = [
    { input: 'Tisha.currentLocation', output: '"Kolkata, India"' },
    { input: 'Tisha.education', output: '"B. Software Engineering (Honours) - The University of Sydney, NSW"' },
    { input: 'Tisha.interests', output: '["travelling", "hiking", "MCU", "trying new cuisines"]' },
    { input: 'Tisha.skills', output: '["Java", "Python", "SQL", "JavaScript", "React", "Node.js", "Tensorflow", "Git"]' }
  ];

  useEffect(() => {
    const interval = window.setInterval(() => setShowCursor((visible) => !visible), 500);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="terminal">
      <div className="terminal-chrome" aria-hidden="true"><span /><span /><span /></div>
      <div className="terminal-content">
        {statements.map((statement) => (
          <div className="terminal-statement" key={statement.input}>
            <div className="terminal-input">&gt; {statement.input}</div>
            <div className="terminal-output">{statement.output}</div>
          </div>
        ))}
        <div className="terminal-input">&gt; {showCursor && '|'}</div>
      </div>
    </div>
  );
}

function AboutSection() {
  return (
    <section id="about" className="about-section section-shell">
      <div className="section-heading">
        <p className="eyebrow">01 / A LITTLE ABOUT ME</p>
        <h2 className="section-title">Curiosity, with a keyboard.</h2>
      </div>
      <p className="about-intro">I’m a software engineering graduate who enjoys building practical, thoughtful tools. From research discovery to dependency security, I like turning complex problems into experiences that feel clear and useful.</p>
      <Terminal />
    </section>
  );
}

const featuredProjects = [
  {
    title: 'PaperMind',
    image: null,
    description: 'AI research assistant that turns scholarly search into an explorable citation graph.',
    details: 'A full-stack generative AI research assistant. It pulls papers and citations from the Semantic Scholar Graph API, stores them, and lets you explore them across multiple hops as an interactive graph. The graph shows supporting and opposing citation relationships, with citation-weighted nodes, filters, and navigation that syncs between the graph and the paper list. Example-driven prompt engineering gives consistent, structured LLM summaries, and a .docx export sends them to Google Drive. In a user evaluation (n=25), literature review time dropped from 12.0 to 4.5 minutes per paper.',
    stack: ['Java', 'Spring Boot', 'React.js', 'vis-network', 'PostgreSQL', 'OAuth 2.0', 'Gemini API', 'Docker'],
    github: 'https://github.com/TishaJhabak1014/paper-mind',
    demo: 'https://paper-mind-8ac.pages.dev',
    theme: 'paper'
  },
  {
    title: 'Blast Radius',
    image: null,
    description: 'Maps CVE blast radius across transitive package dependencies using a graph database.',
    details: 'A dependency and vulnerability explorer backed by the CognoDB graph database. Given a CVE, it answers “which services ship this vulnerable package, directly or transitively, and who owns each one?” as a variable-depth traversal (DEPENDS_ON*1..6) in Cypher, instead of a fixed number of SQL self-joins or a recursive CTE. It also has a shortest-path finder between any two packages, a force-directed dependency graph drawn on a canvas with no visualization library, and a “Report CVE” write path that shows the blast radius is computed live, not precomputed.',
    stack: ['Node.js', 'Express', 'CognoDB', 'Cypher', 'Neo4j driver', 'Vanilla JS', 'Canvas'],
    github: 'https://github.com/TishaJhabak1014/blast-radius',
    demo: 'https://blast-radius-uxla.onrender.com/',
    theme: 'blast'
  },
  {
    title: 'DriveAtlas',
    image: null,
    description: 'AI-powered document workspace that organizes and consolidates your Google Drive files with citation-grounded LLM drafts.',
    details: 'A full-stack AI document knowledge workspace. You pick files and folders through the Google Drive Picker and sign in with OAuth 2.0/OIDC. The app scans nested Drive resources, extracts text from supported files, and manages account-scoped metadata in PostgreSQL. LLM-assisted consolidation has concise and detail-preserving modes. It uses prompt engineering, structured-output validation, and exact source-evidence checks to produce citation-grounded Markdown drafts, with notes on redundant content and flags for contradictions. Gemini tag suggestions and merge drafts are only applied after explicit user confirmation, and users can edit and export to Markdown. Security measures include selected-resource authorization, CSRF-protected sessions, optional retention of extracted text, and account-data deletion. It is containerized with Docker and has PostgreSQL schema migrations, health and readiness probes, and GitHub Actions CI.',
    stack: ['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Google Drive API', 'OAuth 2.0/OIDC', 'Gemini API', 'LangChain4j', 'Docker'],
    github: 'https://github.com/TishaJhabak1014/drive-atlas',
    liveStatus: 'Coming soon...',
    theme: 'drive'
  }
];

const moreProjects = [
  { title: 'Hue Hunt', image: 'assets/hue-hunt.png', description: 'Hue Hunt is a fun Chrome extension that simplifies color picking tasks for designers, developers, and anyone seeking inspiration from the colors around them. With Hue Hunt, users can effortlessly capture any color on their screen, copy or reset their saved history in clicks!', github: 'https://github.com/TishaJhabak1014/hue-hunt', demo: 'https://drive.google.com/file/d/1VSIjNL4RHVdcjRLKx54cZqa90lmeGOJ6/view?usp=sharing' },
  { title: 'Canvas Craft', image: 'assets/canvascraft.png', description: 'Transform your images effortlessly with this Image Editor in JavaScript. Apply filters, adjust brightness, rotate, flip, and save your edits seamlessly!', github: 'https://github.com/TishaJhabak1014/canvas-craft', demo: 'https://tishajhabak1014.github.io/canvas-craft/' },
  { title: 'Concussion Action Plan', image: 'assets/capp.png', description: 'CAPApp: Revolutionizing Concussion Care. Our mission? To make identifying and managing concussions as easy as a tap on your smartphone. With intuitive design and powerful detection features, CAPApp is your trusted ally in athlete safety.', github: 'https://bitbucket.org/soft3888m1201p05/soft3888_m12_01_p05/src/main/', demo: 'https://drive.google.com/file/d/1_yg5f8vFvWJq3iTWd6-y-elcifogMnMO/view?usp=drive_link' },
  { title: 'ReVibe', image: 'assets/revibe.png', description: 'Empowering sustainable living with ReVibe: Track your waste reduction journey and earn rewards by scanning reusable items at partnered shops! This app has been developed with flutter technology, as a part of Google Solution Challenge 2024\'s targeting Sustainable Development Goals.', github: 'https://github.com/TishaJhabak1014/ReVibe', demo: 'https://www.youtube.com/watch?v=1LDtl2BBLfc' },
  { title: 'Pixcelerator', image: 'assets/project-2.png', description: 'Pixcelerator offers users a captivating journey into the realm of visual artistry. From the mesmerizing allure of neural style transfers to the whimsical charm of cartoonification, Pixelerator invites users to explore digital creativity!', github: 'https://github.com/TishaJhabak1014/pixcelerator', demo: 'https://github.com/TishaJhabak1014/pixcelerator' },
  { title: 'Campus Eats', image: 'assets/project-3.png', description: 'CampusEats revolutionizes how students dine near USYD. With seamless integration of Google API, we provide tailored food recommendations at your fingertips. Say goodbye to indecision and hello to culinary bliss with CampusEats!', github: 'https://github.com/TishaJhabak1014/campus-eats', demo: null },
  { title: 'Doodlew', image: 'assets/doodlew.png', description: 'A user-friendly drawing app for quick sketches and doodles. Simple, intuitive, and perfect for unleashing your creativity! Implementing methods acquired from Practical Javascript, such as formulating requirements, iterating, and organizing the application as an MVC, allowing me to establish a stronger groundwork.', github: 'https://github.com/TishaJhabak1014/doodlew/', demo: 'https://tishajhabak1014.github.io/doodlew/' },
  { title: 'Lexical Lasso', image: 'assets/lexicallasso.png', description: 'Lexical Lasso is a captivating Hangman game implementation where players rope in words by guessing letters, all to the tune of Wild West-inspired melodies. Enjoy some time of wordplay fun, and keep your guesses sharp as the music plays!', github: 'https://github.com/TishaJhabak1014/lexical-lasso', demo: 'https://tishajhabak1014.github.io/lexical-lasso' }
];

function ProjectCard({ project, featured = false }) {
  return (
    <article className={`project-card${featured ? ` featured-project ${project.theme}` : ' archive-project'}`}>
      <div className="project-topline"><span>{featured ? 'FEATURED PROJECT' : 'SIDE PROJECT'}</span><span aria-hidden="true">↗</span></div>
      {featured ? <div className="project-art" aria-hidden="true"><span>{project.theme === 'paper' ? 'paper' : project.theme === 'drive' ? 'docs' : 'graph'}<b>.</b></span><i /><i /><i /><i /></div> : <img className="project-image" src={`${process.env.PUBLIC_URL}/${project.image}`} alt="" />}
      <h3>{project.title}</h3>
      <p className="project-description">{project.description}</p>
      {project.details && <details className="project-details"><summary>Project details</summary><p>{project.details}</p></details>}
      {project.stack && <ul className="tech-stack" aria-label="Technology stack">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>}
      <div className="project-actions">
        <a className="button button-outline" href={project.github} target="_blank" rel="noreferrer">View code <span aria-hidden="true">↗</span></a>
        {project.demo && <a className="button button-solid" href={project.demo} target="_blank" rel="noreferrer">Live project <span aria-hidden="true">↗</span></a>}
        {project.liveStatus && <span className="project-live-status"><i aria-hidden="true" /> Live: {project.liveStatus}</span>}
      </div>
    </article>
  );
}

function WritingSection() {
  const writeUps = [
    {
      title: 'Top 3 Design Patterns That Actually Matter: A Fun Dive into Software Engineering’s Greatest Hits',
      description: 'A practical, approachable look at three software design patterns and the problems they help solve.',
      href: 'https://medium.com/@jhabaktisha22/top-3-design-patterns-that-actually-matter-a-fun-dive-into-software-engineerings-greatest-hits-2452e5e23d2a'
    },
    {
      title: '2 Scrum Agile Goals and Methods',
      description: 'A write-up on Scrum goals and the methods teams use to work toward them.',
      href: 'https://medium.com/@jhabaktisha22/2-scrum-agile-goals-and-methods-f99755d8d37d'
    }
  ];

  return (
    <section id="writing" className="writing-section section-shell">
      <div className="section-heading">
        <p className="eyebrow">03 / NOTES &amp; WRITE-UPS</p>
        <h2 className="section-title">Ideas, written down.</h2>
      </div>
      <div className="writing-grid">
        {writeUps.map((writeUp) => (
          <a className="writing-card" href={writeUp.href} key={writeUp.href} target="_blank" rel="noreferrer">
            <div className="writing-meta"><span>ENGINEERING · MEDIUM</span><span aria-hidden="true">↗</span></div>
            <h3>{writeUp.title}</h3>
            <p>{writeUp.description}</p>
            <span className="writing-link">Read on Medium <span aria-hidden="true">↗</span></span>
          </a>
        ))}
      </div>
      <a className="writing-all" href="https://medium.com/@jhabaktisha22" target="_blank" rel="noreferrer">Explore all write-ups <span aria-hidden="true">↗</span></a>
    </section>
  );
}

function ProjectsSection() {
  const [showMore, setShowMore] = useState(false);
  return (
    <section id="projects" className="projects-section section-shell">
      <div className="section-heading project-heading">
        <div><p className="eyebrow">02 / SELECTED WORK</p><h2 className="section-title">Projects that solve<br className="desktop-break" /> real problems.</h2></div>
        <p className="section-note">A few things I’ve been building lately. Open a project for the deeper story.</p>
      </div>
      <div className="project-grid featured-grid">
        {featuredProjects.map((project) => <ProjectCard key={project.title} project={project} featured />)}
      </div>
      <div className="archive-heading"><span>THE PROJECT ARCHIVE</span><span>{String(moreProjects.length).padStart(2, '0')} BUILDS</span></div>
      {showMore && <div className="project-grid archive-grid">{moreProjects.map((project) => <ProjectCard key={project.title} project={project} />)}</div>}
      <button className="load-more-button" type="button" aria-expanded={showMore} onClick={() => setShowMore((visible) => !visible)}>{showMore ? 'Show fewer projects' : 'Load more projects'} <span aria-hidden="true">{showMore ? '↑' : '↓'}</span></button>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="contact-section section-shell">
      <p className="eyebrow">Get in Touch?</p>
      <h2 className="section-title">Reach Out</h2>
      <div className="contact-links">
        <div className="contact-item">
          <img src={`${process.env.PUBLIC_URL}/assets/email.png`} alt="" />
          <a href="mailto:iamtisha22@gmail.com">iamtisha22@gmail.com</a>
        </div>
        <div className="contact-item">
          <img src={`${process.env.PUBLIC_URL}/assets/linkedin.png`} alt="" />
          <a href="https://www.linkedin.com/in/tisha-jhabak-91a2a7206/">LinkedIn</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <p>Thanks for dropping by : )</p>
      <p>Copyright © 2022-{currentYear} Tisha Jhabak. All Rights Reserved.</p>
    </footer>
  );
}

export default function App() {
  return (
    <div className="portfolio">
      <Navigation />
      <main>
        <ProfileSection />
        <AboutSection />
        <ProjectsSection />
        <WritingSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
