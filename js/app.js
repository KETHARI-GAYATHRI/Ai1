// ===== AI Resume Search Platform - Application Logic =====

// ===== TOAST NOTIFICATION =====
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ===== MOCK DATA =====
const candidates = [
  {
    name: "Alex Johnson", initials: "AJ", title: "Senior Python Developer",
    email: "alex.j@email.com", phone: "+1 (555) 123-4567", location: "San Francisco, CA",
    skills: ["Python", "Django", "Machine Learning", "AWS", "Docker", "PostgreSQL"],
    experience: "7 years", education: "M.S. Computer Science",
    score: 92, scoreClass: "score-high", status: "none",
    summary: "Strong candidate with extensive experience in Python development, machine learning, and cloud infrastructure. Demonstrates leadership qualities and a track record of delivering scalable solutions.",
    questions: [
      "Can you walk us through a recent ML pipeline you've built from scratch?",
      "How do you approach optimizing Python applications for large-scale data processing?",
      "Describe your experience with cloud-native architectures and microservices."
    ],
    resume: `<strong>PROFESSIONAL SUMMARY</strong>\nResults-driven Senior Python Developer with 7+ years of experience designing and implementing scalable software solutions. Expertise in <mark>machine learning</mark>, data engineering, and <mark>cloud infrastructure</mark>.\n\n<strong>EXPERIENCE</strong>\n<strong>Senior Python Developer — TechCorp Inc.</strong> (2021–Present)\n• Led development of an ML-powered recommendation engine serving 2M+ users\n• Architected microservices platform using <mark>Python</mark>, FastAPI, and <mark>Docker</mark>\n• Reduced data processing time by 60% through pipeline optimization\n\n<strong>Python Developer — DataFlow Solutions</strong> (2019–2021)\n• Built ETL pipelines processing 10TB+ data daily using Apache Spark\n• Implemented CI/CD workflows with Jenkins and <mark>AWS</mark> CodePipeline\n\n<strong>EDUCATION</strong>\nM.S. Computer Science — Stanford University (2018)\nB.S. Computer Science — UC Berkeley (2016)\n\n<strong>SKILLS</strong>\n<mark>Python</mark>, <mark>Django</mark>, FastAPI, <mark>Machine Learning</mark>, TensorFlow, PyTorch, <mark>AWS</mark>, <mark>Docker</mark>, Kubernetes, <mark>PostgreSQL</mark>, Redis, Apache Spark`
  },
  {
    name: "Sarah Williams", initials: "SW", title: "Full Stack JavaScript Developer",
    email: "sarah.w@email.com", phone: "+1 (555) 234-5678", location: "New York, NY",
    skills: ["JavaScript", "React", "Node.js", "TypeScript", "MongoDB", "GraphQL"],
    experience: "5 years", education: "B.S. Software Engineering",
    score: 87, scoreClass: "score-high", status: "none",
    summary: "Versatile full-stack developer with strong React and Node.js expertise. Excellent at building responsive, user-friendly applications with clean architecture.",
    questions: [
      "How do you manage state in large-scale React applications?",
      "Describe your approach to API design and performance optimization.",
      "Tell us about a challenging debugging experience with Node.js."
    ],
    resume: `<strong>PROFESSIONAL SUMMARY</strong>\nCreative Full Stack Developer with 5 years of experience building modern web applications. Passionate about clean code, responsive design, and exceptional user experiences.\n\n<strong>EXPERIENCE</strong>\n<strong>Senior Frontend Developer — WebStudio</strong> (2022–Present)\n• Built React-based SaaS dashboard serving 500K+ monthly users\n• Implemented <mark>GraphQL</mark> API layer reducing data fetching by 40%\n\n<strong>Full Stack Developer — AppWorks</strong> (2020–2022)\n• Developed full-stack applications using <mark>React</mark>, <mark>Node.js</mark>, and <mark>MongoDB</mark>\n• Led migration from JavaScript to <mark>TypeScript</mark> across 200K+ lines of code\n\n<strong>EDUCATION</strong>\nB.S. Software Engineering — NYU (2020)`
  },
  {
    name: "Michael Chen", initials: "MC", title: "Data Scientist",
    email: "m.chen@email.com", phone: "+1 (555) 345-6789", location: "Seattle, WA",
    skills: ["Python", "R", "TensorFlow", "SQL", "Tableau", "Statistics"],
    experience: "6 years", education: "Ph.D. Statistics",
    score: 85, scoreClass: "score-high", status: "none",
    summary: "Data-driven scientist with deep expertise in statistical modeling and machine learning. Published researcher with strong analytical skills.",
    questions: [
      "Explain a time you used A/B testing to drive a product decision.",
      "How do you validate your machine learning models in production?",
      "What's your approach to communicating complex data insights to stakeholders?"
    ],
    resume: `<strong>PROFESSIONAL SUMMARY</strong>\nData Scientist with 6 years of experience in statistical modeling, <mark>machine learning</mark>, and data visualization. Ph.D. in Statistics with published research.\n\n<strong>EXPERIENCE</strong>\n<strong>Senior Data Scientist — AnalyticsPro</strong> (2021–Present)\n• Developed predictive models improving customer retention by 25%\n• Built real-time dashboards using <mark>Python</mark> and <mark>Tableau</mark>\n\n<strong>EDUCATION</strong>\nPh.D. Statistics — University of Washington (2020)`
  },
  {
    name: "Priya Patel", initials: "PP", title: "DevOps Engineer",
    email: "priya.p@email.com", phone: "+1 (555) 456-7890", location: "Austin, TX",
    skills: ["AWS", "Kubernetes", "Docker", "Terraform", "Python", "CI/CD"],
    experience: "4 years", education: "B.S. Computer Science",
    score: 78, scoreClass: "score-medium", status: "none",
    summary: "Experienced DevOps engineer with strong cloud infrastructure skills. Expert at building automated deployment pipelines and managing container orchestration.",
    questions: [
      "How do you approach infrastructure as code in a multi-cloud environment?",
      "Describe your experience managing Kubernetes clusters at scale.",
      "What monitoring and alerting strategies have you implemented?"
    ],
    resume: `<strong>PROFESSIONAL SUMMARY</strong>\nDevOps Engineer with 4 years of experience in cloud infrastructure and automation. Skilled in <mark>AWS</mark>, <mark>Kubernetes</mark>, and <mark>Terraform</mark>.\n\n<strong>EXPERIENCE</strong>\n<strong>DevOps Engineer — CloudFirst</strong> (2022–Present)\n• Managed <mark>Kubernetes</mark> clusters serving 100+ microservices\n• Implemented <mark>Terraform</mark> IaC reducing provisioning time by 80%\n\n<strong>EDUCATION</strong>\nB.S. Computer Science — UT Austin (2021)`
  },
  {
    name: "David Kim", initials: "DK", title: "Backend Java Developer",
    email: "david.k@email.com", phone: "+1 (555) 567-8901", location: "Chicago, IL",
    skills: ["Java", "Spring Boot", "Microservices", "SQL", "Kafka", "Redis"],
    experience: "8 years", education: "M.S. Software Engineering",
    score: 74, scoreClass: "score-medium", status: "none",
    summary: "Seasoned Java developer with expertise in enterprise applications and microservices architecture. Strong background in high-throughput distributed systems.",
    questions: [
      "How do you design microservices for scalability and fault tolerance?",
      "Describe your experience with event-driven architecture using Kafka.",
      "How do you ensure data consistency in distributed systems?"
    ],
    resume: `<strong>PROFESSIONAL SUMMARY</strong>\n8+ years experienced Java developer specializing in enterprise applications and <mark>microservices</mark> architecture.\n\n<strong>EXPERIENCE</strong>\n<strong>Lead Java Developer — EnterpriseSoft</strong> (2020–Present)\n• Designed <mark>microservices</mark> platform handling 1M+ transactions/day\n• Implemented event-driven architecture using <mark>Kafka</mark>\n\n<strong>EDUCATION</strong>\nM.S. Software Engineering — Illinois Tech (2017)`
  },
  {
    name: "Emily Rodriguez", initials: "ER", title: "UI/UX Designer & Frontend Dev",
    email: "emily.r@email.com", phone: "+1 (555) 678-9012", location: "Los Angeles, CA",
    skills: ["React", "Figma", "CSS", "JavaScript", "Accessibility", "Design Systems"],
    experience: "4 years", education: "B.A. Design",
    score: 71, scoreClass: "score-medium", status: "none",
    summary: "Creative designer-developer hybrid with a passion for accessible and beautiful interfaces. Strong portfolio of design system implementations.",
    questions: [
      "How do you balance aesthetic design with accessibility requirements?",
      "Walk us through your design system creation process.",
      "How do you collaborate with backend engineers on API contracts?"
    ],
    resume: `<strong>PROFESSIONAL SUMMARY</strong>\nUI/UX Designer & Frontend Developer with 4 years creating beautiful, accessible web experiences.\n\n<strong>EXPERIENCE</strong>\n<strong>Senior UI Developer — DesignLab</strong> (2023–Present)\n• Built component library used across 10+ products\n• Achieved WCAG 2.1 AA compliance across all products\n\n<strong>EDUCATION</strong>\nB.A. Design — UCLA (2021)`
  },
  {
    name: "James Wilson", initials: "JW", title: "Machine Learning Engineer",
    email: "james.w@email.com", phone: "+1 (555) 111-2222", location: "Boston, MA",
    skills: ["Python", "PyTorch", "LLMs", "NLP", "Computer Vision", "AWS"],
    experience: "5 years", education: "M.S. AI/ML",
    score: 95, scoreClass: "score-high", status: "none",
    summary: "Exceptional ML engineer with cutting-edge LLM and NLP expertise. Published multiple papers on transformer architectures.",
    questions: [
      "What's your experience fine-tuning large language models for domain-specific tasks?",
      "How do you evaluate model performance beyond standard metrics?",
      "Describe a production ML system you've designed end-to-end."
    ],
    resume: `<strong>PROFESSIONAL SUMMARY</strong>\nMachine Learning Engineer with 5 years of experience in NLP, computer vision, and LLM development.\n\n<strong>EXPERIENCE</strong>\n<strong>ML Engineer — AI Research Co.</strong> (2022–Present)\n• Fine-tuned <mark>LLMs</mark> for enterprise document understanding\n• Built <mark>NLP</mark> pipeline processing 50K+ documents daily\n\n<strong>EDUCATION</strong>\nM.S. AI/ML — MIT (2021)`
  },
  {
    name: "Lisa Thompson", initials: "LT", title: "Cloud Architect",
    email: "lisa.t@email.com", phone: "+1 (555) 333-4444", location: "Denver, CO",
    skills: ["AWS", "Azure", "GCP", "Terraform", "Security", "Networking"],
    experience: "10 years", education: "B.S. IT",
    score: 68, scoreClass: "score-medium", status: "none",
    summary: "Senior cloud architect with multi-cloud expertise and strong security focus. Led cloud migrations for Fortune 500 companies.",
    questions: [
      "How do you approach multi-cloud strategy and vendor lock-in concerns?",
      "Describe your approach to cloud security and compliance.",
      "What's your experience with cost optimization in cloud environments?"
    ],
    resume: `<strong>PROFESSIONAL SUMMARY</strong>\nCloud Architect with 10 years designing and managing enterprise cloud infrastructure across <mark>AWS</mark>, <mark>Azure</mark>, and <mark>GCP</mark>.\n\n<strong>EXPERIENCE</strong>\n<strong>Principal Cloud Architect — CloudScale</strong> (2020–Present)\n• Led cloud migration for 3 Fortune 500 clients\n\n<strong>EDUCATION</strong>\nB.S. Information Technology — Colorado State (2015)`
  },
  {
    name: "Robert Martinez", initials: "RM", title: "Junior Python Developer",
    email: "r.martinez@email.com", phone: "+1 (555) 555-6666", location: "Miami, FL",
    skills: ["Python", "Flask", "SQL", "Git", "HTML/CSS", "REST APIs"],
    experience: "1 year", education: "B.S. Computer Science",
    score: 55, scoreClass: "score-low", status: "none",
    summary: "Motivated junior developer with foundational Python skills. Shows strong learning aptitude and enthusiasm for backend development.",
    questions: [
      "What projects have you built independently to strengthen your skills?",
      "How do you approach learning new technologies or frameworks?",
      "Describe a bug you encountered and how you solved it."
    ],
    resume: `<strong>PROFESSIONAL SUMMARY</strong>\nJunior Python Developer with 1 year of professional experience building web applications with <mark>Flask</mark> and REST APIs.\n\n<strong>EXPERIENCE</strong>\n<strong>Junior Developer — StartupXYZ</strong> (2025–Present)\n• Built REST APIs using <mark>Python</mark> and <mark>Flask</mark>\n\n<strong>EDUCATION</strong>\nB.S. Computer Science — FIU (2024)`
  },
  {
    name: "Anna Kowalski", initials: "AK", title: "QA Automation Engineer",
    email: "anna.k@email.com", phone: "+1 (555) 777-8888", location: "Portland, OR",
    skills: ["Selenium", "Python", "Cypress", "CI/CD", "Jest", "Performance Testing"],
    experience: "3 years", education: "B.S. Computer Science",
    score: 62, scoreClass: "score-medium", status: "none",
    summary: "Detail-oriented QA automation engineer with expertise in building robust test suites across multiple frameworks.",
    questions: [
      "How do you decide what to automate vs. test manually?",
      "Describe your approach to performance testing at scale.",
      "How do you integrate automated tests into CI/CD pipelines?"
    ],
    resume: `<strong>PROFESSIONAL SUMMARY</strong>\nQA Automation Engineer with 3 years of experience building comprehensive test suites.\n\n<strong>EXPERIENCE</strong>\n<strong>QA Engineer — QualitySoft</strong> (2023–Present)\n• Built <mark>Selenium</mark> and <mark>Cypress</mark> test frameworks covering 95% of critical paths\n\n<strong>EDUCATION</strong>\nB.S. Computer Science — Oregon State (2022)`
  }
];

// Track filtered results separately
let filteredCandidates = [...candidates];
let lastSearchQuery = '';

// ===== AUTH FUNCTIONS =====
let isLoginMode = true;

function toggleAuthMode(e) {
  e.preventDefault();
  isLoginMode = !isLoginMode;
  const title = document.getElementById('auth-title');
  const subtitle = document.getElementById('auth-subtitle');
  const btn = document.getElementById('auth-btn');
  const toggleText = document.getElementById('auth-toggle-text');
  const toggle = document.getElementById('auth-toggle');
  const nameGroup = document.getElementById('name-group');
  const confirmGroup = document.getElementById('confirm-password-group');

  if (isLoginMode) {
    title.textContent = 'HR Login';
    subtitle.textContent = 'Sign in to your dashboard';
    btn.textContent = 'Sign In';
    toggleText.textContent = "Don't have an account?";
    toggle.textContent = 'Sign Up';
    nameGroup.style.display = 'none';
    confirmGroup.style.display = 'none';
  } else {
    title.textContent = 'Create Account';
    subtitle.textContent = 'Start your free trial today';
    btn.textContent = 'Create Account';
    toggleText.textContent = 'Already have an account?';
    toggle.textContent = 'Sign In';
    nameGroup.style.display = 'block';
    confirmGroup.style.display = 'block';
  }
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('auth-email').value.trim();
  const password = document.getElementById('auth-password').value;

  if (!email || !password) {
    showToast('Please fill in all fields.', 'error');
    return false;
  }

  if (!isLoginMode) {
    // ===== SIGNUP MODE =====
    const name = document.getElementById('signup-name').value.trim();
    const confirmPassword = document.getElementById('confirm-password').value;

    if (!name) {
      showToast('Please enter your full name.', 'error');
      return false;
    }
    if (password.length < 6) {
      showToast('Password must be at least 6 characters.', 'error');
      return false;
    }
    if (password !== confirmPassword) {
      showToast('Passwords do not match.', 'error');
      return false;
    }

    // Store user in localStorage
    const users = JSON.parse(localStorage.getItem('resumeai_users') || '[]');
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      showToast('An account with this email already exists.', 'error');
      return false;
    }

    users.push({ name, email, password });
    localStorage.setItem('resumeai_users', JSON.stringify(users));

    showToast('Account created successfully! Please sign in.', 'success');

    // Switch to login mode
    isLoginMode = true;
    toggleAuthMode({ preventDefault: () => {} });
    // Flip it back since toggleAuthMode flips isLoginMode
    isLoginMode = true;
    document.getElementById('auth-email').value = email;
    document.getElementById('auth-password').value = '';

    return false;
  }

  // ===== LOGIN MODE =====
  const users = JSON.parse(localStorage.getItem('resumeai_users') || '[]');
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    // Allow demo login with any credentials if no users exist
    if (users.length === 0) {
      proceedToApp('Demo User');
      return false;
    }
    showToast('Invalid email or password. Please try again.', 'error');
    return false;
  }

  proceedToApp(user.name);
  return false;
}

function proceedToApp(userName) {
  showToast(`Welcome back, ${userName}!`, 'success');
  document.getElementById('login-page').classList.remove('active');
  document.getElementById('login-page').style.display = 'none';
  document.getElementById('top-nav').style.display = 'flex';
  document.getElementById('app-content').style.display = 'block';

  // Update the welcome name
  const firstName = userName.split(' ')[0];
  const welcomeHeading = document.querySelector('#dashboard-page .dashboard-header h1');
  if (welcomeHeading) welcomeHeading.textContent = `👋 Welcome back, ${firstName}`;

  // Update nav profile
  const initials = userName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  const avatarEl = document.querySelector('.nav-profile .avatar');
  const nameEl = document.querySelector('.nav-profile .profile-info .name');
  if (avatarEl) avatarEl.textContent = initials;
  if (nameEl) nameEl.textContent = userName;

  initCharts();
}

// ===== NAVIGATION =====
function navigateTo(page, e) {
  if (e) e.preventDefault();
  const pages = document.querySelectorAll('#app-content .page');
  pages.forEach(p => p.classList.remove('active'));
  document.getElementById(page + '-page').classList.add('active');

  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('data-page') === page);
  });

  if (page === 'results') renderResults();
  if (page === 'reports') initReportCharts();
  window.scrollTo(0, 0);
}

function toggleMobileNav() {
  const links = document.querySelector('.nav-links');
  links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
  if (links.style.display === 'flex') {
    links.style.position = 'absolute';
    links.style.top = '64px';
    links.style.left = '0';
    links.style.right = '0';
    links.style.background = '#fff';
    links.style.flexDirection = 'column';
    links.style.padding = '16px';
    links.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
    links.style.zIndex = '999';
  }
}

function toggleProfileMenu() {
  alert('Profile Settings — Coming soon!');
}

// ===== SEARCH WITH SKILLS MATCHING =====
function performSearch() {
  const query = document.getElementById('dashboard-search').value.trim();
  if (!query) {
    showToast('Please enter skills or keywords to search.', 'info');
    return;
  }

  lastSearchQuery = query;
  document.getElementById('search-query').textContent = query;

  // Parse search query into keywords
  const keywords = query.toLowerCase().split(/[\s,;]+/).filter(k => k.length > 1);

  // Score each candidate based on skills match
  filteredCandidates = [];
  candidates.forEach(c => {
    const candidateSkillsLower = c.skills.map(s => s.toLowerCase());
    const candidateTitleLower = c.title.toLowerCase();
    let matchCount = 0;
    let matchedSkills = [];

    keywords.forEach(keyword => {
      // Check against skills
      const skillMatch = candidateSkillsLower.find(s => s.includes(keyword));
      if (skillMatch) {
        matchCount++;
        matchedSkills.push(skillMatch);
      }
      // Also check title
      if (candidateTitleLower.includes(keyword)) {
        matchCount++;
      }
    });

    if (matchCount > 0) {
      c._matchCount = matchCount;
      c._matchPercent = Math.round((matchCount / keywords.length) * 100);
      c._matchedSkills = [...new Set(matchedSkills)];
      // Auto-set status based on match if not manually changed
      if (c.status === 'none') {
        c._autoStatus = c._matchPercent >= 50 ? 'shortlisted' : 'review';
      }
      filteredCandidates.push(c);
    } else {
      c._matchCount = 0;
      c._matchPercent = 0;
      c._matchedSkills = [];
      c._autoStatus = 'rejected';
    }
  });

  // Sort by match count descending
  filteredCandidates.sort((a, b) => b._matchCount - a._matchCount);

  const rejectedCount = candidates.length - filteredCandidates.length;
  showToast(`Found ${filteredCandidates.length} matching candidates. ${rejectedCount} rejected.`, 'success');

  navigateTo('results');
}

// ===== RESULTS =====
function renderResults() {
  const grid = document.getElementById('results-grid');
  grid.innerHTML = '';

  const resultsToShow = filteredCandidates.length > 0 || lastSearchQuery ? filteredCandidates : candidates;

  document.getElementById('results-count').textContent = resultsToShow.length;

  // Update summary
  const summaryEl = document.getElementById('results-summary');
  if (summaryEl && lastSearchQuery) {
    const shortlistedCount = resultsToShow.filter(c => c.status === 'shortlisted' || c._autoStatus === 'shortlisted').length;
    const rejectedCount = candidates.length - resultsToShow.length;
    summaryEl.innerHTML = `<span class="badge badge-green">✅ ${shortlistedCount} Shortlisted</span>
      <span class="badge badge-yellow">👀 ${resultsToShow.length - shortlistedCount} Review</span>
      <span class="badge badge-red">❌ ${rejectedCount} Rejected</span>`;
    summaryEl.style.display = 'flex';
  } else if (summaryEl) {
    summaryEl.style.display = 'none';
  }

  if (resultsToShow.length === 0) {
    grid.innerHTML = `<div class="no-results">
      <div style="font-size:64px;margin-bottom:16px;">🔍</div>
      <h3>No matching candidates found</h3>
      <p style="color:var(--text-light);margin-top:8px;">Try different keywords or fewer filters</p>
    </div>`;
    return;
  }

  resultsToShow.forEach((c, i) => {
    const card = document.createElement('div');
    card.className = 'candidate-card';
    card.style.animationDelay = (i * 0.05) + 's';
    card.style.animation = 'slideUp 0.5s ease forwards';
    card.style.opacity = '0';

    const realIndex = candidates.indexOf(c);
    const currentStatus = c.status !== 'none' ? c.status : (c._autoStatus || 'none');

    let statusBadge = '';
    if (currentStatus === 'shortlisted') {
      statusBadge = '<div class="candidate-status-badge shortlisted">⭐ Shortlisted</div>';
    } else if (currentStatus === 'rejected') {
      statusBadge = '<div class="candidate-status-badge rejected">✖ Rejected</div>';
    } else if (currentStatus === 'review') {
      statusBadge = '<div class="candidate-status-badge review">👀 Under Review</div>';
    }

    // Highlight matched skills
    const skillsHtml = c.skills.slice(0, 4).map(s => {
      const isMatched = c._matchedSkills && c._matchedSkills.includes(s.toLowerCase());
      return `<span class="${isMatched ? 'matched' : ''}">${s}</span>`;
    }).join('');

    // Match score badge
    const matchInfo = c._matchPercent !== undefined
      ? `<div class="match-score">${c._matchPercent}% match</div>`
      : '';

    card.innerHTML = `
      ${statusBadge}
      <div class="score-badge ${c.scoreClass}">${c.score}%</div>
      <div class="candidate-avatar">${c.initials}</div>
      <h3>${c.name}</h3>
      <p class="candidate-title">${c.title}</p>
      ${matchInfo}
      <div class="skills-tags">${skillsHtml}</div>
      <div class="candidate-meta">
        <span>💼 ${c.experience}</span>
        <span>🎓 ${c.education}</span>
      </div>
      <div class="card-actions">
        <button class="btn btn-primary btn-sm" onclick="viewCandidate(${realIndex})">View Full Resume</button>
        <button class="btn ${currentStatus === 'shortlisted' ? 'btn-success' : 'btn-outline'} btn-sm" onclick="toggleShortlist(${realIndex}, event)">
          ${currentStatus === 'shortlisted' ? '⭐ Shortlisted' : '⭐ Shortlist'}
        </button>
        <button class="btn ${currentStatus === 'rejected' ? 'btn-danger' : 'btn-outline'} btn-sm" onclick="toggleReject(${realIndex}, event)" style="padding:8px 10px;">
          ✖
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function toggleShortlist(index, e) {
  if (e) e.stopPropagation();
  const c = candidates[index];
  if (c.status === 'shortlisted') {
    c.status = 'none';
    showToast(`${c.name} removed from shortlist.`, 'info');
  } else {
    c.status = 'shortlisted';
    showToast(`${c.name} has been shortlisted! ⭐`, 'success');
  }
  renderResults();
}

function toggleReject(index, e) {
  if (e) e.stopPropagation();
  const c = candidates[index];
  if (c.status === 'rejected') {
    c.status = 'none';
    showToast(`${c.name} rejection removed.`, 'info');
  } else {
    c.status = 'rejected';
    showToast(`${c.name} has been rejected.`, 'error');
  }
  renderResults();
}

function sortResults() {
  const val = document.getElementById('sort-select').value;
  if (val === 'relevance') filteredCandidates.sort((a, b) => (b._matchCount || b.score) - (a._matchCount || a.score));
  else if (val === 'experience') filteredCandidates.sort((a, b) => parseInt(b.experience) - parseInt(a.experience));
  else if (val === 'skills') filteredCandidates.sort((a, b) => b.skills.length - a.skills.length);
  renderResults();
}

// ===== CANDIDATE DETAILS =====
let currentCandidateIndex = -1;

function viewCandidate(index) {
  currentCandidateIndex = index;
  const c = candidates[index];
  document.getElementById('detail-avatar').textContent = c.initials;
  document.getElementById('detail-name').textContent = c.name;
  document.getElementById('detail-title').textContent = c.title;
  document.getElementById('detail-email').textContent = '✉️ ' + c.email;
  document.getElementById('detail-phone').textContent = '📱 ' + c.phone;
  document.getElementById('detail-location').textContent = '📍 ' + c.location;
  document.getElementById('detail-skills').innerHTML = c.skills.map(s => {
    const isMatched = c._matchedSkills && c._matchedSkills.includes(s.toLowerCase());
    return `<span class="badge ${isMatched ? 'badge-green' : 'badge-blue'}">${s}${isMatched ? ' ✓' : ''}</span>`;
  }).join(' ');
  document.getElementById('detail-resume').innerHTML = c.resume.replace(/\n/g, '<br>');
  document.getElementById('detail-ai-summary').textContent = c.summary;
  document.getElementById('detail-questions').innerHTML = c.questions.map(q => `<li>${q}</li>`).join('');
  const scoreDisplay = document.getElementById('detail-score-display');
  scoreDisplay.textContent = c.score + '%';
  scoreDisplay.style.color = c.score >= 80 ? 'var(--success)' : c.score >= 60 ? 'var(--warning)' : 'var(--danger)';

  // Update shortlist/reject buttons based on status
  updateDetailActions(index);

  navigateTo('details');
}

function updateDetailActions(index) {
  const c = candidates[index];
  const currentStatus = c.status !== 'none' ? c.status : (c._autoStatus || 'none');

  const shortlistBtn = document.getElementById('detail-shortlist-btn');
  const rejectBtn = document.getElementById('detail-reject-btn');

  if (shortlistBtn) {
    if (currentStatus === 'shortlisted') {
      shortlistBtn.className = 'btn btn-success';
      shortlistBtn.innerHTML = '⭐ Shortlisted — Click to Undo';
    } else {
      shortlistBtn.className = 'btn btn-success';
      shortlistBtn.innerHTML = '⭐ Shortlist Candidate';
    }
  }
  if (rejectBtn) {
    if (currentStatus === 'rejected') {
      rejectBtn.className = 'btn btn-danger';
      rejectBtn.innerHTML = '✖ Rejected — Click to Undo';
    } else {
      rejectBtn.className = 'btn btn-danger';
      rejectBtn.innerHTML = '✖ Reject Candidate';
    }
  }
}

function shortlistFromDetail() {
  if (currentCandidateIndex < 0) return;
  toggleShortlist(currentCandidateIndex);
  updateDetailActions(currentCandidateIndex);
}

function rejectFromDetail() {
  if (currentCandidateIndex < 0) return;
  toggleReject(currentCandidateIndex);
  updateDetailActions(currentCandidateIndex);
}

// ===== FILE UPLOAD =====
let uploadedCount = 6; // Start with the 6 existing rows

const dropZone = document.getElementById('drop-zone');
if (dropZone) {
  dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('drag-over'); });
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('drag-over');
    handleFiles(e.dataTransfer.files);
  });
}

function handleFiles(files) {
  if (!files || files.length === 0) return;
  const progress = document.getElementById('upload-progress');
  const bar = document.getElementById('progress-bar');
  const statusEl = document.getElementById('upload-status');
  const percentEl = document.getElementById('upload-percent');
  progress.style.display = 'block';
  statusEl.textContent = `Uploading ${files.length} file(s)...`;

  const fileList = Array.from(files);

  let pct = 0;
  const interval = setInterval(() => {
    pct += Math.random() * 15;
    if (pct >= 100) {
      pct = 100;
      clearInterval(interval);
      statusEl.textContent = `✅ ${files.length} file(s) uploaded successfully!`;

      // Add uploaded files to the table
      fileList.forEach(file => {
        addFileToTable(file);
      });

      showToast(`${files.length} resume(s) uploaded and parsed successfully!`, 'success');

      setTimeout(() => { progress.style.display = 'none'; }, 3000);
    }
    bar.style.width = pct + '%';
    percentEl.textContent = Math.round(pct) + '%';
  }, 300);
}

function addFileToTable(file) {
  const tbody = document.getElementById('upload-table-body');
  const row = document.createElement('tr');
  row.style.animation = 'slideUp 0.4s ease';

  // Extract candidate name from filename
  const fileName = file.name;
  const nameFromFile = fileName
    .replace(/\.(pdf|docx|doc|txt)$/i, '')
    .replace(/[_-]/g, ' ')
    .replace(/resume|cv|curriculum|vitae/gi, '')
    .trim();

  // Capitalize each word
  const candidateName = nameFromFile
    .split(' ')
    .filter(w => w.length > 0)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ') || 'Unknown Candidate';

  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  uploadedCount++;

  row.innerHTML = `
    <td><strong>${candidateName}</strong></td>
    <td>${fileName}</td>
    <td>${dateStr}</td>
    <td><div class="status"><span class="status-dot completed"></span> Completed</div></td>
    <td><div class="actions"><button class="btn btn-outline btn-sm" onclick="showToast('Resume preview coming soon!', 'info')">View</button><button class="btn btn-danger btn-sm" onclick="removeUploadRow(this)">Delete</button></div></td>
  `;

  tbody.insertBefore(row, tbody.firstChild);
  updateUploadCount();
}

function removeUploadRow(btn) {
  const row = btn.closest('tr');
  row.style.opacity = '0';
  row.style.transform = 'translateX(20px)';
  row.style.transition = 'all 0.3s ease';
  setTimeout(() => {
    row.remove();
    uploadedCount--;
    updateUploadCount();
    showToast('Resume deleted.', 'info');
  }, 300);
}

function updateUploadCount() {
  const badge = document.querySelector('#upload-page .badge');
  if (badge) badge.textContent = `${document.querySelectorAll('#upload-table-body tr').length} Total`;
}

// ===== CHARTS =====
let chartsInitialized = false;
let reportChartsInitialized = false;

function initCharts() {
  if (chartsInitialized) return;
  chartsInitialized = true;

  const colors = ['#1E3A8A', '#3B82F6', '#60A5FA', '#93C5FD', '#BFDBFE', '#7C3AED', '#EC4899', '#F59E0B'];

  // Skills Pie Chart
  new Chart(document.getElementById('skills-pie-chart'), {
    type: 'doughnut',
    data: {
      labels: ['Python', 'JavaScript', 'Java', 'React', 'AWS', 'SQL', 'Docker', 'ML'],
      datasets: [{
        data: [420, 380, 290, 350, 310, 340, 220, 180],
        backgroundColor: colors,
        borderWidth: 0,
        hoverOffset: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { position: 'right', labels: { padding: 16, usePointStyle: true, pointStyleWidth: 10, font: { size: 12, family: 'Inter' } } }
      }
    }
  });

  // Experience Bar Chart
  new Chart(document.getElementById('experience-bar-chart'), {
    type: 'bar',
    data: {
      labels: ['0-2 yrs', '2-4 yrs', '4-6 yrs', '6-8 yrs', '8-10 yrs', '10+ yrs'],
      datasets: [{
        label: 'Candidates',
        data: [340, 520, 680, 450, 380, 280],
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderRadius: 8,
        borderSkipped: false,
        barThickness: 36
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { font: { family: 'Inter', size: 11 } } },
        x: { grid: { display: false }, ticks: { font: { family: 'Inter', size: 11 } } }
      }
    }
  });
}

function initReportCharts() {
  if (reportChartsInitialized) return;
  reportChartsInitialized = true;

  const colors = ['#1E3A8A', '#3B82F6', '#60A5FA', '#93C5FD', '#BFDBFE', '#7C3AED', '#EC4899', '#F59E0B'];

  new Chart(document.getElementById('report-skills-chart'), {
    type: 'doughnut',
    data: {
      labels: ['Python', 'JavaScript', 'Java', 'React', 'AWS', 'SQL'],
      datasets: [{ data: [420, 380, 290, 350, 310, 340], backgroundColor: colors, borderWidth: 0, hoverOffset: 8 }]
    },
    options: { responsive: true, plugins: { legend: { position: 'bottom', labels: { padding: 16, usePointStyle: true, font: { size: 12, family: 'Inter' } } } } }
  });

  new Chart(document.getElementById('report-exp-chart'), {
    type: 'bar',
    data: {
      labels: ['0-2 yrs', '2-4 yrs', '4-6 yrs', '6-8 yrs', '8-10 yrs', '10+ yrs'],
      datasets: [{ label: 'Candidates', data: [340, 520, 680, 450, 380, 280], backgroundColor: 'rgba(59,130,246,0.8)', borderRadius: 8, barThickness: 30 }]
    },
    options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } }, x: { grid: { display: false } } } }
  });

  new Chart(document.getElementById('report-edu-chart'), {
    type: 'pie',
    data: {
      labels: ["Bachelor's", "Master's", "PhD", "Diploma", "Other"],
      datasets: [{ data: [1200, 800, 250, 350, 150], backgroundColor: ['#3B82F6', '#1E3A8A', '#7C3AED', '#60A5FA', '#93C5FD'], borderWidth: 0 }]
    },
    options: { responsive: true, plugins: { legend: { position: 'bottom', labels: { padding: 16, usePointStyle: true, font: { size: 12, family: 'Inter' } } } } }
  });

  new Chart(document.getElementById('report-timeline-chart'), {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      datasets: [{
        label: 'Resumes Uploaded',
        data: [120, 190, 280, 310, 250, 340, 420, 380, 460, 520, 480, 550],
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59,130,246,0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#3B82F6',
        pointRadius: 4,
        pointHoverRadius: 7
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } },
        x: { grid: { display: false } }
      }
    }
  });
}
