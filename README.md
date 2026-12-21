# Hanif Baihaqi Abdurrahman (itz.) - Personal Portfolio

Personal portfolio website of Hanif Baihaqi Abdurrahman, a 12th-grade student at SMAIT Ummul Quro Bogor focused on STEM sciences, web software development, and preparing for higher education in Industrial Engineering.

Built with React 18, Vite 7, and TailwindCSS v4 using an engineering editorial aesthetic: warm paper and slate surfaces, editorial serif and monospace typography, clear hierarchy, and accessible controls.

---

## Sections

- **Hero**: Student profile, focus areas, and quick navigation.
- **About**: Background in STEM, school involvement, and target career path.
- **Experience**: Timeline of leadership, mentorship, research, and extracurriculars.
- **Works**: Featured research paper, web apps, and media productions with live links and source repositories.
- **Honors**: Academic awards and competition achievements.
- **Academic Grades**: Semester 1 to 5 report card transcript viewer with sorting, subject-by-subject bars, and semester average calculation.
- **University Plans**: Target undergraduate Industrial Engineering programs (UI, ITB, ITS) with admission pathways and official program references.
- **Contact**: Direct communication form via EmailJS, direct email link, phone, and social links.

---

## Tech Stack

- **React 18**: UI component architecture
- **Vite 7**: Development server and production bundler
- **TailwindCSS v4**: Modern CSS theme tokens, typography, and responsive utilities
- **React Router v7**: Client-side routing with accessible 404 handling
- **Lucide React**: Clean icons with explicit accessibility attributes
- **Radix UI Toast**: Accessible notification primitives
- **EmailJS**: Direct contact form messaging

---

## Project Structure

```
itz-portfolio/
├── public/
│   ├── profile-photo.jpg          # Profile portrait
│   ├── projects/
│   │   ├── project1.png
│   │   ├── project2.png
│   │   └── project3.png
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── AboutSection.jsx       # About & core focus areas
│   │   ├── AchievementSection.jsx # Honors & competition records
│   │   ├── ContactSection.jsx     # Contact details & EmailJS form
│   │   ├── ExperienceSection.jsx  # High school activity log
│   │   ├── Footer.jsx             # Site footer with landmark nav
│   │   ├── GradeSection.jsx       # Academic transcript viewer
│   │   ├── HeroSection.jsx        # Editorial hero layout
│   │   ├── Navbar.jsx             # Accessible header & mobile drawer
│   │   ├── PlanSection.jsx        # Higher education targets
│   │   ├── ThemeToggle.jsx        # Light & dark theme switcher
│   │   └── ui/
│   │       ├── toast.jsx          # Radix toast primitives
│   │       └── toaster.jsx        # Toast viewport container
│   ├── data/
│   │   ├── Achievement.js         # Honors records
│   │   ├── Experience.js          # Activity timeline records
│   │   ├── Grade.js               # Semesters 1 to 5 grade data
│   │   └── Plan.js                # University plan data
│   ├── hooks/
│   │   └── use-toast.js           # Toast management hook
│   ├── lib/
│   │   └── utils.js               # Class merge helper
│   ├── pages/
│   │   ├── Home.jsx               # Single-page layout
│   │   └── NotFound.jsx           # Accessible 404 view
│   ├── App.jsx                    # Root app routing
│   ├── index.css                  # Theme tokens & typography
│   └── main.jsx                   # Application entry
├── index.html
├── package.json
└── vite.config.js
```

---

## Development

```bash
# Install dependencies
npm install

# Start Vite dev server
npm run dev

# Run ESLint
npm run lint

# Build for production
npm run build
```
