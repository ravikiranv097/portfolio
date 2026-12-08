"use client";

import { useRef, useState } from "react";
import type { ReactNode } from "react";

const projects = [
  { id: "devx", name: "DevX", type: "platform", context: "Multi-cloud developer platform", stack: "GitHub Actions · Docker · Azure Container Apps · GCP Cloud Run · ELK · Apache APISIX", summary: "Built a multi-cloud DevOps platform for Node.js and React applications. Added CI/CD automation, security and quality checks, ELK observability and API management, then migrated platform infrastructure from Azure to GCP.", mark: "DX" },
  { id: "devbuddy", name: "DevBuddy", type: "ai-assistance", context: "CI/CD failure diagnosis", stack: "CloudBees CI · Confluence Automation · Rovo AI Agent", summary: "Implemented AI-assisted monitoring for pipeline failures. Rovo AI Agent works with the Confluence knowledge base and automation workflows to analyze errors and return troubleshooting guidance.", mark: "AI" },
  { id: "audit", name: "DevOps Tools User Audit", type: "automation", context: "Synchrony Financial", stack: "Bitbucket · Nexus · SonarQube · REST APIs", summary: "Created API-based scripts to retrieve user roles and permissions across developer tools and generate governance reports. Reduced manual access-auditing effort by 80%.", mark: "80" },
  { id: "alerts", name: "New Relic Alert Automation", type: "operations", context: "Synchrony Financial", stack: "Power Automate · Teams · Excel Online · Office 365 Outlook", summary: "Extracted server details from alert emails and routed notifications to the relevant Microsoft Teams group. Excel-driven conditional routing supported 13 group chats and simplified ongoing maintenance.", mark: "13" },
  { id: "parking", name: "Smart Parking", type: "delivery", context: "AWS · VPC deployment", stack: "AWS · Jenkins · Docker · Docker Compose · GitHub · SonarQube", summary: "Deployed the Smart Parking solution on AWS. GitHub webhooks triggered Jenkins pipelines; Docker and Docker Compose packaged services, with SonarQube providing continuous code-quality checks.", mark: "CI" },
  { id: "cer-po", name: "CER & PO", type: "migration", context: "On-premises application migration", stack: "AWS EC2 · VPC · Jenkins · GitHub · Docker · Docker Compose", summary: "Led application deployment and migration from on-premises infrastructure to AWS. Built webhook-triggered Jenkins pipelines, containerized components and configured EC2, VPC networking and security for repeatable delivery.", mark: "→" },
];

const roles = [
  { company: "Capgemini Technology Services India Limited", role: "Senior Consultant", period: "Jun 2025 — Present", scope: "PLATFORM OPERATIONS", bullets: ["Maintain and optimize CloudBees CI/CD, Bitbucket, Nexus and uDeploy platform infrastructure.", "Automated access auditing across Bitbucket, Nexus and SonarQube with API-based scripts; reduced governance effort by 80%.", "Implemented Rovo AI Agent and Confluence automation for CI/CD failure diagnostics and resolution guidance."] },
  { company: "L&T Technology Services", role: "Cloud DevOps Engineer", period: "Jul 2021 — Mar 2025", scope: "MULTI-CLOUD DELIVERY", bullets: ["Architected and deployed cloud infrastructure across AWS, Azure and GCP.", "Built Jenkins and GitHub Actions pipelines with Docker, Docker Compose and Kubernetes.", "Deployed production workloads on Azure Container Apps, AWS App Runner and GCP Cloud Run.", "Integrated SonarQube and Trivy; built Prometheus, Grafana and ELK monitoring and logging.", "Implemented API gateway and load balancing with Apache APISIX and HAProxy."] },
  { company: "Stellar Innovations Private Limited", role: "Senior Process Associate / Assistant Team Lead", period: "Jan 2020 — Mar 2021", scope: "AUTOMATION & CONTAINERS", bullets: ["Automated operational tasks and deployments with Shell scripting and Jenkins pipelines.", "Managed Git repositories and team CI/CD workflows; deployed AWS EC2, S3 and VPC infrastructure.", "Built Docker images and automated container deployments."] },
  { company: "FNF India Private Limited", role: "Process Analyst", period: "Feb 2018 — Nov 2019", scope: "CI/CD FOUNDATIONS", bullets: ["Implemented Jenkins and Docker pipelines for automated deployments.", "Managed AWS EC2, VPC and Route 53; maintained Docker images for development and production.", "Used Maven for application packaging and deployment automation."] },
];

const techGroups = [
  { name: "Cloud services", list: "AWS EC2, S3, DynamoDB, App Runner, IAM, VPC, ECR, EKS, ECS, EBS, Route 53, CloudFront, Certificate Manager · Azure VM, Blob Storage, ACR, Container Apps · GCP Compute Engine, Cloud Storage, Artifact Registry, Cloud Run" },
  { name: "Source & delivery", list: "GitHub, GitLab, Bitbucket · Jenkins, GitHub Actions, CloudBees CI, uDeploy, Maven" },
  { name: "Containers & traffic", list: "Docker, Docker Compose, Kubernetes, Minikube, EKS, Azure Container Apps, Cloud Run, App Runner, Apache APISIX, HAProxy, Caddy" },
  { name: "Quality & observability", list: "SonarQube, Trivy, Prometheus, Grafana, ELK Stack, CloudWatch, New Relic, LazyDocker, Apache DevLake" },
  { name: "Automation & collaboration", list: "Shell scripting, REST APIs, Power Automate, Nexus, Confluence, Rovo AI Agent, Microsoft Teams, Excel Online, Office 365 Outlook" },
];

const cvPdfPath = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/CloudDevOpsEngineer_RavikiranV_CV.pdf`;

function FileLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="tree-link" href={href}><span className="tree-chevron">›</span>{children}</a>;
}

function TopicIcon({ name }: { name: string }) {
  const shape = ({
    profile: <><circle cx="12" cy="8" r="3.2"/><path d="M5.5 20c.5-3.6 2.7-5.5 6.5-5.5s6 1.9 6.5 5.5"/></>,
    work: <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12h18m-11 0v2h4v-2"/></>,
    projects: <><path d="M3 6.5h7l2 2h9v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="m9 13-2 2 2 2m6-4 2 2-2 2m-2-5-2 6"/></>,
    skills: <><path d="M12 3 3.5 7.5 12 12l8.5-4.5zM3.5 12 12 16.5l8.5-4.5M3.5 16.5 12 21l8.5-4.5"/></>,
    credential: <><circle cx="12" cy="9" r="6"/><path d="m8.5 14-1 7 4.5-2.5 4.5 2.5-1-7M9.5 9l1.7 1.7L14.8 7"/></>,
    education: <><path d="m2 9 10-5 10 5-10 5zM6 11v5c3.5 3 8.5 3 12 0v-5M22 9v6"/></>,
    award: <><path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4m-4 1v4m-4 3h8l-1-3H9z"/></>,
    folder: <><path d="M3 6.5h7l2 2h9v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></>,
    document: <><path d="M6 3h8l5 5v13H6zM14 3v5h5M9 13h7m-7 4h7"/></>,
  } as Record<string, ReactNode>)[name] ?? <circle cx="12" cy="12" r="8"/>;
  return <svg className="topic-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shape}</svg>;
}

export default function Home() {
  const [copied, setCopied] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState("profile");
  const [openProject, setOpenProject] = useState<string | null>(null);
  const documentRef = useRef<HTMLElement>(null);
  const activityItems = [
    { id: "profile", label: "Profile", icon: "profile" },
    { id: "experience", label: "Experience", icon: "work" },
    { id: "projects", label: "Projects", icon: "projects" },
    { id: "skills", label: "Skills", icon: "skills" },
    { id: "certifications", label: "Certifications", icon: "credential" },
    { id: "awards", label: "Awards", icon: "award" },
  ];
  function scrollToTop() { documentRef.current?.scrollTo({ top: 0, behavior: "smooth" }); }
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("ravikiranv097@gmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = "mailto:ravikiranv097@gmail.com";
    }
  }

  return <div className={`cv-app ${darkMode ? "dark-theme" : "light-theme"}`}>
    <header className="app-bar">
      <a className="app-brand" href="#top" onClick={event => { event.preventDefault(); scrollToTop(); }}><span className="brand-cube">RV</span><span className="brand-name">Ravikiran V</span></a>
      <div className="repo-path"><span>~/portfolio</span><b>/</b><strong>curriculum-vitae</strong></div>
      <nav className="editor-menus" aria-label="Portfolio navigation">{activityItems.map(item => <a key={item.id} href={`#${item.id}`} onClick={() => setActiveSection(item.id)}>{item.label}</a>)}</nav>
      <button className="theme-toggle" type="button" onClick={() => setDarkMode(value => !value)} aria-label={`Switch to ${darkMode ? "light" : "dark"} mode`} aria-pressed={darkMode}>
        {darkMode ? <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 15.2A8.5 8.5 0 0 1 8.8 3.5 8.6 8.6 0 1 0 20.5 15.2Z"/></svg>}
        <span>{darkMode ? "Light mode" : "Dark mode"}</span>
      </button>
    </header>

    <div className="cv-shell">
      <nav className="activity-bar" aria-label="Editor activity bar">{activityItems.map(item => <a key={item.id} className={`activity-icon${activeSection === item.id ? " active" : ""}${item.id === "awards" ? " activity-bottom" : ""}`} href={`#${item.id}`} aria-label={item.label} aria-current={activeSection === item.id ? "page" : undefined} title={item.label} onClick={() => setActiveSection(item.id)}><TopicIcon name={item.icon}/></a>)}</nav>
      <aside className="file-explorer" aria-label="CV file navigation">
        <div className="explorer-title"><span>EXPLORER</span><span>···</span></div>
        <div className="repo-root"><span>⌄</span> Ravikiran V</div>
        <div className="tree-folder"><span>⌄</span> profile</div>
        <FileLink href="#profile"><i className="file-mark ts"><TopicIcon name="profile"/></i> profile.tsx</FileLink>
        <FileLink href="#experience"><i className="file-mark yaml"><TopicIcon name="work"/></i> experience.yaml</FileLink>
        <FileLink href="#projects"><i className="file-mark ts"><TopicIcon name="projects"/></i> projects.ts</FileLink>
        <FileLink href="#skills"><i className="file-mark json"><TopicIcon name="skills"/></i> stack.json</FileLink>
        <FileLink href="#certifications"><i className="file-mark cert"><TopicIcon name="credential"/></i> certifications.ts</FileLink>
        <FileLink href="#education"><i className="file-mark json"><TopicIcon name="education"/></i> education.ts</FileLink>
        <FileLink href="#awards"><i className="file-mark cert"><TopicIcon name="award"/></i> awards.ts</FileLink>
        <div className="tree-folder secondary"><span>›</span> public</div>
        <FileLink href={cvPdfPath}><i className="file-mark pdf"><TopicIcon name="document"/></i> Ravikiran V.pdf</FileLink>
        <div className="explorer-bottom"><span className="explorer-avatar">RV</span><span>Ravikiran V<small>Cloud DevOps Engineer</small></span><b>⋯</b></div>
      </aside>

      <main className="cv-document" ref={documentRef}>
        <div className="breadcrumbs" id="top"><span>RAVIKIRAN V</span><b>/</b><span>PROFILE</span><b>/</b><strong>PROFILE.TSX</strong></div>
        <section className="readme-hero" id="profile">
          <div className="readme-heading"><span className="doc-hash">{"{ }"}</span><div><span className="doc-kicker">PROFILE OBJECT · 01</span><h1>Ravikiran V</h1><p className="role-line">Cloud Engineer <span>/</span> DevOps Engineer <span>/</span> Automation Engineer</p></div></div>
          <div className="hero-columns"><div className="hero-prose"><p>Cloud DevOps / Platform Engineer with <strong>8 years of experience</strong> across AWS, Azure and GCP. My work spans cloud infrastructure, CI/CD platforms and DevOps automation.</p><p>I connect the delivery path from source and build through security checks, container runtime and production signals. Recent work includes reducing manual access governance by 80%, moving the DevX platform from Azure to GCP, and adding AI-assisted CI/CD failure guidance.</p><div className="contact-row"><a href="mailto:ravikiranv097@gmail.com"><span>✉</span> ravikiranv097@gmail.com</a><a href="tel:+919486861471"><span>☎</span> +91 94868 61471</a><span className="location-chip">⌖ Bengaluru, India</span></div></div>
            <div className="code-card"><div className="code-card-head"><span><i/> <i/> <i/></span><span>profile.ts</span><span>TypeScript</span></div><pre><span className="code-num">01</span> <span className="code-purple">export const</span> engineer = {'{'}
<span className="code-num">02</span>   role: <span className="code-orange">"Cloud DevOps Engineer"</span>,
<span className="code-num">03</span>   clouds: [<span className="code-green">"AWS"</span>, <span className="code-green">"Azure"</span>, <span className="code-green">"GCP"</span>],
<span className="code-num">04</span>   focus: <span className="code-orange">"platform engineering"</span>,
<span className="code-num">05</span>   experience: <span className="code-yellow">7</span>,
<span className="code-num">06</span>   specialties: [<span className="code-green">"cloud engineering"</span>, <span className="code-green">"DevOps"</span>, <span className="code-green">"automation"</span>],
<span className="code-num">07</span>   location: <span className="code-orange">"Bengaluru, IN"</span>
<span className="code-num">08</span> {'}'};</pre><div className="code-card-foot"><span><i className="online-dot"/> CONTACT LINKS ACTIVE</span><span>CLOUD · DEVOPS · AUTOMATION</span></div></div>
          </div>
          <div className="readme-tags"><span>CLOUD ENGINEERING</span><span>DEVOPS</span><span>AUTOMATION</span><span>AWS · AZURE · GCP</span><span>KUBERNETES</span></div>
        </section>

        <section className="doc-section impact-section"><div className="section-label"><span>01</span><h2>Impact summary</h2><span className="label-rule"/><span className="label-meta">RECENT CONTRIBUTIONS</span></div><div className="impact-grid"><article className="impact-item"><span className="impact-value">80<small>%</small></span><p>less manual DevOps access-audit effort through API-driven governance automation.</p><span className="impact-source">BITBUCKET · NEXUS · SONARQUBE</span></article><article className="impact-item"><span className="impact-value">13</span><p>Microsoft Teams groups supported by conditional New Relic alert routing.</p><span className="impact-source">POWER AUTOMATE · TEAMS</span></article><article className="impact-item"><span className="impact-value">03</span><p>cloud environments covered by delivery and infrastructure experience.</p><span className="impact-source">AWS · AZURE · GCP</span></article></div></section>

        <section className="doc-section career-section" id="experience"><div className="section-label"><span>02</span><h2>Experience</h2><span className="label-rule"/><span className="label-meta">CAREER LOG · 2018—NOW</span></div><div className="career-list">{roles.map((item, index) => <article className="career-entry" key={item.company}><div className="commit-rail"><span className={index === 0 ? "commit-dot current" : "commit-dot"}/>{index < roles.length - 1 && <span className="commit-line"/>}</div><div className="career-content"><div className="career-meta"><span className="career-context-tag">{item.scope}</span><time>{item.period}</time></div><h3>{item.role}</h3><p className="career-company">{item.company}</p><ul>{item.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul></div></article>)}</div></section>

        <section className="doc-section project-section" id="projects"><div className="section-label"><span>03</span><h2>Project files</h2><span className="label-rule"/><span className="label-meta">6 CASE STUDIES</span></div><p className="section-intro">Selected implementations across developer platforms, CI/CD, cloud migration and operations. Open a file for the implementation notes.</p><div className="project-files">{projects.map((project, index) => <details className="project-file" key={project.id} open={openProject === project.id}><summary onClick={event => { event.preventDefault(); setOpenProject(current => current === project.id ? null : project.id); }}><span className="project-index">{String(index + 1).padStart(2, "0")}</span><span className="project-symbol">{project.mark}</span><span className="project-name-wrap"><strong>{project.name}</strong><small>{project.context}</small></span><span className="project-stack-preview">{project.stack.split(" · ").slice(0, 3).join(" / ")}</span><span className="summary-chevron">⌄</span></summary><div className="project-detail"><p>{project.summary}</p><div className="project-stack"><span>STACK</span>{project.stack}</div><span className="project-branch">└─ {project.type} / implementation-notes.ts</span></div></details>)}</div></section>

        <section className="doc-section inventory-section" id="skills"><div className="section-label"><span>04</span><h2>Technical inventory</h2><span className="label-rule"/><span className="label-meta">STACK.JSON</span></div><p className="section-intro">Services and tools used across infrastructure, delivery, security and operations.</p><div className="inventory-table"><div className="inventory-heading"><span>DOMAIN</span><span>TOOLS / SERVICES</span></div>{techGroups.map((group, index) => <div className="inventory-row" key={group.name}><span className="inventory-index">0{index + 1}</span><h3>{group.name}</h3><p>{group.list}</p></div>)}</div></section>

        <section className="doc-section records-section certificates-section" id="certifications"><div className="section-label"><span>05</span><h2>Certifications</h2><span className="label-rule"/><span className="label-meta">CREDENTIALS</span></div><div className="record-cards"><article className="record-card"><span className="record-mark aws-mark">aws</span><div className="record-body"><span className="credential-type">AMAZON WEB SERVICES · ASSOCIATE</span><h3>AWS Certified Solutions Architect – Associate</h3><p>Issued October 2025 <i>·</i> Expires October 2028</p><code>Credential ID · 3ce9190f6b9541429092e2e2c1581596</code></div><span className="record-index">CERT/01</span></article><article className="record-card"><span className="record-mark azure-mark">AZ</span><div className="record-body"><span className="credential-type">MICROSOFT · ASSOCIATE</span><h3>Microsoft Certified: Azure Administrator Associate</h3><p>Issued September 2026 <i>·</i> Expires September 2027</p><code>Credential ID · 170A55A59334CF11Associate</code></div><span className="record-index">CERT/02</span></article><article className="record-card"><span className="record-mark claude-mark">✳</span><div className="record-body"><span className="credential-type">ANTHROPIC · FOUNDATIONS</span><h3>Claude Certified Associate - Foundations</h3><p>Issued October 2026 <i>·</i> Expires October 2027</p></div><span className="record-index">CERT/03</span></article></div></section>

        <section className="doc-section records-section" id="education"><div className="section-label"><span>06</span><h2>Education</h2><span className="label-rule"/><span className="label-meta">DEGREE</span></div><article className="single-record"><span className="record-mark degree-mark">B.E.</span><div className="record-body"><span className="credential-type">2013 — 2017 · ELECTRONICS & COMMUNICATION</span><h3>Bachelor of Engineering</h3><p>Visvesvaraya Technological University</p></div><span className="record-index">EDU/01</span></article></section>

        <section className="doc-section records-section" id="awards"><div className="section-label"><span>07</span><h2>Awards</h2><span className="label-rule"/><span className="label-meta">RECOGNITION</span></div><article className="single-record award-record"><span className="record-mark award-mark">✳</span><div className="record-body"><span className="credential-type">L&T TECHNOLOGY SERVICES · 2024</span><h3>Spot Award</h3><p>Recognized for outstanding contributions and impact on project success.</p></div><span className="record-index">AWARD/01</span></article></section>

        <footer className="doc-footer"><div><span className="footer-prompt">$</span> cat contact.txt</div><p>Good infrastructure should be dependable, understandable and easier to change.</p><div className="footer-actions"><button onClick={copyEmail}>{copied ? "Email copied ✓" : "Copy email ↗"}</button><a href={cvPdfPath} download="Ravikiran V.pdf">Download original CV ↓</a><a href="#top" onClick={event => { event.preventDefault(); scrollToTop(); }}>Back to top ↑</a></div><span className="footer-fine">RAVIKIRAN V · BENGALURU, INDIA · CLOUD / DEVOPS / PLATFORM</span></footer>
      </main>

      <aside className="info-rail"><div className="rail-block"><span className="rail-title">CURRENT ROLE</span><span className="rail-status"><i/> PRESENT</span><strong>Senior Consultant</strong><p>Capgemini Technology Services India Limited</p><small>Since June 2025</small></div><div className="rail-block"><span className="rail-title">ENGINEERING FOCUS</span><div className="focus-list"><span><b>01</b> Cloud foundations</span><span><b>02</b> Delivery platforms</span><span><b>03</b> Operational automation</span><span><b>04</b> Observability</span></div></div><div className="rail-block rail-note"><span className="rail-title">PROFILE STATUS</span><p>Multi-cloud experience. Production-minded automation. Clear operational signals.</p><div className="rail-graphic"><svg viewBox="0 0 130 80" aria-label="Decorative service topology"><path d="M15 40 H47 M47 40 L76 15 M47 40 H76 M47 40 L76 65 M76 15 L112 40 M76 40 H112 M76 65 L112 40"/><circle cx="15" cy="40" r="4"/><circle cx="47" cy="40" r="5"/><circle cx="76" cy="15" r="4"/><circle cx="76" cy="40" r="4"/><circle cx="76" cy="65" r="4"/><circle cx="112" cy="40" r="5"/></svg></div><small>INPUT → AUTOMATE → OPERATE</small></div><div className="rail-download"><a href={cvPdfPath} download="Ravikiran V.pdf"><span>↓</span><strong>DOWNLOAD CV</strong></a></div><div className="rail-location">⌖ &nbsp;BENGALURU, INDIA</div></aside>
    </div>
    <div className="status-bar"><span><i/> CLOUD ENGINEERING</span><span>DEVOPS</span><span>AUTOMATION</span><span className="status-spacer"/><span>© 2026 RAVIKIRAN V</span></div>
  </div>;
}
