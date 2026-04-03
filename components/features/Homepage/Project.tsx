import { Section } from "@/components/common/Section"
import { ProjectList } from "@/constant/Project"
import Link from "next/link"
import Image from "next/image"
export function Project() {
  return (
    <Section>
      <div className="container mx-auto grid grid-cols-1 gap-6 lg:grid-cols-3">
        {ProjectList.slice(0, 3).map((proj, index) => (
          <Link
            key={index}
            href={proj.link}
            className="flex flex-col items-center justify-center"
            target="_blank"
          >
            <div className="relative aspect-video w-80">
              <Image
                src={proj.image}
                alt="project"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex items-center justify-center">
              <h1 className="mt-4 text-lg font-semibold">{proj.title}</h1>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  )
}
