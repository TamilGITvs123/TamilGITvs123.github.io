/* ==========================================================================
   JSON-Driven Portfolio Renderer
   Loads everything from ./data.json so you only ever need to edit one file!
   ========================================================================== */

// Built-in fallback (synced with data.json) used if opened directly via file:// in a browser
const FALLBACK_DATA = {
  meta: {
    pageTitle: 'Tamilselvan G — .NET Full-Stack Software Engineer',
    description:
      'Portfolio of Tamilselvan G, Software Engineer and .NET Full-Stack Developer with 5+ years of experience in C#, ASP.NET Core Web API, Angular, SQL Server, and Azure Cosmos DB.',
    accentColor: '#2563eb'
  },
  profile: {
    name: 'Tamilselvan G',
    initials: 'TG',
    role: 'Software Engineer · .NET Developer',
    headline: 'Full-stack .NET developer with 5+ years of experience building scalable cloud, fintech, and e-commerce applications.',
    shortBio:
      'Detail-oriented Software Engineer specializing in C#, ASP.NET Core Web API, Angular, SQL Server, and Azure cloud services. Proven track record of delivering high-volume compliance portals, lending platforms, and multi-brand retail systems on time.',
    location: 'Chennai - 600087, India',
    email: 'tamilgunalan1999@gmail.com',
    phone: '+91 8148946201',
    availability: {
      show: true,
      text: 'Software Engineer at Cognizant · Chennai'
    },
    resumeUrl: './assets/Tamilselvan_G_Resume.pdf',
    socials: [
      { platform: 'Email', label: 'tamilgunalan1999@gmail.com', url: 'mailto:tamilgunalan1999@gmail.com' },
      { platform: 'Phone', label: '+91 8148946201', url: 'tel:+918148946201' },
      { platform: 'LinkedIn', label: 'LinkedIn', url: 'https://www.linkedin.com/' },
      { platform: 'GitHub', label: 'github.com/TamilGITvs123', url: 'https://github.com/TamilGITvs123' }
    ],
    stats: [
      { value: '5+ Yrs', label: '.NET Full-Stack Experience' },
      { value: '6+', label: 'Enterprise Portals Delivered' },
      { value: '.NET & Azure', label: 'Core Cloud Ecosystem' }
    ]
  },
  about: {
    paragraphs: [
      'I am a detail-oriented and dedicated Full-Stack .NET Developer with 5+ years of experience designing, building, and scaling enterprise web applications across global compliance, fintech lending, and e-commerce domains.',
      'Currently working as a Software Engineer at Cognizant Technology Solutions, I build cloud-native portals using ASP.NET Core Web API, Angular, Azure Cosmos DB, Azure Service Bus, and Apigee. Previously, as Deputy Project Manager at Novac Technology Solutions, I architected high-transaction backend systems, optimized SQL Server databases, and led cross-functional engineering delivery.',
      'I thrive on solving complex backend performance challenges, integrating secure third-party payment and KYC ecosystems, and collaborating across Agile teams to ship dependable software.'
    ],
    quickFacts: [
      { label: 'Current Role', value: 'Software Engineer @ Cognizant' },
      { label: 'Experience', value: '5+ Years (Since Nov 2020)' },
      { label: 'Core Stack', value: 'C#, ASP.NET Core, Angular, SQL & Azure' },
      { label: 'Location', value: 'Chennai - 600087, India' }
    ]
  },
  skills: [
    {
      category: 'Languages, .NET & ORM',
      items: [
        'C#',
        'ASP.NET Core Web API',
        'ASP.NET WebForms',
        'ADO.NET',
        'Dapper',
        'Entity Framework Core',
        'RESTful Web Services',
        'WCF Services',
        'Windows Services'
      ]
    },
    {
      category: 'Frontend Development',
      items: ['Angular', 'JavaScript', 'jQuery', 'HTML5', 'CSS3', 'WebRTC']
    },
    {
      category: 'Databases & Caching',
      items: ['SQL Server (SQL & T-SQL)', 'Azure Cosmos DB', 'Redis Cache', 'Database Design', 'Query & Performance Optimization']
    },
    {
      category: 'Cloud, DevOps & Agile',
      items: [
        'Azure Service Bus',
        'AKS (Basics)',
        'Apigee API Management',
        'IIS Web Server',
        'Jenkins (CI/CD)',
        'Azure DevOps',
        'GitHub & Bitbucket',
        'Jira & Agile Scrum'
      ]
    }
  ],
  projects: [
    {
      title: 'UPS — Global Customer Compliance Portal (GCS)',
      type: 'Cloud Compliance Portal',
      year: 'Cognizant · 2026',
      description:
        'Enterprise GCS portal engineered to manage customer compliance workflows, high-volume data synchronization, and automated reporting for UPS.',
      highlights: [
        'Implemented Azure Service Bus messaging to handle asynchronous report execution and high-volume uploading modules.',
        'Migrated large-scale legacy compliance datasets to Azure Cosmos DB for fast, scalable querying.',
        'Modernized legacy compliance letter generation using Angular client-side PDF libraries.'
      ],
      techStack: ['ASP.NET Core Web API', 'Angular', 'Azure Cosmos DB', 'Azure Service Bus', 'SQL Server', 'Apigee'],
      liveUrl: '',
      repoUrl: ''
    },
    {
      title: 'SCCLMF — Shriram Credit Lending Platform',
      type: 'Fintech & Lending',
      year: 'Novac',
      description:
        'Digital lending platform for Shriram Credit Company enabling seamless loan processing against mutual funds and equity shares.',
      highlights: [
        'Integrated third-party KYC verification APIs (Karza, DigiLocker) and mutual fund portfolio processing to dynamically calculate loan eligibility.',
        'Built high-throughput financial report generation engines powered by multithreading and Windows Services.'
      ],
      techStack: ['ASP.NET Core Web API', 'ASP.NET', 'Dapper', 'SQL Server', 'Windows Service', 'JavaScript', 'jQuery', 'HTML & CSS'],
      liveUrl: '',
      repoUrl: ''
    },
    {
      title: 'E-Commerce & Retail Suite (Floral Market, AutoTarun, Q2S, Brand Store)',
      type: 'E-Commerce & Multi-Store Retail',
      year: 'Novac',
      description:
        'End-to-end e-commerce portals and retail platforms powering online storefronts across flowers, groceries, and vehicle parts.',
      highlights: [
        'Implemented JWT authorization, third-party payment gateways (Razorpay, CCAvenue, TotalProcessing), and webhooks for secure transactions.',
        'Synchronized product listings, orders, and invoices between e-commerce portals and Kazito Retail via RESTful Web APIs.',
        'Boosted site performance with Redis caching, applied technical SEO enhancements, and built live bidding broadcasts using WebRTC.',
        'Coordinated development team tasks to ensure on-time, high-quality releases.'
      ],
      techStack: ['ASP.NET Core Web API', 'ASP.NET', 'WCF Service', 'Windows Service', 'SQL Server', 'Redis', 'WebRTC', 'JWT'],
      liveUrl: '',
      repoUrl: ''
    }
  ],
  experience: [
    {
      role: 'Software Engineer',
      company: 'Cognizant Technology Solutions',
      location: 'Chennai, India',
      period: 'January 2026 — Present',
      summary: 'Building and scaling cloud-native enterprise compliance applications on .NET, Angular, and Microsoft Azure.',
      highlights: [
        'Built and scaled a cloud-native Compliance Portal using ASP.NET Core Web API and Angular.',
        'Utilized Azure Cosmos DB to manage, query, and scale complex, unstructured datasets.',
        'Integrated Apigee API gateway to securely orchestrate and sync high-volume, user-uploaded data.'
      ]
    },
    {
      role: 'Deputy Project Manager',
      company: 'Novac Technology Solutions',
      location: 'Chennai, India',
      period: 'November 2020 — January 2026',
      summary: 'Led backend architecture, third-party fintech/payment integrations, and cross-team delivery for e-commerce and lending platforms.',
      highlights: [
        'Built and maintained scalable backend services for high-traffic e-commerce and lending platforms.',
        'Designed and optimized SQL Server databases and T-SQL queries to handle high-volume transactions with fast response times.',
        'Integrated major payment gateways (Razorpay, CCAvenue, TotalProcessing), logistics providers, and fintech KYC APIs (Karza, DigiLocker).',
        'Secured sensitive payment and customer data through encryption standards and regular security audits.'
      ]
    }
  ],
  education: [
    {
      degree: 'Bachelor of Engineering (ECE)',
      institution: 'Panimalar Engineering College, Chennai',
      period: '2016 — 2020',
      details: 'Grade: 85% — Electronics and Communication Engineering.'
    }
  ],
  highlightsSectionTitle: 'Key Highlights & Domain Impact',
  certifications: [
    {
      title: 'Cloud-Native Migration & Compliance Architecture',
      issuer: 'Cognizant · Azure Cosmos DB, Service Bus & Apigee',
      year: '2026',
      credentialUrl: ''
    },
    {
      title: 'Fintech KYC & Payment Gateway Security Integration',
      issuer: 'Razorpay, CCAvenue, TotalProcessing, Karza & DigiLocker',
      year: '2020 — 2026',
      credentialUrl: ''
    },
    {
      title: 'Engineering Leadership & Cross-Team Delivery',
      issuer: 'Deputy Project Manager · Novac Technology Solutions',
      year: '5+ Years',
      credentialUrl: ''
    }
  ],
  contact: {
    heading: "Let's build scalable software together.",
    subtext: 'Open to discussing .NET Full-Stack engineering roles, enterprise backend architecture, or collaboration opportunities.',
    footerNote: '© 2026 Tamilselvan G · Chennai, India · Built with HTML, CSS, JS & JSON.'
  }
};

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getSocialIcon(platform) {
  const key = (platform || '').toLowerCase();
  if (key.includes('github')) {
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`;
  }
  if (key.includes('linkedin')) {
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`;
  }
  if (key.includes('mail')) {
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`;
  }
  if (key.includes('phone') || key.includes('call')) {
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
  }
  return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" x2="22" y1="12" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`;
}

function applyAccentColor(hex) {
  if (!hex || !/^#([0-9a-fA-F]{6})$/.test(hex)) return;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const root = document.documentElement;
  root.style.setProperty('--accent', hex);
  root.style.setProperty('--accent-soft', `rgba(${r}, ${g}, ${b}, 0.08)`);
  root.style.setProperty('--accent-border', `rgba(${r}, ${g}, ${b}, 0.24)`);
}

function applyFavicon(initials) {
  const text = escapeHtml((initials || 'TG').slice(0, 3));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0f172a"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-weight="700" font-size="26">${text}</text></svg>`;
  let link = document.querySelector("link[rel='icon']");
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.appendChild(link);
  }
  link.href = 'data:image/svg+xml,' + encodeURIComponent(svg);
}

function configureResumeButton(el, resumeUrl) {
  if (!el) return;
  if (resumeUrl && resumeUrl.trim() !== '') {
    el.href = resumeUrl;
    el.hidden = false;
  } else {
    el.hidden = true;
  }
}

function isDirectActionUrl(url) {
  return typeof url === 'string' && (url.startsWith('mailto:') || url.startsWith('tel:'));
}

function renderPortfolio(data) {
  const meta = data.meta || {};
  const profile = data.profile || {};
  const about = data.about || {};
  const contact = data.contact || {};

  // Meta & Theme
  if (meta.pageTitle) document.title = meta.pageTitle;
  const descTag = document.querySelector('meta[name="description"]');
  if (descTag && meta.description) descTag.setAttribute('content', meta.description);
  applyAccentColor(meta.accentColor);
  applyFavicon(profile.initials || 'TG');

  // Header & Hero
  document.getElementById('nav-initials').textContent = profile.initials || 'TG';
  document.getElementById('nav-name').textContent = profile.name || '';
  document.getElementById('hero-name').textContent = profile.name || '';
  document.getElementById('hero-role').textContent = profile.role || '';
  document.getElementById('hero-headline').textContent = profile.headline || '';
  document.getElementById('hero-bio').textContent = profile.shortBio || '';

  const availBox = document.getElementById('hero-availability');
  if (profile.availability && profile.availability.show) {
    availBox.hidden = false;
    document.getElementById('hero-availability-text').textContent = profile.availability.text || '';
  } else {
    availBox.hidden = true;
  }

  configureResumeButton(document.getElementById('nav-resume-btn'), profile.resumeUrl);
  configureResumeButton(document.getElementById('hero-resume-btn'), profile.resumeUrl);
  configureResumeButton(document.getElementById('contact-resume-btn'), profile.resumeUrl);

  // Socials
  const socials = Array.isArray(profile.socials) ? profile.socials : [];
  document.getElementById('hero-socials').innerHTML = socials
    .map(
      (s) => `
      <a href="${escapeHtml(s.url)}" class="social-link" target="${isDirectActionUrl(s.url) ? '_self' : '_blank'}" rel="noopener">
        ${getSocialIcon(s.platform)}
        <span>${escapeHtml(s.label || s.platform)}</span>
      </a>`
    )
    .join('');

  document.getElementById('footer-socials').innerHTML = socials
    .map(
      (s) => `
      <a href="${escapeHtml(s.url)}" target="${isDirectActionUrl(s.url) ? '_self' : '_blank'}" rel="noopener">
        ${escapeHtml(s.platform)}
      </a>`
    )
    .join('');

  // Hero Stats
  const stats = Array.isArray(profile.stats) ? profile.stats : [];
  const statsEl = document.getElementById('hero-stats');
  statsEl.hidden = stats.length === 0;
  statsEl.innerHTML = stats
    .map(
      (st) => `
      <div class="stat-item">
        <span class="stat-value">${escapeHtml(st.value)}</span>
        <span class="stat-label">${escapeHtml(st.label)}</span>
      </div>`
    )
    .join('');

  // About
  const paragraphs = Array.isArray(about.paragraphs) ? about.paragraphs : [];
  document.getElementById('about-paragraphs').innerHTML = paragraphs
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join('');

  const facts = Array.isArray(about.quickFacts) ? about.quickFacts : [];
  document.getElementById('about-facts').innerHTML = facts
    .map(
      (f) => `
      <div class="fact-row">
        <span class="fact-label">${escapeHtml(f.label)}</span>
        <span class="fact-value">${escapeHtml(f.value)}</span>
      </div>`
    )
    .join('');

  // Skills
  const skills = Array.isArray(data.skills) ? data.skills : [];
  document.getElementById('skills-grid').innerHTML = skills
    .map(
      (group) => `
      <div class="skill-card reveal">
        <h3 class="skill-category">${escapeHtml(group.category)}</h3>
        <div class="skill-tags">
          ${(group.items || []).map((item) => `<span class="skill-tag">${escapeHtml(item)}</span>`).join('')}
        </div>
      </div>`
    )
    .join('');

  // Projects
  const projects = Array.isArray(data.projects) ? data.projects : [];
  document.getElementById('projects-grid').innerHTML = projects
    .map((proj) => {
      const highlightsHtml =
        Array.isArray(proj.highlights) && proj.highlights.length > 0
          ? `<ul class="project-highlights">${proj.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>`
          : '';

      const links = [];
      if (proj.liveUrl && proj.liveUrl.trim() !== '') {
        links.push(
          `<a href="${escapeHtml(proj.liveUrl)}" class="project-link" target="_blank" rel="noopener">Live Demo &nearr;</a>`
        );
      }
      if (proj.repoUrl && proj.repoUrl.trim() !== '') {
        links.push(
          `<a href="${escapeHtml(proj.repoUrl)}" class="project-link" target="_blank" rel="noopener">Source Code &nearr;</a>`
        );
      }

      return `
        <article class="project-card reveal">
          <div>
            <div class="project-meta">
              <span>${escapeHtml(proj.type || 'Project')}</span>
              <span>${escapeHtml(proj.year || '')}</span>
            </div>
            <h3 class="project-title">${escapeHtml(proj.title)}</h3>
            <p class="project-desc">${escapeHtml(proj.description)}</p>
            ${highlightsHtml}
          </div>
          <div class="project-footer">
            <div class="project-stack">
              ${(proj.techStack || []).map((t) => `<span class="stack-pill">${escapeHtml(t)}</span>`).join('')}
            </div>
            ${links.length > 0 ? `<div class="project-links">${links.join('')}</div>` : ''}
          </div>
        </article>`;
    })
    .join('');

  // Work Experience
  const experience = Array.isArray(data.experience) ? data.experience : [];
  document.getElementById('experience-list').innerHTML = experience
    .map(
      (exp) => `
      <div class="timeline-item reveal">
        <span class="timeline-period">${escapeHtml(exp.period)}</span>
        <h4 class="timeline-role">${escapeHtml(exp.role)}</h4>
        <p class="timeline-company">${escapeHtml(exp.company)}${exp.location ? ` &middot; ${escapeHtml(exp.location)}` : ''}</p>
        ${exp.summary ? `<p class="timeline-summary">${escapeHtml(exp.summary)}</p>` : ''}
        ${
          Array.isArray(exp.highlights) && exp.highlights.length
            ? `<ul class="timeline-bullets">${exp.highlights.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
            : ''
        }
      </div>`
    )
    .join('');

  // Education
  const education = Array.isArray(data.education) ? data.education : [];
  document.getElementById('education-list').innerHTML = education
    .map(
      (edu) => `
      <div class="edu-card reveal">
        <span class="timeline-period">${escapeHtml(edu.period)}</span>
        <h4 class="edu-degree">${escapeHtml(edu.degree)}</h4>
        <p class="edu-school">${escapeHtml(edu.institution)}</p>
        ${edu.details ? `<p class="edu-details">${escapeHtml(edu.details)}</p>` : ''}
      </div>`
    )
    .join('');

  // Highlights / Certifications
  const hlTitle = document.getElementById('highlights-section-title');
  if (hlTitle && data.highlightsSectionTitle) {
    hlTitle.textContent = data.highlightsSectionTitle;
  }
  const certs = Array.isArray(data.certifications) ? data.certifications : [];
  document.getElementById('certs-grid').innerHTML = certs
    .map(
      (c) => `
      <div class="cert-card reveal">
        <div>
          <div class="cert-top">
            <span>${escapeHtml(c.issuer)}</span>
            <span>${escapeHtml(c.year)}</span>
          </div>
          <h3 class="cert-title" style="margin-top: 8px;">${escapeHtml(c.title)}</h3>
        </div>
        ${
          c.credentialUrl && c.credentialUrl.trim() !== ''
            ? `<a href="${escapeHtml(c.credentialUrl)}" class="cert-link" target="_blank" rel="noopener">Verify Credential &nearr;</a>`
            : ''
        }
      </div>`
    )
    .join('');

  // Contact & Footer
  document.getElementById('contact-heading').textContent = contact.heading || "Let's connect.";
  document.getElementById('contact-subtext').textContent = contact.subtext || '';
  document.getElementById('footer-note').textContent =
    contact.footerNote || `© ${new Date().getFullYear()} ${profile.name || ''}`;

  const emailBtn = document.getElementById('contact-email-btn');
  if (profile.email) {
    emailBtn.href = `mailto:${profile.email}`;
    emailBtn.hidden = false;
  } else {
    emailBtn.hidden = true;
  }

  const metaParts = [];
  if (profile.email) metaParts.push(`<span>${escapeHtml(profile.email)}</span>`);
  if (profile.phone) metaParts.push(`<span>${escapeHtml(profile.phone)}</span>`);
  if (profile.location) metaParts.push(`<span>${escapeHtml(profile.location)}</span>`);
  document.getElementById('contact-meta').innerHTML = metaParts.join('');

  // Copy email button handler
  const copyBtn = document.getElementById('copy-email-btn');
  const copyLabel = document.getElementById('copy-email-label');
  if (profile.email) {
    copyBtn.hidden = false;
    copyBtn.onclick = async () => {
      try {
        await navigator.clipboard.writeText(profile.email);
        copyLabel.textContent = 'Copied!';
        setTimeout(() => {
          copyLabel.textContent = 'Copy Email';
        }, 2000);
      } catch {
        window.location.href = `mailto:${profile.email}`;
      }
    };
  } else {
    copyBtn.hidden = true;
  }

  initRevealAnimations();
}

function initRevealAnimations() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  items.forEach((el) => observer.observe(el));
}

function initNavigation() {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Active nav link highlight on scroll
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  window.addEventListener(
    'scroll',
    () => {
      let currentId = '';
      sections.forEach((sec) => {
        const top = sec.offsetTop - 120;
        if (window.scrollY >= top) {
          currentId = sec.getAttribute('id');
        }
      });
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
      });
    },
    { passive: true }
  );
}

function initLocalBannerControls() {
  const banner = document.getElementById('local-file-banner');
  const dismiss = document.getElementById('dismiss-banner');
  const picker = document.getElementById('json-file-picker');

  if (dismiss && banner) {
    dismiss.addEventListener('click', () => {
      banner.hidden = true;
    });
  }

  if (picker) {
    picker.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          renderPortfolio(parsed);
          if (banner) banner.hidden = true;
        } catch (err) {
          alert('Invalid JSON format in data.json. Please check for missing commas or quotes.\n\n' + err.message);
        }
      };
      reader.readAsText(file);
    });
  }
}

async function boot() {
  initNavigation();
  initLocalBannerControls();

  try {
    const response = await fetch('./data.json', { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    renderPortfolio(data);
  } catch (err) {
    console.warn('Could not fetch ./data.json directly, using fallback data:', err);
    renderPortfolio(FALLBACK_DATA);
    if (window.location.protocol === 'file:') {
      const banner = document.getElementById('local-file-banner');
      if (banner) banner.hidden = false;
    }
  }
}

document.addEventListener('DOMContentLoaded', boot);
