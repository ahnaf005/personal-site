import { useState } from 'react'
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Divider,
  Drawer,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
  useScrollTrigger,
} from '@mui/material'
import { useColorScheme } from '@mui/material/styles'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import ArticleIcon from '@mui/icons-material/Article'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import CodeIcon from '@mui/icons-material/Code'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import EmailIcon from '@mui/icons-material/Email'
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents'
import GitHubIcon from '@mui/icons-material/GitHub'
import LanguageIcon from '@mui/icons-material/Language'
import LightModeIcon from '@mui/icons-material/LightMode'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import MenuIcon from '@mui/icons-material/Menu'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import SchoolIcon from '@mui/icons-material/School'
import WorkIcon from '@mui/icons-material/Work'
import YouTubeIcon from '@mui/icons-material/YouTube'
import tableTennisImage from './assets/table-tennis.png'
import tabwaveImage from './assets/panel-wave.png'

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Publications', href: '#publications' },
  { label: 'Projects', href: '#projects' },
]

const highlights = [
  'MSc student in Computer Science at UC Davis',
  '3 years of software industry experience as a full stack engineer',
  'Looking for new opportunities',
]

const timeline = {
  work: [
    {
      period: 'February 2024 – September 2024',
      title: 'Software Engineer',
      org: 'MarginEdge',
      bullets: [
        'Maintained and enhanced 15+ production-grade POS and accounting systems used by restaurant clients.',
        'Developed 10+ backend features and fixes using Spring Boot to ensure data consistency and system stability.',
        'Implemented an alternate file transfer mechanism for a legacy POS system to prevent timeout-related failures.',
        'Wrote JUnit and Mockito unit tests to support a thorough and structured code review process.',
        'Worked closely with QA engineers to validate features and reproduce defects before production releases.',
      ],
      stack: ['Java', 'Spring Boot', 'REST APIs', 'JavaScript', 'PostgreSQL', 'AngularJS', 'AWS'],
    },
    {
      period: 'February 2021 – October 2023',
      title: 'Software Engineer',
      org: 'Reve Systems',
      bullets: [
        'Independently designed and delivered a full-stack digital office management (e-Nothi) system under tight deadlines, contributing to a contract that generated approximately 10% of overall project revenue.',
        'Built generic multi-level approval and inspection workflows used by 15+ project modules.',
        'Implemented payment processing by integrating multiple third-party payment APIs with backend validation.',
        'Integrated Redis caching and Eureka-based service discovery, noticeably reducing page load times.',
        'Developed 10+ reusable JavaScript & Thymeleaf components, including file uploaders and photo croppers.',
        'Contributed to major PRP system modules (HR, budget, finance), covering over 50% of project scope.',
        'Collaborated with frontend and QA teams to deliver production-ready features in an enterprise environment.',
      ],
      stack: ['Java', 'Spring Boot', 'REST APIs', 'Thymeleaf', 'JavaScript', 'Oracle', 'MySQL', 'Redis', 'Eureka'],
    },
  ],
  education: [
    {
      period: '2024 - Present',
      title: 'Master of Science in Computer Science',
      org: 'University of California, Davis',
      note: 'CGPA: 4.00/4.00',
    },
    {
      period: '2016 - 2021',
      title: 'Bachelor of Science in Computer Science and Engineering',
      org: 'Bangladesh University of Engineering and Technology',
      note: 'CGPA: 3.87/4.00 (10th/143)',
    },
    {
      period: '2013 - 2015',
      title: 'Higher Secondary Certificate',
      org: 'Rajshahi College',
      note: 'GPA: 5.00, Board Talentpool Scholarship',
    },
    {
      period: '2005 - 2013',
      title: 'Secondary School Certificate',
      org: 'Govt. Laboratory High School, Rajshahi',
      note: 'GPA: 5.00',
    },
  ],
  achievements: [
    'Dean’s List for all 4 years of the undergraduate program',
    'University merit scholarship',
    'Qualified twice for National Math Olympiad with a champion and a 1st runner-up finish at regionals',
    'Stood 8th at the BUET admission test',
  ],
}

const skills = [
  {
    title: 'Languages',
    items: ['C', 'C++', 'Java', 'Python', 'Assembly (80x86)', 'HTML', 'CSS', 'SQL', 'Matlab', 'Bash', 'Dafny'],
  },
  {
    title: 'Databases',
    items: ['Oracle', 'MySQL'],
  },
  {
    title: 'Mobile Application',
    items: ['Android', 'Android Studio'],
  },
  {
    title: 'Frameworks',
    items: ['Spring Boot', 'React', 'Thymeleaf', 'JavaFX', 'OpenGL'],
  },
  {
    title: 'Environments',
    items: ['NetBeans', 'CodeBlocks', 'IntelliJ', 'PyCharm'],
  },
  {
    title: 'Tools & Simulators',
    items: ['Git', 'AWS', 'Z3', 'Lucidchart', 'Wireshark', 'NS-2', 'Logisim', 'Packet Tracer'],
  },
  {
    title: 'ML Libraries',
    items: ['scikit-learn', 'pandas', 'NumPy'],
  },
]

const publications = [
  {
    title: 'Genome-wide alignment-free phylogenetic distance estimation under a no strand-bias model',
    authors: 'M Balaban, NA Bristy, A Faisal, MS Bayzid, S Mirarab',
    venue: 'Bioinformatics Advances',
    description:
      'This paper shows how to calculate distances under a four-parameter no strand-bias model called TK4 without relying on alignments or assemblies.',
    link: 'https://academic.oup.com/bioinformaticsadvances/article/2/1/vbac055/6663762',
  },
]

const projects = [
  {
    title: 'Customs Bond Management System (CBMS)',
    image: '/cbms_project.png',
    meta: 'Reve Systems for National Board of Revenue, Bangladesh',
    description:
      'Built to digitalize bond registration and monitoring so the current and future bonders can manage the process more easily.',
    bullets: [
      'Implemented using Java Spring Boot and Thymeleaf',
      'Oracle database',
      'JavaScript and jQuery on the frontend',
    ],
    link: 'https://cusbond.gov.bd/login',
    linkLabel: 'Visit site',
  },
  {
    title: 'Parliament Resource Planning (PRP)',
    image: '/prp_project.png',
    meta: 'Reve Systems for Bangladesh Parliament',
    description:
      'Developed to digitalize parliament office work, with contributions to crucial modules including HR, finance, and budget.',
    bullets: [
      'Implemented using Java Servlet and JSP',
      'MySQL database',
      'JavaScript and jQuery on the frontend',
    ],
  },
  {
    title: 'MarginEdge - Restaurant Management Software',
    image: '/me_software_project.png',
    meta: 'Software Engineer at MarginEdge',
    description:
      'Worked on a product that helps restaurant owners manage operations efficiently, take financial decisions, and integrate with POS and accounting systems.',
    bullets: [
      'Worked with Java, Spring Boot, and AngularJS',
      'Part of the integration team',
      'Integrated new POS and accounting systems and maintained existing integrations',
    ],
  },
  {
    title: 'ParkIn - A Simple Parking App',
    meta: 'Software Engineering Sessional, BUET',
    description:
      'A collaboration that lets car owners find parking and gives free-space owners a way to rent out available spots.',
    bullets: [
      'MySQL database with PHP backend',
      'Implemented using Android Java',
      'Used several Google Maps APIs',
      'Firebase email authentication',
    ],
    link: 'https://github.com/hridoy100/ParkInAndroid',
  },
  {
    title: 'Database Management System',
    meta: 'Database Sessional, BUET',
    description:
      'A restaurant-focused management project for food ordering, revenue management, and other digitalized tasks.',
    bullets: [
      'Collaborated with one classmate',
      'MySQL database',
      'Implemented using Java FXML',
      'Dynamic user interface',
    ],
    link: 'https://github.com/ahnaf005/Restaurent-Management-System',
  },
  {
    title: 'A Simple Meeting Scheduler',
    meta: 'Object Oriented Programming Sessional, BUET',
    description:
      'Built to demonstrate Java networking and threading by letting users arrange meetings and send notifications.',
    bullets: ['Implemented using Java FXML', 'Used Java networking and threads'],
    link: 'https://github.com/ahnaf005/MeetingSchelduler',
  },
  {
    title: 'Two Player Chess Game',
    meta: 'Structured Programming Sessional, BUET',
    description:
      'A two-player chess game that follows conventional chess rules.',
    bullets: ['Implemented using iGraphics C', 'Designed for two local players'],
    link: 'https://github.com/ahnaf005/Two_Player_Chess_Using_iGraphics',
  },
  {
    title: 'Dictionary Attack',
    meta: 'Computer Security Sessional, BUET',
    description:
      'A security project demonstrating dictionary attacks and practical defenses against them.',
    bullets: [
      'Used a SEED Apache server and Wireshark for attack demonstration',
      'Showcases offline file password cracking with or without salt',
      'Demonstrates simple defense mechanisms',
    ],
    link: 'https://github.com/ahnaf005/security_seed',
  },
  {
    title: 'Remote Controlled Car',
    meta: 'Micro Controller Sessional, BUET',
    description:
      'A hardware project where the car is controlled through hand gestures.',
    bullets: ['Car controlled using hand position', 'Implemented using an AVR microcontroller'],
    link: 'https://youtu.be/1xpMrz84sdY',
    linkLabel: 'Watch demo',
  },
  {
    title: 'Evaluating LLM-Generated Bug Reports Using CI Failures and Code Diffs',
    meta: 'Analysis on Software Artifacts, UC Davis',
    description:
      'Created bug reports with two separate LLMs and evaluated them using predefined metrics based on build logs and code diffs from BugSwarm.',
    bullets: [
      'Compared multiple prompting techniques',
      'Generated reports from build logs and code diffs',
      'Created evaluation metrics and scored the generated reports',
    ],
    link: 'https://github.com/ahnaf005/llm-bug-report',
  },
  {
    title: 'ASFI Merge Behaviors',
    meta: 'Software Engineering Research',
    description:
      'A collaborative software engineering research project that analyzes pull request behaviors across Apache Software Foundation repositories through large-scale GitHub mining, statistical analysis, and machine learning.',
    bullets: [
      'Developed data processing pipelines to aggregate repository, pull request, and developer activity metrics',
      'Conducted exploratory data analysis with Python to compare merge behaviors across active and retired Apache projects',
      'Implemented LSTM and Bi-GRU models achieving nearly 90% prediction accuracy for pull request merge outcomes',
      'Created reproducible visualizations and reports to support empirical software engineering research',
    ],
    link: 'https://github.com/zanereis/ASFI-Merge-Behaviors',
  },
  {
    title: 'Concurrency in C++',
    meta: 'Systems Programming Project',
    description:
      'A high-performance C++ concurrency framework implementing multiple thread pool architectures, work-stealing schedulers, and C++20 coroutine-based execution models, with benchmarking for parallel workloads.',
    bullets: [
      'Implemented fixed-size, elastic, and work-stealing thread pool schedulers using modern C++ concurrency primitives',
      'Built a C++20 coroutine runtime to support asynchronous task execution and improve scalability',
      'Benchmarked parallel algorithms such as Fibonacci across varying thread counts and execution strategies',
      'Analyzed scheduling performance, throughput, and scalability through automated experiments and performance reports',
    ],
    link: 'https://github.com/RaiyanJahangir/Concurrency_in_Cpp',
  },
  {
    title: 'React Anime',
    meta: 'Personal Project',
    description:
      'A React application for browsing and searching popular anime, powered by the Jikan API (unofficial MyAnimeList REST API).',
    bullets: [
      'Browse top-ranked anime and search titles with debounced queries',
      'View detailed anime information including synopses and character lists',
      'Explore galleries with lightbox slideshow functionality',
      'Built with React 19, Vite, React Router v7, and Tailwind CSS v4',
    ],
    link: 'https://github.com/ahnaf005/react-anime',
  },
  {
    title: 'DX Ball Game',
    meta: 'Personal Project',
    description:
      'A canvas-based DX Ball / Breakout game built with React and Vite, featuring ball physics, brick collisions, and an online leaderboard.',
    bullets: [
      'Paddle controls via keyboard and pointer input',
      'Ball physics with angle-based reflection and brick collision detection',
      'Scoring mechanics with Appwrite-powered leaderboard',
      'Deployed on Vercel',
    ],
    link: 'https://github.com/ahnaf005/dx-ball-game',
    playLink: 'https://dx-ball-game.vercel.app/',
  },
  {
    title: 'Table Tennis Game',
    image: tableTennisImage,
    meta: 'Personal Project',
    description:
      'A 3D single-player table tennis game for the browser, where the way you swing the mouse decides the shot: power, topspin, slice, or sidespin.',
    bullets: [
      'Custom ball physics with gravity, air drag, and spin, running at a fixed 240 steps per second',
      'AI opponent with three difficulty levels that predicts the ball and plans its shots using the same physics',
      'Full match rules and scoring, plus a practice mode against a ball machine',
      'Built with TypeScript, Three.js, React, MUI, and Vite, tested with Vitest, and deployed on Vercel',
    ],
    link: 'https://github.com/ahnaf005/Table-Tennis-Game',
    playLink: 'https://table-tennis-game-omega.vercel.app/',
  },
  {
    title: 'Tabwave - Audio Visualizer Extension',
    image: tabwaveImage,
    imagePosition: 'center 29%',
    meta: 'Personal Project',
    description:
      'A browser extension for Chromium browsers that adds a real-time audio visualizer and a 5-band equalizer to whatever a tab is playing.',
    bullets: [
      'Bars, radial, and wave visualizer modes with four color themes',
      'Equalizer with presets and master gain that changes the sound you hear',
      'Draggable, resizable page overlay that also works in fullscreen',
      'Audio is analyzed locally in the browser, with nothing recorded or sent anywhere',
      'Built with TypeScript, WXT, Web Audio, and Canvas 2D',
    ],
    link: 'https://github.com/ahnaf005/audio-visualizer',
  },
]


const socialLinks = [
  { label: 'Email', href: 'mailto:ahnaffaisalalavi@gmail.com', icon: <EmailIcon /> },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ahnaf-faisal-94b4b01b6/', icon: <LinkedInIcon /> },
  { label: 'GitHub', href: 'https://github.com/ahnaf005', icon: <GitHubIcon /> },
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=kNNfEqUAAAAJ', icon: <SchoolIcon /> },
]

const quickFacts = [
  { label: 'Current Program', lines: ['MSc in Computer Science, UC Davis', 'CGPA 4.00/4.00'] },
  { label: 'Undergraduate', lines: ['BSc in Computer Science, BUET', 'CGPA 3.87/4.00'] },
  { label: 'Industry', lines: ['Reve Systems and MarginEdge'] },
]

const NAV_HEIGHT = 64

function externalProps(href) {
  return href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {}
}

function Section({ id, eyebrow, title, children, alt = false }) {
  return (
    <Box
      component="section"
      id={id}
      sx={{
        py: { xs: 6, md: 10 },
        scrollMarginTop: NAV_HEIGHT,
        bgcolor: alt ? 'action.hover' : 'transparent',
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ mb: { xs: 4, md: 5 }, maxWidth: 760 }}>
          <Typography variant="overline" color="primary">
            {eyebrow}
          </Typography>
          <Typography variant="h4" component="h2" sx={{ fontSize: { xs: '1.6rem', md: '2.1rem' } }}>
            {title}
          </Typography>
        </Box>
        {children}
      </Container>
    </Box>
  )
}

function BulletList({ items, dense = false }) {
  return (
    <Box
      component="ul"
      sx={{
        m: 0,
        pl: 2.5,
        color: 'text.secondary',
        '& li': { mb: dense ? 0.75 : 1, lineHeight: 1.6 },
        '& li::marker': { color: 'primary.main' },
      }}
    >
      {items.map((item) => (
        <Typography component="li" variant="body2" key={item}>
          {item}
        </Typography>
      ))}
    </Box>
  )
}

function ColorModeToggle() {
  const { mode, systemMode, setMode } = useColorScheme()
  const resolved = mode === 'system' ? systemMode : mode
  if (!resolved) return null
  const next = resolved === 'dark' ? 'light' : 'dark'

  return (
    <Tooltip title={`Switch to ${next} mode`}>
      <IconButton onClick={() => setMode(next)} color="inherit" aria-label={`Switch to ${next} mode`}>
        {resolved === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
      </IconButton>
    </Tooltip>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 8 })

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={scrolled ? 2 : 0}
      sx={(theme) => ({
        backdropFilter: 'blur(12px)',
        backgroundColor: `rgba(${theme.vars.palette.background.paperChannel} / 0.85)`,
        borderBottom: 1,
        borderColor: 'divider',
      })}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: NAV_HEIGHT, gap: 2 }}>
          <Stack
            direction="row"
            spacing={1.5}
            component="a"
            href="#home"
            sx={{ alignItems: 'center', textDecoration: 'none', color: 'inherit', flexGrow: 1 }}
          >
            <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40, fontSize: '0.95rem', fontWeight: 700 }}>
              AF
            </Avatar>
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
                Ahnaf Faisal
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>
                Software Engineer and Graduate Student
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" spacing={0.5} component="nav" aria-label="Primary" sx={{ display: { xs: 'none', md: 'flex' } }}>
            {navigation.map((item) => (
              <Button key={item.href} href={item.href} color="inherit">
                {item.label}
              </Button>
            ))}
          </Stack>

          <ColorModeToggle />

          <IconButton
            color="inherit"
            aria-label="Open navigation"
            onClick={() => setOpen(true)}
            sx={{ display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 240 }} role="presentation">
          <Typography variant="overline" color="text.secondary" sx={{ display: 'block', px: 2, pt: 2 }}>
            Navigate
          </Typography>
          <List>
            {navigation.map((item) => (
              <ListItemButton key={item.href} component="a" href={item.href} onClick={() => setOpen(false)}>
                <ListItemText primary={item.label} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  )
}

function Hero() {
  return (
    <Box
      component="section"
      id="home"
      sx={(theme) => ({
        scrollMarginTop: NAV_HEIGHT,
        py: { xs: 5, md: 10 },
        background: `radial-gradient(circle at 10% 0%, rgba(${theme.vars.palette.secondary.mainChannel} / 0.12), transparent 40%),
          radial-gradient(circle at 90% 10%, rgba(${theme.vars.palette.primary.mainChannel} / 0.14), transparent 40%)`,
      })}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 8 }} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 7 }} sx={{ order: { xs: 2, md: 1 } }}>
            <Typography variant="overline" color="primary">
              Ahnaf Faisal
            </Typography>
            <Typography variant="h2" component="h1" sx={{ fontSize: { xs: '2.2rem', sm: '2.8rem', md: '3.4rem' }, lineHeight: 1.1, mb: 3 }}>
              Graduate student at UC Davis with full stack software experience.
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem', mb: 1.5 }}>
              Hi, I&apos;m Ahnaf Faisal, a Masters graduate in Computer Science from UC Davis.
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem' }}>
              I also have three years of work experience in the software industry as a full stack engineer.
              I am currently under OPT Work Authorization and looking for opportunities.
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ my: 4 }}>
              <Button variant="contained" size="large" href="#projects" endIcon={<ArrowForwardIcon />}>
                View Projects
              </Button>
              <Button variant="outlined" size="large" href="#publications" startIcon={<ArticleIcon />}>
                Read Publication
              </Button>
            </Stack>

            <Stack direction="row" spacing={1} sx={{ mb: 4 }}>
              {socialLinks.map((link) => (
                <Tooltip title={link.label} key={link.label}>
                  <IconButton
                    href={link.href}
                    aria-label={link.label}
                    {...externalProps(link.href)}
                    sx={{ border: 1, borderColor: 'divider', color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
                  >
                    {link.icon}
                  </IconButton>
                </Tooltip>
              ))}
            </Stack>

            <Stack spacing={1.25}>
              {highlights.map((item) => (
                <Stack direction="row" spacing={1.25} key={item} sx={{ alignItems: 'center' }}>
                  <CheckCircleIcon color="primary" fontSize="small" />
                  <Typography variant="body1">{item}</Typography>
                </Stack>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }} sx={{ order: { xs: 1, md: 2 } }}>
            <Box sx={{ position: 'relative', maxWidth: { xs: 420, md: 'none' }, mx: 'auto' }}>
              <Box
                component="img"
                src="/profile_picture.jpg"
                alt="Ahnaf Faisal standing by the coastline"
                sx={{
                  display: 'block',
                  width: '100%',
                  aspectRatio: '4 / 5',
                  objectFit: 'cover',
                  objectPosition: 'center top',
                  borderRadius: 4,
                  boxShadow: 8,
                }}
              />
              <Paper
                elevation={6}
                sx={{ position: 'absolute', left: 16, right: 16, bottom: 16, p: 2, borderRadius: 3 }}
              >
                <Typography variant="overline" color="text.secondary" sx={{ lineHeight: 1.5 }}>
                  Current Stage
                </Typography>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, lineHeight: 1.4 }}>
                  Graduated from UC Davis and exploring next opportunities.
                </Typography>
              </Paper>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}

function About() {
  return (
    <Section id="about" eyebrow="About" title="From BUET to industry to graduate study at UC Davis." alt>
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
              <Stack spacing={2}>
                <Typography color="text.secondary">
                  From childhood, I was drawn to computers and always dreamed of studying them deeply. That came to
                  fruition when I stood 8th in the BUET admission test and earned the privilege to study Computer
                  Science and Engineering.
                </Typography>
                <Typography color="text.secondary">
                  I had the opportunity to work under Dr. Md. Shamsuzzoha Bayzid for my bioinformatics thesis. After
                  graduating with an excellent result, I started my career as a software engineer at Reve Systems in
                  Bangladesh and later worked remotely as a software engineer for MarginEdge.
                </Typography>
                <Typography color="text.secondary">
                  I am now pursuing new opportunities after graduating from UC Davis with an MS in Computer Science.
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 5 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
              <Typography variant="h6" component="h3" sx={{ mb: 2 }}>
                Quick Facts
              </Typography>
              <Stack spacing={2} divider={<Divider flexItem />}>
                {quickFacts.map((fact) => (
                  <Box key={fact.label}>
                    <Typography variant="overline" color="primary" sx={{ lineHeight: 1.6 }}>
                      {fact.label}
                    </Typography>
                    {fact.lines.map((line) => (
                      <Typography key={line} variant="body2">
                        {line}
                      </Typography>
                    ))}
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={12}>
          <Card>
            <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
              <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 3 }}>
                <SchoolIcon color="primary" />
                <Typography variant="h6" component="h3">
                  Education
                </Typography>
              </Stack>
              <Grid container spacing={2}>
                {timeline.education.map((item) => (
                  <Grid size={{ xs: 12, sm: 6 }} key={`${item.period}-${item.title}`}>
                    <Box sx={{ pl: 2, borderLeft: 3, borderColor: 'primary.main', height: '100%' }}>
                      <Typography variant="caption" color="primary" sx={{ fontWeight: 600, letterSpacing: '0.08em' }}>
                        {item.period}
                      </Typography>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600, lineHeight: 1.35 }}>
                        {item.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {item.org}
                      </Typography>
                      {item.note ? <Chip label={item.note} size="small" variant="outlined" sx={{ mt: 1 }} /> : null}
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={12}>
          <Card>
            <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
              <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 3 }}>
                <WorkIcon color="primary" />
                <Typography variant="h6" component="h3">
                  Work Experience
                </Typography>
              </Stack>
              <Grid container spacing={3}>
                {timeline.work.map((item) => (
                  <Grid size={{ xs: 12, md: 6 }} key={`${item.period}-${item.org}`}>
                    <Paper variant="outlined" sx={{ p: { xs: 2, md: 3 }, height: '100%', display: 'flex', flexDirection: 'column' }}>
                      <Typography variant="caption" color="primary" sx={{ fontWeight: 600, letterSpacing: '0.08em' }}>
                        {item.period}
                      </Typography>
                      <Typography variant="h6" component="h4">
                        {item.title}
                      </Typography>
                      <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2 }}>
                        {item.org}
                      </Typography>
                      <Box sx={{ flexGrow: 1 }}>
                        <BulletList items={item.bullets} />
                      </Box>
                      <Divider sx={{ my: 2 }} />
                      <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 0.75 }}>
                        {item.stack.map((tag) => (
                          <Chip key={tag} label={tag} size="small" color="primary" variant="outlined" />
                        ))}
                      </Stack>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={12}>
          <Card>
            <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
              <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 1 }}>
                <EmojiEventsIcon color="secondary" />
                <Typography variant="h6" component="h3">
                  Honors and Achievements
                </Typography>
              </Stack>
              <List disablePadding>
                {timeline.achievements.map((item) => (
                  <ListItem key={item} disableGutters>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <CheckCircleIcon color="secondary" fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary={item} />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Section>
  )
}

function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tools, languages, frameworks, and environments used across coursework and industry work."
    >
      <Grid container spacing={2.5}>
        {skills.map((skill) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={skill.title}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 700, mb: 1.5 }}>
                  {skill.title}
                </Typography>
                <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 0.75 }}>
                  {skill.items.map((item) => (
                    <Chip key={item} label={item} size="small" />
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Section>
  )
}

function Publications() {
  return (
    <Section id="publications" eyebrow="Publications" title="Papers published." alt>
      <Stack spacing={2.5}>
        {publications.map((item) => (
          <Card key={item.title}>
            <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
              <Stack direction="row" spacing={2} sx={{ alignItems: 'flex-start' }}>
                <Avatar sx={{ bgcolor: 'primary.main', display: { xs: 'none', sm: 'flex' } }}>
                  <ArticleIcon />
                </Avatar>
                <Box>
                  <Chip label={item.venue} size="small" color="primary" sx={{ mb: 1.5 }} />
                  <Typography variant="h6" component="h3" sx={{ lineHeight: 1.35, mb: 1 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ fontStyle: 'italic', mb: 1.5 }}>
                    {item.authors}
                  </Typography>
                  <Typography color="text.secondary">{item.description}</Typography>
                  {item.link ? (
                    <Button
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      variant="outlined"
                      endIcon={<OpenInNewIcon fontSize="small" />}
                      sx={{ mt: 2.5 }}
                    >
                      Read Paper
                    </Button>
                  ) : null}
                </Box>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Section>
  )
}

function ProjectCard({ project }) {
  const linkIcon = project.link?.includes('github.com') ? (
    <GitHubIcon />
  ) : project.link?.includes('youtu') ? (
    <YouTubeIcon />
  ) : (
    <LanguageIcon />
  )

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 180ms ease, box-shadow 180ms ease',
        '&:hover': { transform: 'translateY(-4px)', boxShadow: 6 },
      }}
    >
      {project.image ? (
        <CardMedia
          component="img"
          image={project.image}
          alt={project.title}
          sx={{ height: 200, objectFit: 'cover', objectPosition: project.imagePosition ?? 'top' }}
        />
      ) : (
        <Box
          sx={(theme) => ({
            height: 200,
            p: 3,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            color: '#fff',
            background: `linear-gradient(140deg, ${theme.vars.palette.primary.main}, ${theme.vars.palette.primary.dark})`,
          })}
        >
          <CodeIcon sx={{ fontSize: 36, opacity: 0.85, mb: 1 }} />
          <Typography variant="h6" sx={{ lineHeight: 1.25 }}>
            {project.title}
          </Typography>
        </Box>
      )}

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="overline" color="primary" sx={{ display: 'block', lineHeight: 1.5, mb: 0.5 }}>
          {project.meta}
        </Typography>
        <Typography variant="h6" component="h3" sx={{ lineHeight: 1.3, mb: 1 }}>
          {project.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {project.description}
        </Typography>
        <BulletList items={project.bullets} dense />
      </CardContent>

      {project.link ? (
        <CardActions sx={{ px: 2, pb: 2 }}>
          {project.playLink ? (
            <Button
              href={project.playLink}
              target="_blank"
              rel="noreferrer"
              variant="contained"
              startIcon={<PlayArrowIcon />}
              aria-label={`Play ${project.title}`}
            >
              Play
            </Button>
          ) : null}
          <Button
            href={project.link}
            target="_blank"
            rel="noreferrer"
            startIcon={linkIcon}
            endIcon={<OpenInNewIcon fontSize="small" />}
          >
            {project.linkLabel ?? 'View on GitHub'}
          </Button>
        </CardActions>
      ) : null}
    </Card>
  )
}

function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Industry systems, course projects, and research-oriented software work.">
      <Grid container spacing={3}>
        {projects.map((project) => (
          <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={project.title}>
            <ProjectCard project={project} />
          </Grid>
        ))}
      </Grid>
    </Section>
  )
}

function Footer() {
  return (
    <Box component="footer" sx={{ borderTop: 1, borderColor: 'divider', py: 4 }}>
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{ alignItems: 'center', justifyContent: 'space-between' }}
        >
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} Ahnaf Faisal
          </Typography>
          <Stack direction="row" spacing={0.5}>
            {socialLinks.map((link) => (
              <Tooltip title={link.label} key={link.label}>
                <IconButton href={link.href} aria-label={link.label} size="small" {...externalProps(link.href)}>
                  {link.icon}
                </IconButton>
              </Tooltip>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Publications />
        <Projects />
      </main>
      <Footer />
    </>
  )
}

export default App
