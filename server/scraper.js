import axios from 'axios';
import * as cheerio from 'cheerio';

// ── Demo/Mock Data Generator ───────────────────────────────────────
const COMPANIES = [
  'Google', 'Meta', 'Amazon', 'Microsoft', 'Apple', 'Netflix', 'Spotify',
  'Stripe', 'Airbnb', 'Uber', 'Slack', 'Shopify', 'Figma', 'Notion',
  'Vercel', 'Supabase', 'Linear', 'Loom', 'Canva', 'Discord'
];

const LOCATIONS = [
  'San Francisco, CA', 'New York, NY', 'Seattle, WA', 'Austin, TX',
  'Remote', 'London, UK', 'Berlin, Germany', 'Toronto, Canada',
  'Bangalore, India', 'Singapore', 'Sydney, Australia', 'Remote (US)',
  'Remote (Worldwide)', 'Boston, MA', 'Chicago, IL', 'Denver, CO'
];

const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance'];

const TAGS_MAP = {
  'Frontend Developer': ['React', 'TypeScript', 'CSS', 'JavaScript', 'Figma'],
  'Backend Engineer': ['Node.js', 'Python', 'PostgreSQL', 'Docker', 'AWS'],
  'Full Stack Developer': ['React', 'Node.js', 'MongoDB', 'TypeScript', 'GraphQL'],
  'Data Scientist': ['Python', 'TensorFlow', 'SQL', 'Machine Learning', 'Pandas'],
  'DevOps Engineer': ['AWS', 'Kubernetes', 'Docker', 'Terraform', 'CI/CD'],
  'Mobile Developer': ['React Native', 'Swift', 'Kotlin', 'Flutter', 'Firebase'],
  'UI/UX Designer': ['Figma', 'Sketch', 'Adobe XD', 'Prototyping', 'User Research'],
  'Machine Learning Engineer': ['Python', 'PyTorch', 'TensorFlow', 'NLP', 'Computer Vision'],
  'Cloud Architect': ['AWS', 'Azure', 'GCP', 'Microservices', 'Serverless'],
  'Product Manager': ['Agile', 'Jira', 'Roadmapping', 'User Stories', 'Analytics'],
  'Security Engineer': ['Cybersecurity', 'Penetration Testing', 'SIEM', 'Compliance', 'Firewalls'],
  'QA Engineer': ['Selenium', 'Jest', 'Cypress', 'Test Automation', 'CI/CD'],
  'Blockchain Developer': ['Solidity', 'Ethereum', 'Web3.js', 'Smart Contracts', 'DeFi'],
  'AI Engineer': ['Python', 'LLMs', 'Prompt Engineering', 'LangChain', 'RAG'],
  'Systems Engineer': ['Linux', 'Networking', 'Shell Scripting', 'Monitoring', 'SRE'],
};

const JOB_TITLES = Object.keys(TAGS_MAP);

const SALARY_RANGES = [
  '$60,000 - $80,000', '$70,000 - $95,000', '$80,000 - $110,000',
  '$90,000 - $120,000', '$100,000 - $140,000', '$110,000 - $150,000',
  '$120,000 - $170,000', '$130,000 - $180,000', '$140,000 - $200,000',
  '$150,000 - $220,000', '$160,000 - $250,000', '$180,000 - $280,000'
];

const DESCRIPTIONS = {
  'Frontend Developer': 'Build beautiful, responsive user interfaces using modern JavaScript frameworks. Collaborate with design and product teams to create exceptional user experiences.',
  'Backend Engineer': 'Design and implement scalable backend services and APIs. Work with databases, caching systems, and cloud infrastructure to power high-traffic applications.',
  'Full Stack Developer': 'Own features end-to-end from database to UI. Build robust, scalable web applications using modern technologies across the full stack.',
  'Data Scientist': 'Extract insights from large datasets using statistical methods and machine learning. Build predictive models and drive data-informed decision making.',
  'DevOps Engineer': 'Build and maintain CI/CD pipelines, infrastructure as code, and monitoring systems. Ensure high availability and reliability of production systems.',
  'Mobile Developer': 'Create native and cross-platform mobile applications with outstanding performance and UX. Work closely with design teams for pixel-perfect implementations.',
  'UI/UX Designer': 'Design intuitive, beautiful user interfaces and experiences. Conduct user research, create wireframes/prototypes, and collaborate with development teams.',
  'Machine Learning Engineer': 'Develop, train, and deploy production ML models. Work on cutting-edge problems in NLP, computer vision, and recommendation systems.',
  'Cloud Architect': 'Design and implement cloud-native architectures. Lead cloud migration strategies and optimize cost, performance, and security across cloud platforms.',
  'Product Manager': 'Define product strategy and roadmap. Work cross-functionally with engineering, design, and stakeholders to deliver user-centric products.',
  'Security Engineer': 'Protect systems and data from cyber threats. Conduct security assessments, implement security controls, and respond to incidents.',
  'QA Engineer': 'Ensure software quality through comprehensive test strategies. Build automated test suites and CI/CD quality gates.',
  'Blockchain Developer': 'Build decentralized applications and smart contracts. Work with blockchain protocols and Web3 technologies.',
  'AI Engineer': 'Build and deploy AI-powered applications using large language models, RAG pipelines, and other cutting-edge AI technologies.',
  'Systems Engineer': 'Manage and optimize large-scale distributed systems. Ensure reliability, performance, and scalability of infrastructure.',
};

const SOURCES = ['LinkedIn', 'Indeed', 'Glassdoor', 'Remote.co', 'AngelList', 'GitHub Jobs'];

function randomPick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomId() {
  return Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
}

function daysAgoDate(maxDays = 30) {
  const daysAgo = Math.floor(Math.random() * maxDays);
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().split('T')[0];
}

// ── Generate Mock Jobs ─────────────────────────────────────────────
function generateMockJobs(query = '', location = '', type = '', count = 20) {
  const jobs = [];
  const q = query.toLowerCase();
  const loc = location.toLowerCase();

  for (let i = 0; i < count * 3; i++) {
    const title = randomPick(JOB_TITLES);
    const jobLocation = randomPick(LOCATIONS);
    const jobType = randomPick(JOB_TYPES);
    const company = randomPick(COMPANIES);

    // Filter by query
    if (q && !title.toLowerCase().includes(q) &&
        !TAGS_MAP[title].some(t => t.toLowerCase().includes(q)) &&
        !company.toLowerCase().includes(q)) continue;

    // Filter by location
    if (loc && !jobLocation.toLowerCase().includes(loc)) continue;

    // Filter by type
    if (type && jobType.toLowerCase() !== type.toLowerCase()) continue;

    jobs.push({
      id: randomId(),
      title,
      company,
      location: jobLocation,
      type: jobType,
      salary: randomPick(SALARY_RANGES),
      description: DESCRIPTIONS[title] || 'An exciting opportunity at a leading tech company.',
      url: `https://example.com/jobs/${randomId()}`,
      source: randomPick(SOURCES),
      postedDate: daysAgoDate(),
      tags: TAGS_MAP[title] || ['JavaScript', 'React'],
    });

    if (jobs.length >= count) break;
  }

  // If no filtered results, return some generic results
  if (jobs.length === 0) {
    for (let i = 0; i < Math.min(count, 8); i++) {
      const title = randomPick(JOB_TITLES);
      jobs.push({
        id: randomId(),
        title,
        company: randomPick(COMPANIES),
        location: randomPick(LOCATIONS),
        type: randomPick(JOB_TYPES),
        salary: randomPick(SALARY_RANGES),
        description: DESCRIPTIONS[title] || 'An exciting opportunity.',
        url: `https://example.com/jobs/${randomId()}`,
        source: randomPick(SOURCES),
        postedDate: daysAgoDate(),
        tags: TAGS_MAP[title] || ['JavaScript'],
      });
    }
  }

  return jobs;
}

// ── Fetch from Remotive API (real remote jobs) ─────────────────────
async function fetchRemotiveJobs(query = '') {
  try {
    const url = query
      ? `https://remotive.com/api/remote-jobs?search=${encodeURIComponent(query)}&limit=10`
      : `https://remotive.com/api/remote-jobs?limit=10`;

    const { data } = await axios.get(url, { timeout: 8000 });

    return (data.jobs || []).slice(0, 10).map(job => ({
      id: `remotive-${job.id}`,
      title: job.title,
      company: job.company_name,
      location: job.candidate_required_location || 'Remote',
      type: job.job_type ? job.job_type.replace('_', '-') : 'Full-time',
      salary: job.salary || 'Not specified',
      description: job.description ? cheerio.load(job.description).text().substring(0, 200) + '...' : '',
      url: job.url,
      source: 'Remotive',
      postedDate: job.publication_date ? job.publication_date.split('T')[0] : new Date().toISOString().split('T')[0],
      tags: job.tags || [],
    }));
  } catch (err) {
    console.warn('Remotive API fetch failed, using mock data:', err.message);
    return [];
  }
}

// ── Main search function ───────────────────────────────────────────
export async function searchJobs({ query = '', location = '', type = '' } = {}) {
  // Run mock + real source in parallel
  const [mockJobs, remotiveJobs] = await Promise.all([
    Promise.resolve(generateMockJobs(query, location, type, 15)),
    fetchRemotiveJobs(query),
  ]);

  // Merge and deduplicate by title+company
  const seen = new Set();
  const merged = [];

  for (const job of [...remotiveJobs, ...mockJobs]) {
    const key = `${job.title}-${job.company}`.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(job);
    }
  }

  return merged.slice(0, 25);
}

// ── Trending jobs ──────────────────────────────────────────────────
export function getTrendingJobs() {
  return generateMockJobs('', '', '', 8);
}
