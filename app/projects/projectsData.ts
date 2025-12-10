export const PROJECTS = [
    {
        id: 1,
        title: "Cabiee – Cab Booking Platform",
        category: "Full-Stack",
        image: "https://fakeimg.pl/600x400?text=Cabiee",
        github: "https://github.com/Ruchikadeol/cabiee",
        live: "https://cabiee.vercel.app",
        description: `Developed a company-specific cab booking admin dashboard for location tracking and route visualization.\nImplemented role-based access with secure authentication, enabling distinct features for admins and drivers.\nIntegrated MapboxGL to provide interactive route mapping, live cab locations, and estimated travel times.\nArchitected component-based UI with state management to ensure high performance and maintainability.`,
        technologies: "ReactJs, Material UI, MapboxGL"
    },
    {
        id: 2,
        title: "TCSK E-Commerce",
        category: "Full-Stack",
        image: "https://fakeimg.pl/600x400?text=TCSK+E-Commerce",
        live: "https://www.tcsk.in",
        description: `TCSK is consisting of a customer portal, admin dashboard, and backend APIs.\nImplemented dynamic theme management using MUI ThemeProvider integrated with TailwindCSS.\nBuilt an adapter-based image storage system supporting both AWS S3 and Cloudinary for flexibility.\nFixed & optimized product and category CRUDs across app, ensuring reliable and smooth data operations.`,
        technologies: "MERN Stack, Redux Toolkit, Material UI, AWS, Cloudinary"
    },
    {
        id: 3,
        title: "Kanban Board App",
        category: "Full-Stack",
        image: "https://fakeimg.pl/600x400?text=Kanban+Board+App",
        github: "https://github.com/Ruchikadeol/kanban-board-zidio",
        live: "https://kanban-ruchi.vercel.app/",
        description: `Built a full‑stack Kanban board with drag‑and‑drop task management and JWT‑based user authentication.\nImplemented real‑time updates via React Context API and backend APIs, styled using TailwindCSS.\nSecured Express.js API with Sequelize ORM, password hashing (bcrypt), and environment‑based config.\nDesigned normalized PostgreSQL schema supporting boards, columns, and tasks with relational integrity.`,
        technologies: "ReactJs, Express, NodeJs, PostgreSQL"
    },
];

// Generate dynamic CATEGORIES
export const CATEGORIES = [
    { id: 1, label: "All", link: "?category=all" }, // Static 'All' option
    ...Array.from(
        new Set(PROJECTS.map((project) => project.category))
    ).map((category, index) => ({
        id: index + 2,
        label: category,
        link: `?category=${category.toLowerCase().replace(/\s+/g, "-")}`,
    })),
];