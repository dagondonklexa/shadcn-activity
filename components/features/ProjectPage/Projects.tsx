"use client"

import { Section } from "@/components/common/Section"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import { ProjectList } from "@/constant/Project"
import Image from "next/image"
import Link from "next/link"
import { useState, useMemo } from "react"

export function Projects() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const categories = useMemo(
    () => Array.from(new Set(ProjectList.map((p) => p.category))),
    []
  )

  const filteredProjects = useMemo(() => {
    return ProjectList.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        )

      const matchesCategory =
        !selectedCategory || project.category === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [searchQuery, selectedCategory])

  return (
    <Section className="px-10">
      <div className="container mx-auto">
        {/* Header Section */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold">My Projects</h2>
            <p className="text-gray-600 dark:text-gray-400">
              A collection of things I have built.
            </p>
          </div>
          <a href="/resume.pdf" download="CV.pdf">
            <Button className="gap-2">
              <Download className="h-4 w-4" />
              Download CV
            </Button>
          </a>
        </div>

        {/* Search Bar and Categories */}
        <div className="mb-8 flex flex-col gap-4">
          <input
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full max-w-xs rounded-lg border border-gray-300 bg-gray-100 px-4 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          />
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              className="rounded-full"
              onClick={() => setSelectedCategory(null)}
            >
              All
            </Button>
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className="rounded-full"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-2">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, index) => (
              <Link
                key={index}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="flex flex-col rounded-2xl border-2 border-gray-300 bg-white p-6 transition-all hover:border-primary/50 hover:shadow-lg dark:border-gray-700 dark:bg-gray-900">
                  {/* Project Image */}
                  <div className="relative mb-6 aspect-video w-full overflow-hidden rounded-lg bg-gray-200 dark:bg-gray-800">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Project Info */}
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <h3 className="text-lg font-bold">{project.title}</h3>
                      <Badge variant="outline" className="text-xs">
                        {project.category}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIndex) => (
                        <Badge
                          key={tagIndex}
                          variant="secondary"
                          className="rounded-full text-xs"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full rounded-2xl border-2 border-dashed bg-muted/20 py-12 text-center">
              <p className="text-muted-foreground">No projects found.</p>
            </div>
          )}
        </div>
      </div>
    </Section>
  )
}
