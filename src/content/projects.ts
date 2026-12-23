import { Project } from './types';

const CARAVAN = 'https://github.com/utkarshkumar0280/caravan-trips';
const LOOP = 'https://github.com/utkarshkumar0280/loopready';
const CONFLU = 'https://github.com/utkarshkumar0280/ConfluAI';

/** Order here is the order on the site. A new case study is one new entry. */
export const PROJECTS: Project[] = [
  {
    slug: 'caravan-trips',
    name: 'Caravan Trips',
    tagline: 'A group trip planner that splits money exactly and keeps working with no signal.',
    status: 'In progress',
    period: 'December 2026 to now',
    role: 'Personal project, with friends contributing',
    tone: 'deep',
    stack: ['Python 3.13', 'FastAPI', 'MongoDB', 'React 19', 'TypeScript', 'PWA'],
    filters: ['Python', 'React', 'MongoDB', 'AI'],
    repo: CARAVAN,
    problem:
      'Friends on a trip share one plan and one pile of expenses, often in the mountains with no network. Balances kept in floating-point numbers drift by a paisa, and an expense added offline can be lost or saved twice.',
    built:
      'An offline-first web app for the itinerary, bookings, checklists and expenses, and a FastAPI backend that stores expenses and works out who owes whom.',
    today:
      'The web app runs on its own or with the API. Expenses sync to the server; the itinerary, comments and checklists stay on the device for now. The AI chat is a clickable prototype with written answers, not a live model.',
    diagram: [
      [
        {
          id: 'web',
          label: 'React web app',
          detail:
            'Installable, and works offline. Every change is saved on the device before anything is sent.',
        },
      ],
      [
        {
          id: 'store',
          label: 'IndexedDB',
          detail:
            'The trip as this device knows it. The app reads from here, so it opens with no network.',
        },
        {
          id: 'outbox',
          label: 'Outbox',
          detail:
            'Changes waiting to go out, in order, each with its own idempotency key. A failed send is tried again with the same key.',
        },
      ],
      [
        {
          id: 'api',
          label: 'FastAPI service',
          detail:
            'One deployable app with one-way layers: domain, persistence, API. A test fails the build if an import goes the wrong way.',
        },
      ],
      [
        {
          id: 'mongo',
          label: 'MongoDB',
          detail:
            'Trips and expenses, with a unique index on trip and idempotency key so a repeat cannot be saved.',
        },
      ],
    ],
    diagramSummary:
      'The web app writes to IndexedDB and an outbox on the device. The outbox sends each change to the FastAPI service, which stores it in MongoDB.',
    decisions: [
      {
        title: 'How to store money',
        options: [
          {
            name: 'Whole paise',
            picked: true,
            why: 'Integers add up exactly, and both Python and TypeScript agree on them.',
          },
          {
            name: 'Floating point',
            why: 'Cannot hold 0.1 exactly, so balances stop adding up to zero.',
          },
        ],
        source: {
          label: 'ADR-0001',
          href: `${CARAVAN}/blob/main/docs/adr/0001-money-as-integer-minor-units.md`,
        },
      },
      {
        title: 'What happens with no signal',
        options: [
          {
            name: 'Save locally, send later',
            picked: true,
            why: 'Adding an expense always works. An outbox and idempotency keys get it to the server once.',
          },
          {
            name: 'Background Sync alone',
            why: 'Safari does not have it, so sends also run on app start and when the network returns.',
          },
        ],
        source: {
          label: 'ADR-0003',
          href: `${CARAVAN}/blob/main/docs/adr/0003-local-first-with-an-outbox.md`,
        },
      },
      {
        title: 'Which backend language',
        options: [
          {
            name: 'Python and FastAPI',
            picked: true,
            why: 'The API and the planned AI work share one language and one test suite.',
          },
          {
            name: 'Java and Spring Boot',
            why: 'The first version, and still my day job. It was small when it moved, and the HTTP contract and stored data stayed the same.',
          },
        ],
        source: {
          label: 'ADR-0018',
          href: `${CARAVAN}/blob/main/docs/adr/0018-python-3-13-and-fastapi.md`,
        },
      },
    ],
    hard: {
      title: 'Who pays the extra paisa?',
      body: [
        '₹100 between three people leaves one paisa over. The phone and the server must hand it to the same person every time, or their balances disagree.',
        'Everyone gets the rounded-down share. The leftover paise go one each to whoever lost most to rounding, and ties go to the id that sorts first. The same test cases run against the Python and the TypeScript versions.',
      ],
      demo: 'split',
    },
    next: [
      'Settle the screens and flows first, then grow the backend behind them.',
      'Add an AI planner designed around a local model: search over the trip’s own notes for words, code for every number.',
      'Keep the AI to drafts. A person presses Confirm before anything is saved.',
    ],
    needs: [
      'two or three screenshots you are happy to show',
      'a line on what you would do differently',
      'which parts friends built',
    ],
  },
  {
    slug: 'loopready',
    name: 'LoopReady',
    tagline:
      'Interview prep that compares a resume to the job, researches the company and runs mock rounds.',
    status: 'First milestone',
    period: 'December 2026 to now',
    role: 'Personal project',
    tone: 'pop',
    stack: ['Java 21', 'Spring Boot 4', 'Spring AI', 'MongoDB', 'Angular 22', 'Docker'],
    filters: ['Java', 'Angular', 'MongoDB', 'AI'],
    repo: LOOP,
    problem:
      'Preparing for a senior interview means reading the job description, finding out how the company interviews, fixing the resume and practising out loud. Those usually happen in four different places.',
    built:
      'The skeleton the agents will live in: a Spring Boot API, an Angular app and MongoDB, started with one Docker Compose command and checked by CI on every pull request.',
    today:
      'The three parts talk to each other and are tested, including a test against a real MongoDB. The agents are designed and not built yet.',
    diagram: [
      [
        {
          id: 'ng',
          label: 'Angular app',
          detail:
            'Standalone components, signals and no zone.js. Today it shows whether the backend is up; the prep flow goes here.',
        },
      ],
      [
        {
          id: 'api',
          label: 'Spring Boot API',
          detail: 'Java 21 on Spring Boot 4. It serves the app and will run the agents.',
        },
      ],
      [
        {
          id: 'research',
          label: 'Research agent (planned)',
          detail: 'Will study the company and role, and cite where each fact came from.',
        },
        {
          id: 'critic',
          label: 'Critic agent (planned)',
          detail: 'Will compare the resume with the job description and suggest rewrites.',
        },
        {
          id: 'mock',
          label: 'Mock interviewer (planned)',
          detail: 'Will run timed rounds and score them against a rubric.',
        },
      ],
      [
        {
          id: 'mongo',
          label: 'MongoDB',
          detail:
            'Picked to hold documents and vectors side by side, so there is no second store to keep in sync.',
        },
      ],
    ],
    diagramSummary:
      'The Angular app calls the Spring Boot API. The API will run three planned agents, for research, critique and mock interviews, with data in MongoDB.',
    decisions: [
      {
        title: 'Which Spring Boot line',
        options: [
          {
            name: 'Spring Boot 4',
            picked: true,
            why: 'Still gets free fixes, and Spring AI 2 needs it.',
          },
          { name: 'Spring Boot 3.5', why: 'More tutorials, but free support ended in June 2026.' },
        ],
        source: { label: 'ADR-0001', href: `${LOOP}/blob/main/docs/adr/0001-choose-the-stack.md` },
      },
      {
        title: 'Where the vectors live',
        options: [
          {
            name: 'MongoDB Vector Search',
            picked: true,
            why: 'Resumes and notes are documents already, and the vectors sit next to them.',
          },
          {
            name: 'Postgres with pgvector',
            why: 'A strong option, but the data here is document-shaped.',
          },
          {
            name: 'A separate vector database',
            why: 'Two stores to keep in sync, too much for this size.',
          },
        ],
        source: { label: 'ADR-0001', href: `${LOOP}/blob/main/docs/adr/0001-choose-the-stack.md` },
      },
    ],
    next: [
      'Choose the model provider, and write that decision down too.',
      'Build the resume and job description comparison first, since it is useful alone.',
      'Add research with citations, then scored mock rounds.',
    ],
    needs: ['your own words on why you started it', 'a screenshot once the first agent works'],
  },
  {
    slug: 'confluai',
    name: 'ConfluAI',
    tagline:
      'A documentation assistant that has to look things up before it answers, and cite what it used.',
    status: 'Hackathon project',
    period: 'Published March 2026',
    role: 'Hackathon project',
    tone: 'ink',
    stack: ['Java 21', 'Spring Boot 3.5', 'AWS Bedrock', 'Confluence API'],
    filters: ['Java', 'AWS', 'AI'],
    repo: CONFLU,
    problem:
      'Answers hide in long documentation pages, and a plain chatbot will happily answer without saying where it looked.',
    built:
      'A Spring Boot service that runs an agent loop over Confluence pages with the AWS Bedrock Converse API and Knowledge Bases.',
    today:
      'The service code and an overview are public. The agent has four tools: rewrite a query, search the knowledge base, open a page and verify citations.',
    diagram: [
      [
        {
          id: 'plan',
          label: 'Planner',
          detail:
            'Reads the question, decides what to look up, and rewrites the query when that helps.',
        },
      ],
      [
        {
          id: 'retrieve',
          label: 'Retriever',
          detail:
            'Searches the Bedrock Knowledge Base, then reranks by relevance, recency and authority. It can open a full page for detail.',
        },
      ],
      [
        {
          id: 'critic',
          label: 'Critic',
          detail:
            'Asks whether the pages found answer the question. If they fall short, it refines the query and searches once more.',
        },
      ],
      [
        {
          id: 'answer',
          label: 'Answerer',
          detail:
            'Writes the reply with its citations. Guardrails check what goes in and what comes out.',
        },
      ],
    ],
    diagramSummary:
      'A question passes through four steps in order: planner, retriever, critic and answerer.',
    decisions: [
      {
        title: 'How to rank what was found',
        options: [
          {
            name: 'Three signals together',
            picked: true,
            why: 'Relevance, recency and authority, so an old page does not beat the current one on wording alone.',
          },
          {
            name: 'Similarity only',
            why: 'Simpler, but it cannot tell a stale page from a live one.',
          },
        ],
        source: { label: 'README', href: `${CONFLU}#readme` },
      },
    ],
    next: [],
    needs: [
      'your part and your team’s part in the hackathon',
      'whether your employer is fine with the public repo being linked here',
    ],
  },
];

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);
