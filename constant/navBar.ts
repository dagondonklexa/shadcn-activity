import { LucideIcon, House } from "lucide-react"; 


type NavType = {
    name: string,
    path: string
    icon: LucideIcon
}

export const NavList: NavType[] = [
    {
        name: "HOME",
        path: "/",
        icon: House
    },
    {
        name: "ABOUT",
        path: "/about",
        icon: House
    },
    {
        name: "PROJECT",
        path: "/project",
        icon: House
    },
    {
        name: "BLOG",
        path: "/blog",
        icon: House
    },
    {
        name: "CONTACT",
        path: "/contact",
        icon: House
    },
]