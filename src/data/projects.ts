export interface Project {
  title: string
  description: string
  tech: string[]
  dates: string
  image?: string
  liveUrl?: string
  repoUrl?: string
}

export const projects: Project[] = [
  {
    title: 'AI-Powered Art Curriculum Platform',
    description:
      'A full-stack platform that generates personalized art learning curriculums using AI. Built a secure RESTful API with authentication and dynamic content management, integrated OpenAI APIs to auto-generate complete curriculums in under 90 seconds, and used Celery + Redis for asynchronous background processing so the frontend never freezes on heavy compute. Data is modeled with a normalized PostgreSQL schema via the Django ORM.',
    tech: [
      'Django',
      'Django-ninja',
      'React',
      'Celery',
      'Redis',
      'PostgreSQL',
      'OpenAI API',
    ],
    dates: 'Jan 2026 – May 2026',
    image: '/atelier-image.jpg',
    liveUrl: 'https://atelierart.dev/',
    repoUrl: 'https://github.com/atorres502/Atelier',
  },
  {
    title: 'End to End Compiler in C++',
    description:
      'An end-to-end language processor in C++ that tokenizes, parses, validates, and executes programs written in a custom language, averaging ~8ms runtime. Includes a custom lexical analyzer, a syntax/semantic analysis layer enforcing structural and scope validation, and an interpreter backend that evaluates parsed program logic.',
    tech: ['C++'],
    dates: 'Mar 2026 – May 2026',
    image: '/compiler-picture.avif',
    repoUrl: 'https://github.com/atorres502/CompilerProject',
  },
  {
    title: 'Social Media Simulation',
    description:
      'A Java simulation of social media platforms pushing feed updates to subscribed users. Demonstrates three design patterns: Strategy for word-count analysis of feed text, Observer for notifying subscribers of updates, and Factory for creating platform instances. Loads news items, spins up three platforms with different update rates, manages cross-platform subscriber relationships, and runs 20 simulation rounds producing feed and word-analysis output.',
    tech: ['Java', 'Design Patterns'],
    dates: 'Oct 2025 – Nov 2025',
    image: '/social-media-simulation.png',
    repoUrl: 'https://github.com/atorres502/Social-Media-Simulation',
  },
  {
    title: 'Home Lab Server',
    description:
      'A Self-Hosted Home Server & Containerized Media/Bot Infrastructure. Built on debian Linux with CasaOS running on top. Containerized services include: Jellyfin, and a Discord Bot. The server is managed via SSH and a web-based terminal. The live demo is the current status of the server.',
    tech: ['Debian Linux', 'CasaOS', 'Docker', 'Discord.py'],
    dates: 'October 2026 – Present',
    image: '/home-lab-server.png',
    liveUrl: 'https://debianmediaserver.tailcb49fc.ts.net/',
    repoUrl: 'https://github.com/atorres502/homelab',
  },
  {
    title: 'Raspberry Pi Game Controller',
    description:
      'A custom game controller built with a Raspberry Pi. Uses GPIO pins to read button inputs and the evdev library to emulate keyboard events, allowing it to function as a game controller for various applications.',
    tech: ['Raspberry Pi', 'Python', 'GPIO', 'evdev'],
    dates: 'October 2026 – Present',
    image: '/raspberry-pi-game-controller.png',
    repoUrl: 'https://github.com/atorres502/Raspberry-Pi-Handheld-Project',
  }
]
