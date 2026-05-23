# AI Professor Portfolio - Full-Stack Academic Platform

A premium, futuristic personal portfolio and academic platform built for a Data Scientist and Assistant Professor. Combines the aesthetics of a modern AI startup, university faculty profile, and premium EdTech learning platform.

## Features

### Design & UX
- Glassmorphism UI with gradient accents
- Smooth Framer Motion animations
- Dark/Light mode toggle
- Particle background animation
- Typing text animation in hero
- Scroll progress indicator
- Responsive mobile-first design
- Premium typography (Inter, JetBrains Mono)

### Sections
- **Hero** - Animated profile with typing effect and floating badges
- **About** - Academic background, expertise areas, philosophy
- **Skills** - Animated progress bars with technology stack
- **Projects** - Filterable project cards with modal details
- **Publications** - Research papers with metrics and download links
- **Teaching** - Interactive academic timeline
- **Achievements** - Animated counter statistics
- **Testimonials** - Carousel with student feedback
- **Contact** - Form with social links and map

### Pages
- **Home** - All sections with smooth scroll
- **Notes** - Searchable study materials with filters, favorites, preview modal
- **Courses** - Course dashboard with enrollment and syllabus
- **Blog** - Article grid with category filtering
- **Login** - Authentication with role-based access
- **Admin** - Full admin dashboard with analytics, CRUD operations

### Technical Stack
- React 18 + Vite
- React Router DOM
- Tailwind CSS
- Framer Motion
- Lucide React Icons
- React Intersection Observer
- React CountUp
- React Hot Toast
- Zustand (state management ready)

## Project Structure

```
portfolio-app/
├── public/
│   ├── images/
│   └── notes/
├── src/
│   ├── components/
│   │   ├── sections/       # Page sections
│   │   ├── ui/            # Reusable UI components
│   │   ├── admin/         # Admin components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ParticleBackground.jsx
│   │   ├── ScrollProgress.jsx
│   │   └── LoadingScreen.jsx
│   ├── context/
│   │   ├── ThemeContext.jsx
│   │   └── AuthContext.jsx
│   ├── hooks/             # Custom React hooks
│   ├── lib/
│   │   └── utils.js       # Utilities & data
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Notes.jsx
│   │   ├── Courses.jsx
│   │   ├── Blog.jsx
│   │   ├── Login.jsx
│   │   └── Admin.jsx
│   ├── styles/
│   │   └── globals.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio-app
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Open http://localhost:5173 in your browser

### Build for Production
```bash
npm run build
```

## Authentication

The app includes a mock authentication system:
- Use any email containing "admin" for admin access
- Regular emails grant student access
- Admin dashboard available at `/admin`

## Customization

### Colors
Edit `tailwind.config.js` to customize the color palette:
- Primary: Blue shades
- Accent: Cyan, Purple, Pink, Emerald
- Dark: Custom dark mode colors

### Content
Update data in `src/lib/utils.js`:
- Skills, projects, publications
- Teaching experience, notes, courses
- Blog posts, testimonials, achievements

### Images
Replace placeholder images in `public/images/` with actual project screenshots and profile photos.

## Deployment

### Vercel
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm i -g netlify-cli
netlify deploy
```

### Firebase Hosting
```bash
npm i -g firebase-tools
firebase init hosting
firebase deploy
```

## Backend Integration (Future)

The frontend is designed to integrate with:
- **Firebase/Supabase/Appwrite** - Auth, database, storage
- **MongoDB/PostgreSQL** - Structured data storage
- **Cloud Storage** - File uploads for notes

Replace mock auth in `AuthContext.jsx` with real backend integration.

## License

MIT License - feel free to use for personal or commercial projects.

## Credits

Built with AI & Passion
