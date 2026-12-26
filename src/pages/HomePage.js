import Header from '../components/Header';
import '../styles/HomePage.css';

const devicon = (name) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-original.svg`;
const skillCategories = [
  { title: 'Frontend', skills: [
    { name: 'HTML', logo: devicon('html5') }, { name: 'CSS', logo: devicon('css3') },
    { name: 'JavaScript', logo: devicon('javascript') }, { name: 'Tailwind CSS', logo: devicon('tailwindcss') },
    { name: 'React.js', logo: devicon('react') }, { name: 'TypeScript', detail: 'Basic', logo: devicon('typescript') },
  ] },
  { title: 'Backend', skills: [
    { name: 'Node.js', logo: devicon('nodejs') }, { name: 'Spring Boot', logo: devicon('spring') },
    { name: 'Hibernate', logo: devicon('hibernate') }, { name: 'JPA', logo: devicon('java') },
    { name: 'ORM', mark: 'ORM' }, { name: 'Maven', logo: devicon('maven') },
  ] },
  { title: 'Databases', skills: [
    { name: 'MySQL', logo: devicon('mysql') }, { name: 'MongoDB', logo: devicon('mongodb') },
    { name: 'PostgreSQL', logo: devicon('postgresql') },
  ] },
  { title: 'Cloud & Hosting', skills: [
    { name: 'AWS', mark: 'AWS' }, { name: 'VPS', mark: 'VPS' }, { name: 'Hostinger', mark: 'H' },
    { name: 'Firebase', logo: devicon('firebase') },
  ] },
  { title: 'API Handling', skills: [
    { name: 'REST APIs', logo: devicon('postman') }, { name: 'JSON', mark: '{ }' }, { name: 'TOON', mark: 'Tn' },
  ] },
  { title: 'Programming Languages', skills: [
    { name: 'Java', logo: devicon('java') }, { name: 'Python', logo: devicon('python') },
    { name: 'JavaScript', logo: devicon('javascript') },
  ] },
  { title: 'AI & LLM Engineering', skills: [
    { name: 'LLM pipelines', mark: 'LLM' }, { name: 'Retrieval-Augmented Generation (RAG)', mark: 'RAG' },
    { name: 'Model Context Protocol (MCP)', mark: 'MCP' }, { name: 'AI tool integration', mark: 'AI' },
    { name: 'OpenAI / ChatGPT', mark: 'GPT' }, { name: 'Claude', mark: 'CL' },
    { name: 'OpenAI Codex', mark: 'CX' }, { name: 'GitHub Copilot', mark: 'GH' }, { name: 'Blackbox AI', mark: 'BB' },
    { name: 'Stitch', mark: 'ST' }, { name: 'Gamma', mark: 'GA' },
  ] },
];
const secondarySkillCategories = [
  { title: 'Systems & Security', skills: [
    { name: 'Linux', logo: devicon('linux') }, { name: 'Networking', mark: 'NET' },
    { name: 'Cyber Attack Concepts', mark: 'CA' }, { name: 'Security Principles', mark: 'SEC' },
  ] },
  { title: 'DSA & Problem Solving', skills: [
    { name: 'Two Pointers', mark: '2P' }, { name: 'Stack', mark: 'ST' }, { name: 'Queue', mark: 'QU' },
    { name: 'Prefix Sum', mark: 'Σ' }, { name: 'Greedy Algorithms', mark: 'GR' },
    { name: 'Dynamic Programming', mark: 'DP' }, { name: 'Linked Lists', mark: 'LL' },
    { name: 'Bit Manipulation', mark: '01' },
  ] },
  { title: 'Mobile Application Development', skills: [
    { name: 'Flutter', logo: devicon('flutter') }, { name: 'Dart', logo: devicon('dart') },
  ] },
  { title: 'API & Documentation', skills: [
    { name: 'Postman', logo: devicon('postman') }, { name: 'Swagger', logo: devicon('swagger') },
    { name: 'Postman Specification', mark: 'PS' },
  ] },
  { title: 'Engineering Practices', skills: [
    { name: 'Clean Coding', mark: 'CC' }, { name: 'Secure Code', mark: 'SC' },
    { name: 'Vulnerability Testing', mark: 'VT' }, { name: 'Software Testing', mark: 'QA' },
  ] },
  { title: 'Design Principles', skills: [
    { name: 'DRY', mark: 'D' }, { name: 'KISS', mark: 'K' }, { name: 'SOLID', mark: 'S' },
  ] },
];

function HomePage({ onOpenProject }) {
  const handleContactSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    const whatsappText = `Hello Gobinaath, I’m ${name} (${email}). ${message}`;
    const whatsappUrl = `https://wa.me/919342339580?text=${encodeURIComponent(whatsappText)}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <main className="portfolio-page" id="home">
      <div className="page-shell">
        <Header />
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span /> FULL STACK DEVELOPER</p>
            <p className="intro-label">Hello, I’m</p>
            <h1>Gobinaath<span className="accent">.</span></h1>
            <h2 className="hero-role">I build secure, end-to-end applications.</h2>
            <p className="hero-description">Full stack developer with 1 year of experience building applications from development through deployment. I work with Node.js and Java, with a focus on clean, secure, production-ready code.</p>
            <div className="hero-actions"><a className="primary-link" href="#projects">Explore my work <span aria-hidden="true">↗</span></a><a className="secondary-link" href="#contact">Get in touch</a><a className="resume-link" href="https://drive.google.com/uc?export=download&amp;id=1SNpgcS5AsSoS8NZGQYmgo_s9rYcqn_Va" target="_blank" rel="noreferrer">Download resume <span aria-hidden="true">↓</span></a></div>
            <div className="hero-meta"><span><b>01</b> year experience</span><span><b>Full cycle</b> development to deployment</span></div>
          </div>
          <div className="portrait-wrap"><div className="portrait-glow" /><div className="portrait-frame"><img src="/hdimg.png" alt="Portrait of Gobinaath" /></div><div className="portrait-tag"><span className="availability-dot" /> Building for the web</div><span className="portrait-index">DEVELOPER / 2026</span></div>
          <div className="hero-footnote"><span>BASED IN INDIA</span><a href="#about">SCROLL TO EXPLORE ↓</a></div>
        </section>
        <section className="about-section" id="about">
          <div className="section-heading about-heading">
            <div><p className="eyebrow">A LITTLE ABOUT ME</p><h2>Building for the<br /><span>whole journey.</span></h2></div>
            <p className="section-intro">I’m a MERN Stack Developer with one year of hands-on experience building full-stack web applications. I work across responsive interfaces, backend APIs, authentication, and database design, and enjoy learning new technologies and contributing to collaborative teams.</p>
          </div>
          <div className="education-heading"><p className="eyebrow">MY BACKGROUND</p><h3>Education</h3></div>
          <ol className="education-timeline">
            <li className="education-item">
              <span className="education-marker" aria-hidden="true" />
              <div className="education-card"><span className="education-date">NOV 2021 — MAY 2025</span><h4>B.Tech in Computer and Communication Engineering</h4><p className="education-school">Sri Manakula Vinayagar Engineering College</p><span className="education-result">CGPA 8.02</span></div>
            </li>
            <li className="education-item">
              <span className="education-marker" aria-hidden="true" />
              <div className="education-card"><span className="education-date">MAY 2020 — JUN 2021</span><h4>Higher Secondary Certificate (HSC)</h4><p className="education-school">Subramania Bharathi Higher Secondary School, Puducherry</p><span className="education-result">84%</span></div>
            </li>
            <li className="education-item">
              <span className="education-marker" aria-hidden="true" />
              <div className="education-card"><span className="education-date">MAY 2018 — MAR 2019</span><h4>Secondary School Leaving Certificate (SSLC)</h4><p className="education-school">Subramania Bharathi Higher Secondary School, Puducherry</p><span className="education-result">77%</span></div>
            </li>
          </ol>
        </section>
        <section className="skills-section" id="skills">
          <div className="skills-heading"><p className="eyebrow">MY TOOLKIT</p><h2>Primary skills<span className="accent">.</span></h2></div>
          <div className="skill-categories">{skillCategories.map((category) => <article className="skill-category" key={category.title}>
            <h3>{category.title}</h3>
            <div className="skill-list">{category.skills.map((skill) => <div className="skill-chip" key={skill.name}>
              <span className="skill-logo">{skill.logo ? <><img src={skill.logo} alt={`${skill.name} logo`} loading="lazy" onError={(event) => { event.currentTarget.hidden = true; event.currentTarget.nextElementSibling.hidden = false; }} /><span aria-hidden="true" hidden>{skill.mark || skill.name.slice(0, 2).toUpperCase()}</span></> : <span aria-hidden="true">{skill.mark}</span>}</span>
              <span>{skill.name}{skill.detail && <small>{skill.detail}</small>}</span>
            </div>)}</div>
          </article>)}</div>
          <div className="secondary-skills-block">
            <div className="skills-heading"><p className="eyebrow">ALSO WORKING WITH</p><h2>Secondary skills<span className="accent">.</span></h2></div>
            <div className="skill-categories">{secondarySkillCategories.map((category) => <article className="skill-category" key={category.title}>
              <h3>{category.title}</h3>
              <div className="skill-list">{category.skills.map((skill) => <div className="skill-chip" key={skill.name}>
                <span className="skill-logo">{skill.logo ? <><img src={skill.logo} alt={`${skill.name} logo`} loading="lazy" onError={(event) => { event.currentTarget.hidden = true; event.currentTarget.nextElementSibling.hidden = false; }} /><span aria-hidden="true" hidden>{skill.mark || skill.name.slice(0, 2).toUpperCase()}</span></> : <span aria-hidden="true">{skill.mark}</span>}</span>
                <span>{skill.name}{skill.detail && <small>{skill.detail}</small>}</span>
              </div>)}</div>
            </article>)}</div>
          </div>
        </section>
        <section className="content-section" id="projects">
          <div className="section-heading"><div><p className="eyebrow">SELECTED WORK</p><h2>Projects built<br />from <span>the ground up.</span></h2></div><p className="section-intro">A selection of full-stack applications focused on useful workflows, secure access, and smooth experiences across the frontend and backend.</p></div>
          <div className="project-grid">
            <button type="button" className="work-card project-work-card" onClick={() => onOpenProject('astrology')} aria-label="View Astrology Consultation Platform project details"><span className="card-number">01 / FULL STACK PLATFORM</span><span className="card-symbol" aria-hidden="true">✳</span><span className="work-card-title">Astrology Consultation Platform</span><span className="work-card-description">Consultation booking and personalized readings, with an AI integration path for grounded answers using an LLM pipeline and RAG over approved astrology knowledge.</span><span className="card-link">React.js · Node.js · Python · LLM · RAG · MCP</span><span className="project-card-cta">View project details <span aria-hidden="true">↗</span></span></button>
            <button type="button" className="work-card work-card--green project-work-card" onClick={() => onOpenProject('voice-email')} aria-label="View Voice Email Automation System project details"><span className="card-number">02 / AUTOMATION</span><span className="card-symbol" aria-hidden="true">◉</span><span className="work-card-title">Voice Email Automation System</span><span className="work-card-description">Compose and send email by voice, with an LLM pipeline for turning spoken intent into editable drafts and RAG for retrieving relevant email context.</span><span className="card-link">Node.js · React.js · Speech · LLM · RAG · MCP</span><span className="project-card-cta">View project details <span aria-hidden="true">↗</span></span></button>
            <button type="button" className="work-card project-work-card" onClick={() => onOpenProject('client-management')} aria-label="View Client Management Dashboard project details"><span className="card-number">03 / CLIENT OPERATIONS</span><span className="card-symbol" aria-hidden="true">▤</span><span className="work-card-title">Client Management Dashboard</span><span className="work-card-description">A dashboard with login and client record management, including controls to mark each client as active or inactive. API performance improved by 50%, with faster login performance.</span><span className="card-link">Login · Client records · Status management · API optimization</span><span className="project-card-cta">View project details <span aria-hidden="true">↗</span></span></button>
            <button type="button" className="work-card work-card--green project-work-card" onClick={() => onOpenProject('cyber-attack')} aria-label="View Cyber Attack banking and security platform details"><span className="card-number">04 / BANKING SECURITY</span><span className="card-symbol" aria-hidden="true">⌁</span><span className="work-card-title">Cyber Attack</span><span className="work-card-description">A banking frontend with account management, signed transfers, transaction verification, and phishing and spam checks.</span><span className="card-link">React · Java · Spring · MongoDB · OCR · Gemini</span><span className="project-card-cta">View workflow <span aria-hidden="true">↗</span></span></button>
            <button type="button" className="work-card project-work-card" onClick={() => onOpenProject('fin360')} aria-label="View Fin360 banking API details"><span className="card-number">05 / BANKING API</span><span className="card-symbol" aria-hidden="true">◫</span><span className="work-card-title">Fin360</span><span className="work-card-description">Role-based banking workflows with an AI integration path for grounded policy and operations answers through LLM, RAG, and controlled MCP tools.</span><span className="card-link">Java · Spring · MongoDB · LLM · RAG · MCP</span><span className="project-card-cta">View workflow <span aria-hidden="true">↗</span></span></button>
            <button type="button" className="work-card work-card--green project-work-card" onClick={() => onOpenProject('order-wallet')} aria-label="View Customer Order, Payment and Wallet Management System project details"><span className="card-number">06 / ORDER &amp; PAYMENT PLATFORM</span><span className="card-symbol" aria-hidden="true">▣</span><span className="work-card-title">Customer Order, Payment &amp; Wallet Management System</span><span className="work-card-description">A Spring Boot REST API for customer orders, payment tracking, referrals, wallet transactions, and secure access to purchased materials.</span><span className="card-link">Spring Boot · Hibernate · JPA · MySQL · MongoDB · REST API</span><span className="project-card-cta">View workflow <span aria-hidden="true">↗</span></span></button>
          </div>
        </section>
        <footer className="contact-section" id="contact">
          <div className="contact-copy"><p className="eyebrow">HAVE A PROJECT IN MIND?</p><h2>Let’s build something<br /><span>good together.</span></h2>
            <div className="contact-links"><a href="tel:+919342339580"><span>PHONE</span>+91 93423 39580</a><a href="https://www.linkedin.com/in/gobinaath-s-231230223/" target="_blank" rel="noreferrer"><span>LINKEDIN</span>Connect with me ↗</a></div>
          </div>
          <form className="contact-form" onSubmit={handleContactSubmit}>
            <label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Name" required />
            <label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
            <label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" rows="4" placeholder="How can I help?" required />
            <button className="contact-button" type="submit">Continue in WhatsApp <span aria-hidden="true">↗</span></button>
            <p className="contact-form-note">WhatsApp opens with your message ready for you to review and send.</p>
          </form>
          <div className="footer-line"><span>© 2026 Gobinaath</span><span>FULL STACK DEVELOPER</span><a href="#home">BACK TO TOP ↑</a></div>
        </footer>
      </div>
    </main>
  );
}

export default HomePage;
