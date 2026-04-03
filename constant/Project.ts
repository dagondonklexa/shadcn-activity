

type ProjectType = {
    title: string
    link: string
    image: string
    tags: string[]
    category: string
}

export const ProjectList: ProjectType[] = [
    {
        title: "OS-PORTFOLIO",
        link: "https://my-portfolio-in-os.vercel.app/",
        image: "/proj1.png",
        tags: ["Next.js", "React", "TypeScript"],
        category: "Web"
    },
    {
        title: "ART",
        link: "https://art-one-eosin.vercel.app/",
        image: "/art.png.png",
        tags: ["React", "Canvas", "Design"],
        category: "Design"
    },
    {
        title: "Dummy2",
        link: "#",
        image: "/noimg.jpg",
        tags: ["Coming Soon"],
        category: "Web"
    },
]