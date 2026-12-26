import '../styles/ProjectDetailsPage.css';

const projects = {
  astrology: {
    number: '01',
    category: 'FULL STACK PLATFORM',
    title: 'Astrology Consultation Platform',
    summary: 'A full-featured astrology platform built around two connected experiences: a place for users to explore and book consultations, and an administration area for managing the service.',
    overview: 'The project brings consultation booking, personalized readings, and astrology profile management together in one application. An AI integration can use a retrieval-augmented generation (RAG) flow to fetch relevant, approved astrology references before an LLM drafts an answer. The pipeline can keep retrieved context attached to the response so users can distinguish source-based guidance from general model output.',
    features: [
      { title: 'User experience', description: 'Users can book astrology consultations, view personalized readings, and interact with astrologers.' },
      { title: 'Admin panel', description: 'Administrators can add, edit, and remove astrology profiles, manage consultations, and monitor user activity.' },
      { title: 'Authentication and access', description: 'JWT authentication and role-based access separate admin capabilities from the user experience.' },
      { title: 'Location-based readings', description: 'GeoLocator integration supports location-aware details for personalized astrology readings.' },
      { title: 'Grounded AI reading pipeline', description: 'A proposed LLM pipeline can normalize a question, retrieve relevant material from an approved astrology knowledge base, and generate a response grounded in that context. RAG helps reduce unsupported answers; it does not guarantee factual or predictive accuracy.' },
      { title: 'Controlled AI tools', description: 'MCP (Model Context Protocol) can provide a standard way to connect an AI assistant to approved application tools, such as looking up a profile or available consultation slots, with access kept within the user’s permissions.' },
    ],
    stack: ['React.js', 'Node.js', 'Python', 'Flask', 'FastAPI', 'JWT', 'GeoLocator', 'Swiss', 'LLM pipeline', 'RAG', 'MCP'],
    liveUrl: 'https://astro-frontend-six-mauve.vercel.app/',
  },
  'voice-email': {
    number: '02',
    category: 'AUTOMATION',
    title: 'Voice Email Automation System',
    summary: 'A web application for composing and sending emails with voice commands, using speech recognition to make common email tasks hands-free.',
    overview: 'The application combines a responsive email interface with speech-to-text input and secure communication between the frontend and backend. An AI-assisted pipeline can turn recognized speech into a structured intent, retrieve relevant email context with RAG, and prepare an editable draft. The user reviews the recipient and message before the existing send flow is used.',
    features: [
      { title: 'Voice commands', description: 'Speech recognition turns spoken input into text for composing email messages.' },
      { title: 'Email workspace', description: 'Users can review email history, compose messages, and send emails from a responsive interface.' },
      { title: 'Secure integration', description: 'JWT authentication and REST APIs connect the React frontend to the Node.js backend.' },
      { title: 'LLM drafting pipeline', description: 'Speech recognition produces text; an LLM can identify the requested action and draft or revise a message. The draft stays editable so the sender can review it before sending.' },
      { title: 'Context retrieval and MCP', description: 'RAG can retrieve relevant messages or approved contact information to help the draft stay in context. MCP can expose narrowly scoped tools, while email sending remains behind an explicit user confirmation.' },
    ],
    stack: ['Node.js', 'React.js', 'JWT', 'Speech Recognition', 'SMTP', 'REST APIs', 'LLM pipeline', 'RAG', 'MCP'],
  },
  'client-management': {
    number: '03',
    category: 'CLIENT OPERATIONS',
    title: 'Client Management Dashboard',
    summary: 'A dashboard for secure login and day-to-day client record management, with clear controls for tracking whether each client is active or inactive.',
    overview: 'The dashboard brings login and client data management into one workflow. Users can add client records and update each client’s status as their relationship changes.',
    features: [
      { title: 'Login', description: 'A login flow gives users access to the client management dashboard.' },
      { title: 'Client records', description: 'Add and manage client data from the dashboard.' },
      { title: 'Active and inactive status', description: 'Update client records to reflect an active or inactive status.' },
      { title: 'Performance improvements', description: 'API performance was improved by 50%, alongside improvements to login performance.' },
    ],
    stack: ['React.js', 'Spring Boot', 'MongoDB', 'Render', 'Vercel'],
    liveUrl: 'https://client-management-frontend-lilac.vercel.app/',
  },
  'cyber-attack': {
    number: '04',
    category: 'BANKING SECURITY PLATFORM',
    title: 'Cyber Attack',
    summary: 'A banking frontend that brings account workflows, signed transfers, transaction verification, and link or email security checks into one customer experience.',
    overview: 'Customers register or sign in through the banking API, manage accounts, and use banking features through protected pages. The app also provides phishing and spam checks and a legacy device approval screen.',
    features: [
      { title: 'Accounts and balances', description: 'View account balances, create accounts, and open account details from the dashboard.' },
      { title: 'Signed money transfers', description: 'Validate transfer inputs, review a confirmation, and submit a signed transfer request between accounts.' },
      { title: 'Transaction history', description: 'Review transaction history and verify transaction signatures.' },
      { title: 'Threat checks', description: 'Check website links and pasted email content for phishing and spam using backend rules.' },
      { title: 'Demo balance activity', description: 'Try deposits and withdrawals as demo balance activity; deposits are demo credits.' },
      { title: 'Protected access', description: 'Customer pages require sign-in. The interface also includes a legacy device approval flow.' },
    ],
    workflow: [{ title: 'Customer banking flow', steps: ['Register or sign in', 'Approve device if prompted', 'View dashboard and accounts', 'Create account or open details', 'Deposit demo credit or withdraw', 'Confirm and submit signed transfer', 'Review history and verify signature'] }, { title: 'Security checks', steps: ['Paste a link or email', 'Submit for backend checks', 'Review phishing or spam result'] }],
    note: 'Deposits are demo credits. Security checks apply backend rules and cannot guarantee that a link or email is safe.',
    stack: ['React', 'Java', 'Spring Boot', 'MongoDB', 'OCR', 'Gemini API'],
    liveUrl: 'https://cyber-frontend-nu.vercel.app/',
  },
  fin360: {
    number: '05',
    category: 'BANKING BACKEND API',
    title: 'Fin360',
    summary: 'A banking backend API for customer onboarding, banking services, employee operations, and administrative oversight.',
    overview: 'The main flow connects admin setup, customer identity checks and banking, employee reviews and operations, and ongoing admin monitoring. The API uses bearer access tokens and role-based route access. An AI pipeline can retrieve relevant, access-controlled policy or operational documents with RAG, then use an LLM to summarize them with source context. MCP can connect the assistant to approved read-only lookups or narrowly scoped actions, subject to the same role checks as the API.',
    features: [
      { title: 'Admin setup and oversight', description: 'Admins create or disable customer and employee accounts, review accounts and transactions, freeze or close accounts, and monitor audit and fraud activity.' },
      { title: 'Customer onboarding', description: 'Customers submit identity documents for KYC review. Employees verify or reject documents before customers access banking features.' },
      { title: 'Customer banking', description: 'Customers can open accounts, transfer funds, review transactions, download statements, manage beneficiaries, apply for loans, file disputes, and check notifications.' },
      { title: 'Employee operations', description: 'Employees review KYC and loan applications, record cash deposits, resolve disputes, and investigate flagged or failed transactions.' },
      { title: 'Optional integrations', description: 'Cashfree sandbox payments, AWS Rekognition face sign-in, and Gemini AI summaries depend on external configuration.' },
      { title: 'RAG for grounded banking answers', description: 'Retrieve relevant policy or operational documentation before generating an answer. Keep source references with summaries so staff can check the underlying material; RAG does not replace KYC, compliance, or financial decisions.' },
      { title: 'LLM pipeline and MCP tools', description: 'A clear pipeline can authenticate the caller, retrieve permitted context, ask the LLM to summarize or explain, and return the answer with sources. MCP can standardize connections to approved tools; sensitive banking actions remain protected by role checks and explicit application workflows.' },
    ],
    workflow: [
      { title: 'Admin setup', steps: ['Admin signs in', 'Creates customer and employee users', 'Monitors accounts, transactions, audit logs'] },
      { title: 'Customer onboarding and banking', steps: ['Customer submits identity document', 'Employee reviews KYC', 'Verified customer uses banking features', 'Customer tracks activity and requests'] },
      { title: 'Employee operations', steps: ['Review KYC, loans, or disputes', 'Record operational decision', 'Investigate flagged or failed transactions', 'Decision is captured in system records'] },
    ],
    note: 'The API guide mentions public registration, but current security settings require authentication for that route. Admin creation is the practical customer and employee setup flow. Admin creation or promotion uses a secured operator process.',
    stack: ['React', 'Java', 'Spring Boot', 'MongoDB', 'OCR', 'Gemini API', 'LLM pipeline', 'RAG', 'MCP'],
    liveUrl: 'https://fintech360.vercel.app/',
  },
 
};

function ProjectDetailsPage({ projectId }) {
  const project = projects[projectId];

  if (!project) {
    return <main className="project-detail-page"><div className="detail-shell"><a className="detail-back" href="#projects">← Back to projects</a><h1>Project not found</h1></div></main>;
  }

  return (
    <main className="project-detail-page">
      <div className="detail-shell">
        <header className="detail-header"><a className="detail-wordmark" href="#home">G<span>.</span></a><a className="detail-back" href="#projects">← All projects</a></header>
        <section className="detail-hero">
          <p className="eyebrow"><span className="detail-status-dot" /> PROJECT / {project.number} · {project.category}</p>
          <h1>{project.title}<span className="accent">.</span></h1>
          <p className="detail-summary">{project.summary}</p>
          <div className="detail-actions">
            {project.liveUrl && <a className="primary-link" href={project.liveUrl} target="_blank" rel="noreferrer">Open live project <span aria-hidden="true">↗</span></a>}
            <a className="secondary-link" href="#project-overview">Explore the project ↓</a>
          </div>
        </section>
        <section className="detail-overview" id="project-overview">
          <div><p className="eyebrow">OVERVIEW</p><h2>Designed around<br /><span>real workflows.</span></h2></div>
          <p>{project.overview}</p>
        </section>
        {project.workflow && <section className="detail-workflows">
          <div className="detail-section-heading"><p className="eyebrow">HOW IT WORKS</p><h2>Workflow<span className="accent">.</span></h2></div>
          <div className="workflow-list">{project.workflow.map((flow) => <article className="workflow-group" key={flow.title}>
            <h3>{flow.title}</h3>
            <ol className="workflow-steps">{flow.steps.map((step, index) => <li className="workflow-step" key={step}><span className="workflow-step-number">{String(index + 1).padStart(2, '0')}</span><span>{step}</span></li>)}</ol>
          </article>)}</div>
        </section>}
        <section className="detail-features">
          <div className="detail-section-heading"><p className="eyebrow">WHAT IT INCLUDES</p><h2>Project highlights<span className="accent">.</span></h2></div>
          <div className="detail-feature-grid">{project.features.map((feature, index) => <article className="detail-feature" key={feature.title}>
            <span className="detail-feature-number">0{index + 1}</span><h3>{feature.title}</h3><p>{feature.description}</p>
          </article>)}</div>
        </section>
        {project.stack.length > 0 && <section className="detail-stack">
          <div><p className="eyebrow">TOOLS &amp; TECHNOLOGIES</p><h2>Tech stack<span className="accent">.</span></h2></div>
          <div className="detail-stack-list">{project.stack.map((technology) => <span className="detail-stack-chip" key={technology}>{technology}</span>)}</div>
        </section>}
        {project.note && <aside className="detail-note"><span>PROJECT NOTE</span><p>{project.note}</p></aside>}
        <footer className="detail-footer"><a className="detail-back" href="#projects">← Back to all projects</a><span>GOBINAATH / FULL STACK DEVELOPER</span></footer>
      </div>
    </main>
  );
}

export default ProjectDetailsPage;
