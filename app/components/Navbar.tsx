"use client"
import Link from "next/link"
import { usePathname } from "next/navigation";

const NAV_LINKS = [
    {
        id: 0,
        label: "About",
        link: "/",
        active: true,
    },
    {
        id: 1,
        label: "Resume",
        link: "/resume",
        active: false,
    },
    {
        id: 2,
        label: "Projects",
        link: "/projects",
        active: false,
    },
    // {
    //     id: 3,
    //     label: "Blog",
    //     link: "/blogs",
    //     active: false,
    // },
    {
        id: 4,
        label: "Contact",
        link: "/contact",
        active: false,
    },
]

const NavBarItem = ({ isActive, label, link }: { isActive: boolean, label: string, link: string }) => (
    <li className="navbar-item">
        <Link href={link} prefetch={true} className={`navbar-link ${isActive && " active"}`}>
            {label}
        </Link>
    </li>
)

export default function Navbar() {
    const pathname = usePathname();

    return (
        <nav className="navbar">
            <ul className="navbar-list">
                {NAV_LINKS.map(item => <NavBarItem {...item} key={item.id} isActive={pathname === item.link}/>)}
            </ul>
        </nav>
    )
}
