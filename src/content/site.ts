import { Job } from './types';

/** Flip to false before going live: hides every note about missing content. */
export const SHOW_DRAFT_NOTES = true;

/** Set to the live address (no trailing slash) to add canonical links and a sitemap. */
export const SITE_URL = '';

export const SITE = {
  name: 'Utkarsh Kumar',
  role: 'Software engineer, Bangalore',
  pitch:
    'I build event-driven systems with Java, Spring Boot and Kafka, and the Angular apps that sit on top of them.',
  email: 'utkarshkumar0280@gmail.com',
  github: 'https://github.com/utkarshkumar0280',
  linkedin: 'https://www.linkedin.com/in/utkarshkumar0280',
};

export const STACK = ['Java 21', 'Spring Boot', 'Kafka', 'MongoDB', 'Angular'];

export const JOBS: Job[] = [
  {
    company: 'Warner Bros. Discovery',
    title: 'Software Engineer II',
    dates: 'May 2025 to now',
    place: 'Bengaluru',
    summary: 'Event-driven microservices and content distribution pipelines.',
    points: [
      'Design and build event-driven microservices in Java 21 and Spring Boot, with Kafka and MongoDB.',
      'Work on the pipelines that carry content out to distribution partners.',
      'Build the Angular apps that teams use on top of those services.',
    ],
    needs:
      'The results and system names on your resume are left out here until you confirm your employer is fine with them on a public site.',
  },
  {
    company: 'Clarivate',
    title: 'Software Engineer',
    dates: 'Jul 2022 to May 2025',
    place: 'Bengaluru',
    summary:
      'Search and citation services for Web of Science, a research platform used by 50K+ researchers.',
    points: [
      'Built and maintained Java and Spring Boot microservices for search, citation analysis and document discovery.',
      'Cut average API response time by about 35% with caching, pagination and query optimization.',
      'Halved data-retrieval time by rewriting critical SQL queries.',
      'Made the first page load about 40% faster with lazy loading, tree shaking and grid virtualization, so result sets of 100K+ rows scroll smoothly.',
    ],
  },
];

export const EDUCATION = {
  degree: 'B.E., Electronics and Communication Engineering',
  school: 'CMR Institute of Technology, Bengaluru',
  dates: '2018 to 2022',
};

export const SKILLS: { group: string; items: string }[] = [
  { group: 'Languages', items: 'Java 21, Python, SQL, TypeScript, JavaScript' },
  {
    group: 'Backend',
    items:
      'Spring Boot, Spring Security, REST, GraphQL, Apache Kafka, event-driven architecture, JPA/Hibernate, JDBI, RxJava',
  },
  { group: 'Frontend', items: 'Angular, NgRx, RxJS, AG-Grid' },
  { group: 'Data', items: 'PostgreSQL, MongoDB, Liquibase, SQL query optimization' },
  {
    group: 'Cloud and delivery',
    items: 'AWS (SQS, Secrets Manager, Bedrock), Docker, Jenkins, ArgoCD, Gradle',
  },
  {
    group: 'Testing and monitoring',
    items: 'JUnit 5, Mockito, WireMock, pytest, K6, Prometheus, Grafana',
  },
  { group: 'GenAI', items: 'AWS Bedrock (Converse API, Knowledge Bases, Guardrails), agentic RAG' },
];

export const PRINCIPLES = [
  {
    title: 'Write the decision down first',
    text: 'Each big choice in Caravan Trips has a one-page record: the options, the pick, and what would change it. When the backend moved from Java to Python, the old record stayed and says why.',
    link: { label: 'See the decisions', route: '/work/caravan-trips', fragment: 'decisions' },
  },
  {
    title: 'Make a retry safe',
    text: 'Networks drop and clients send twice. A key on every write means the second copy gets the first answer back, and nothing is saved twice.',
    link: {
      label: 'See where it fits',
      route: '/work/caravan-trips',
      fragment: 'architecture',
    },
  },
  {
    title: 'Let a person confirm',
    text: 'In my AI designs the model reads, looks things up and drafts. Anything that changes data waits for someone to press Confirm.',
    link: { label: 'See the AI design', route: '/work/caravan-trips', fragment: 'next' },
  },
];
