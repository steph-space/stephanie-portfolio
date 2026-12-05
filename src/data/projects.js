/**
 * Project content source:
 * - MemorAid, Academy-X, Igbo Pot: figma-portfolio-pdf.pdf (source of truth)
 * - E-Run, FleetFlow: user-provided project briefs + supplied screenshots
 * Images are real exports from /figma-portfolio-content (copied into /public/projects).
 */

export const projects = [
  {
    slug: 'memoraid',
    title: 'MemorAid',
    subtitle: 'Intelligent memory reinforcement system.',
    eyebrow: 'Product Design — EdTech',
    category: 'Mobile',
    tags: ['Product Design', 'EdTech'],
    year: '2024',
    studio: 'Personal project',
    role: 'UI/UX Design',
    scope: 'Product design · Mobile UI · Design system',
    platform: 'Mobile app',
    accent: '#4A6A5A',
    accentSoft: '#E8EFEC',
    special: 'Selected Work',
    cover: {
      src: '/projects/memoraid/landing.png',
      alt: 'MemorAid landing page mockup',
      ratio: '4 / 3',
      fit: 'cover',
      position: 'center top',
    },
    summary:
      'A memory-support app that turns saved information into recall prompts through active recall and spaced repetition.',
    overview: [
      'MemorAid was designed around a simple question: what if remembering was treated as an active process, not storage? Users save information they want to remember, and the system turns it into recall questions reviewed over time.',
    ],
    problem: {
      title: 'Remembering is treated like storage, not practice.',
      body: 'People save important information, but rarely revisit it in a way that strengthens recall.',
      points: [
        'Saved information is rarely reinforced',
        'Recall needs active practice, not passive notes',
        'The experience had to feel calm and accessible',
      ],
    },
    solution:
      'Saved information becomes recall questions, scheduled over time to make memory practice simple and repeatable.',
    decisions: [
      {
        title: 'Active recall over passive lists',
        body: 'Saved information becomes prompts that ask users to retrieve what they know.',
      },
      {
        title: 'Spaced review as a routine',
        body: 'Reviews are scheduled over time, turning memory support into a gentle habit.',
      },
      {
        title: 'Calm, accessible interface',
        body: 'Generous spacing, clear typography, and the existing palette keep the experience familiar and easy to scan.',
      },
    ],
    workflows: [
      { title: 'Record', body: 'Capture information you want to remember.' },
      { title: 'Recall', body: 'The system turns it into questions for active recall.' },
      { title: 'Review', body: 'Scheduled reviews reinforce memory over time.' },
    ],
    gallery: [
      {
        type: 'plain',
        src: '/projects/memoraid/login.png',
        alt: 'MemorAid login screen mockup',
        label: 'Sign in',
        caption: 'A calm, welcoming entry into the product.',
        ratio: '5 / 4',
        fit: 'contain',
      },
      {
        type: 'plain',
        src: '/projects/memoraid/overview.png',
        alt: 'MemorAid app screens overview',
        label: 'Product screens',
        caption: 'Key screens designed for clarity and easy recall.',
        ratio: '5 / 4',
        fit: 'contain',
      },
      {
        type: 'phone',
        src: '/projects/memoraid/mobile.png',
        alt: 'MemorAid mobile screen',
        label: 'Mobile view',
        caption: 'A focused mobile experience for everyday use.',
      },
    ],
    contribution: [
      'UI/UX design for the mobile experience',
      'Information hierarchy and accessible layout',
      'Profile, memory activity, and achievements screens',
    ],
    reflection:
      'Designing for recall meant designing for calm — a routine that supports memory without adding cognitive weight.',
  },

  {
    slug: 'academy-x',
    title: 'Academy-X',
    subtitle: 'Exam preparation, made structured.',
    eyebrow: 'Product Design — EdTech',
    category: 'Web',
    tags: ['Product Design', 'EdTech'],
    year: '2024',
    studio: 'Personal project',
    role: 'UI/UX Design',
    scope: 'Learning journey · UI design · Progress tracking',
    platform: 'Web app',
    accent: '#3566A8',
    accentSoft: '#E8EEF7',
    special: 'Selected Work',
    cover: {
      src: '/projects/academy-x/cover.png',
      alt: 'Academy-X learning platform screens',
      ratio: '16 / 10',
      fit: 'cover',
      position: 'center top',
    },
    summary:
      'An exam-preparation platform that helps students study, practice, and track progress in one structured experience.',
    overview: [
      'Academy-X brings study materials, practice, and progress tracking into one platform — giving students a clear path from studying to understanding how well they are progressing.',
    ],
    problem: {
      title: 'Students have materials, but not a clear path.',
      body: 'Students often struggle to organise preparation, know what to study next, and see their progress.',
      points: [
        'Preparation feels scattered across materials',
        'It’s hard to know what to study next',
        'Progress is difficult to track',
      ],
    },
    solution:
      'A clear learning journey where students move naturally from studying to practicing and reviewing performance.',
    decisions: [
      {
        title: 'A clear learning journey',
        body: 'The experience follows the natural flow of preparation: study, practice, review.',
      },
      {
        title: 'Progress made visible',
        body: 'Tracking helps students understand where they stand and what needs attention.',
      },
      {
        title: 'Structured but approachable',
        body: 'The interface keeps preparation organised without making it feel heavy.',
      },
    ],
    workflows: [
      { title: 'Study', body: 'Access materials in a focused environment.' },
      { title: 'Practice', body: 'Apply what’s been learned.' },
      { title: 'Review', body: 'Track performance and plan what’s next.' },
    ],
    gallery: [
      {
        type: 'plain',
        src: '/projects/academy-x/overview.png',
        alt: 'Academy-X platform overview',
        label: 'Platform overview',
        caption: 'Study, practice, and progress in one structured experience.',
        ratio: '16 / 10',
        fit: 'contain',
      },
      {
        type: 'plain',
        src: '/projects/academy-x/detail.png',
        alt: 'Academy-X detailed screen',
        label: 'Learning flow',
        caption: 'A clear path from studying to reviewing performance.',
        ratio: '4 / 5',
        fit: 'contain',
      },
    ],
    contribution: [
      'UI/UX design for the exam-preparation experience',
      'Learning journey and information structure',
      'Study, practice, and progress-tracking screens',
    ],
    reflection:
      'The core challenge was turning a lot of preparation material into a path that feels calm and doable.',
  },

  {
    slug: 'igbo-pot',
    title: 'NRIOKU',
    subtitle: 'A digital home for Igbo culinary culture.',
    eyebrow: 'Culinary & Culture · UI Design',
    category: 'Web',
    tags: ['UI Design', 'Culture', 'Food'],
    year: '2024',
    studio: 'Personal project',
    role: 'UI/UX Design',
    scope: 'Cultural experience · Web UI · Visual direction',
    platform: 'Web',
    accent: '#B56A2B',
    accentSoft: '#F8EFE7',
    special: 'Selected Work',
    cover: {
      src: '/projects/igbo-pot/tablet.png',
      alt: 'NRIOKU culinary culture website on tablet',
      ratio: '4 / 3',
      fit: 'cover',
      position: 'center top',
    },
    summary:
      'A cultural food experience celebrating Igbo cuisine through recipes, stories, and a warm digital identity.',
    overview: [
      'NRIOKU is a digital space for discovering Igbo dishes, recipes, and food stories — designed to feel modern while staying rooted in cultural identity.',
    ],
    problem: {
      title: 'Traditional culinary knowledge needs a dedicated digital home.',
      body: 'Igbo dishes and food stories are hard to discover in one place, and most recipe platforms overlook cultural context.',
      points: [
        'Traditional dishes are scattered across generic platforms',
        'Cultural stories behind meals are often missing',
        'The experience needed to feel modern yet familiar',
      ],
    },
    solution:
      'A warm, modern food experience with clear categories, simple navigation, and recipe storytelling that keeps culture at the centre.',
    decisions: [
      {
        title: 'Culture as the core',
        body: 'Igbo cultural elements shape the experience, not just the decoration.',
      },
      {
        title: 'Simple, inviting navigation',
        body: 'Clear categories make it easy to explore dishes without feeling overwhelmed.',
      },
      {
        title: 'Story alongside recipe',
        body: 'Recipes sit with food stories and context, connecting each dish to its identity.',
      },
    ],
    workflows: [
      { title: 'Discover', body: 'Explore dishes through imagery and clear categories.' },
      { title: 'Cook', body: 'Follow an easy recipe flow without losing cultural context.' },
      { title: 'Connect', body: 'Read the stories that give each dish meaning.' },
    ],
    gallery: [
      {
        type: 'plain',
        src: '/projects/igbo-pot/cover.png',
        alt: 'NRIOKU brand and food visual',
        label: 'Visual identity',
        caption: 'A warm visual direction rooted in Igbo culinary culture.',
        ratio: '4 / 5',
        fit: 'contain',
      },
      {
        type: 'phone',
        src: '/projects/igbo-pot/phone-1.png',
        alt: 'NRIOKU mobile screen',
        label: 'Mobile experience',
        caption: 'Recipes and stories in a simple mobile flow.',
      },
      {
        type: 'phone',
        src: '/projects/igbo-pot/phone-2.png',
        alt: 'NRIOKU mobile screen',
        label: 'Cultural detail',
        caption: 'Food stories presented with warmth and clarity.',
      },
    ],
    contribution: [
      'UI/UX design and visual direction',
      'Content structure for recipes and food stories',
      'Culturally grounded visual system',
    ],
    reflection:
      'The design had to hold two things at once: cultural familiarity and the clarity of a modern product.',
  },

  {
    slug: 'fleetflow',
    title: 'FleetFlow',
    subtitle: 'Distribution-centre operations, in one view.',
    eyebrow: 'Logistics dashboard · Product design',
    category: 'Desktop',
    tags: ['Dashboard', 'Product Design'],
    year: '2026',
    studio: 'Product design assessment',
    role: 'Product Design, UI/UX Design',
    scope: 'Dashboard structure · Desktop UI · Mobile adaptation',
    platform: 'Desktop & mobile web',
    accent: '#2B4EE6',
    accentSoft: '#E8ECFC',
    isNew: true,
    special: 'Featured Project',
    cover: {
      src: '/projects/fleetflow/01-dashboard-overview.png',
      alt: 'FleetFlow logistics dashboard overview',
      ratio: '16 / 10',
      fit: 'cover',
      position: 'center top',
    },
    summary:
      'A logistics dashboard for managing distribution-centre operations across desktop and mobile.',
    overview: [
      'FleetFlow is a logistics management dashboard designed for a single distribution centre. It brings operational monitoring, reporting, and communication into one structured system across desktop and mobile.',
    ],
    problem: {
      title: 'Operational work needs a structure operators can scan.',
      body: 'Distribution-centre operations involve many records and actions. Without clear structure, a dashboard becomes noisy and slows work down.',
      points: [
        'Multiple views needed one consistent navigation model',
        'Dense information had to stay readable at a glance',
        'Key actions needed to work on mobile too',
      ],
    },
    solution:
      'A consistent dashboard shell with a clear overview-to-detail hierarchy, shared status patterns, and a focused mobile companion.',
    decisions: [
      {
        title: 'One shell across the dashboard',
        body: 'A shared layout keeps operators oriented across every view.',
      },
      {
        title: 'Overview before detail',
        body: 'Each area surfaces key state first, then supports deeper action.',
      },
      {
        title: 'Mobile as a focused companion',
        body: 'Mobile keeps essential monitoring and actions, not a shrunk desktop table.',
      },
    ],
    workflows: [
      { title: 'Monitor', body: 'See the distribution centre’s key state at a glance.' },
      { title: 'Track & report', body: 'Follow activity and review reports in the same system.' },
      { title: 'Continue on mobile', body: 'Access essential actions away from a desk.' },
    ],
    gallery: [
      {
        type: 'laptop',
        src: '/projects/fleetflow/02-reports.png',
        alt: 'FleetFlow reports screen',
        label: 'Reports',
        caption: 'Reporting within the same dashboard structure.',
      },
      {
        type: 'laptop',
        src: '/projects/fleetflow/03-call.png',
        alt: 'FleetFlow call and communication screen',
        label: 'Call & communication',
        caption: 'Operational communication handled inside the system.',
      },
      {
        type: 'phone',
        src: '/projects/fleetflow/05-mobile-dashboard.png',
        alt: 'FleetFlow mobile dashboard',
        label: 'Mobile dashboard',
        caption: 'The essential dashboard view adapted for mobile.',
      },
      {
        type: 'phone',
        src: '/projects/fleetflow/06-mobile-livetracking.png',
        alt: 'FleetFlow mobile live tracking',
        label: 'Mobile live tracking',
        caption: 'Live tracking and status on a smaller screen.',
      },
    ],
    contribution: [
      'Product and UI/UX design',
      'Dashboard structure for a single distribution centre',
      'Desktop and mobile screen design',
    ],
    reflection:
      'A focused scope made it easier to build a dashboard that feels consistent from overview to detail.',
  },

  {
    slug: 'e-run',
    title: 'E-Run',
    subtitle: 'Errands, handled by people nearby.',
    eyebrow: 'Mobile app · Product design',
    category: 'Mobile',
    tags: ['Mobile App', 'Product Design'],
    year: '2026',
    studio: 'Personal project',
    role: 'Product Design, UI/UX Design',
    scope: 'Product flow · Mobile UI · Prototype',
    platform: 'iOS & Android',
    accent: '#D95C3B',
    accentSoft: '#FBEAE5',
    isNew: true,
    special: 'Featured Project',
    cover: {
      src: '/projects/e-run/05-overview.png',
      alt: 'E-Run mobile app overview',
      ratio: '4 / 3',
      fit: 'cover',
      position: 'center top',
    },
    summary:
      'A mobile app that connects people who need errands done with nearby runners, with clear requests and progress tracking.',
    overview: [
      'E-Run connects people who need everyday errands handled with available runners. The experience makes a request easy to describe, assign, and follow from start to finish.',
    ],
    problem: {
      title: 'Getting help with errands is often informal and unclear.',
      body: 'Errand help is usually arranged through scattered messages, leaving details, budget, and progress unclear.',
      points: [
        'Errand details get lost across conversations',
        'Budgets and instructions are often unclear',
        'Progress is hard to follow once an errand starts',
      ],
    },
    solution:
      'A mobile product that turns an errand into a clear request — with details, budget, runner selection, communication, and progress in one place.',
    decisions: [
      {
        title: 'Structured requests',
        body: 'Each errand captures pickup/delivery details, instructions, and budget upfront.',
      },
      {
        title: 'Communication in context',
        body: 'Messaging sits inside the errand flow, not in a separate thread.',
      },
      {
        title: 'Visible progress',
        body: 'Users can see what’s happening after a runner is selected.',
      },
    ],
    workflows: [
      { title: 'Create', body: 'Add details, instructions, and budget.' },
      { title: 'Match', body: 'Find and select an available runner.' },
      { title: 'Track', body: 'Communicate and follow progress to completion.' },
    ],
    gallery: [
      {
        type: 'phone',
        src: '/projects/e-run/01-onboarding.png',
        alt: 'E-Run onboarding screen',
        label: 'Onboarding',
        caption: 'A welcoming entry into the errand-running experience.',
      },
      {
        type: 'phone',
        src: '/projects/e-run/04-dashboard.png',
        alt: 'E-Run dashboard screen',
        label: 'Errand dashboard',
        caption: 'Managing requests and staying on top of errands.',
      },
      {
        type: 'phone',
        src: '/projects/e-run/03-call.png',
        alt: 'E-Run in-app call screen',
        label: 'Communication',
        caption: 'Communicating with runners during the errand.',
      },
    ],
    contribution: [
      'Product and UI/UX design',
      'Errand request flow and information structure',
      'Mobile UI for key user journeys',
    ],
    reflection:
      'The product works when an errand feels easy to hand over — clear details, clear budget, clear progress.',
  },
]

export const projectFilters = [
  { id: 'all', label: 'All' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'desktop', label: 'Desktop' },
  { id: 'web', label: 'Web' },
]

export const getProject = (slug) => projects.find((project) => project.slug === slug)





