import { Section } from "@/components/common/Section"
import Image from "next/image"
import { SkillsLists } from "@/constant/core-skills"
import { Badge } from "@/components/ui/badge"

export function Biography() {
  return (
    <Section>
      {/* HEADER: Line on the left, Text on the right */}
      <div className="flex items-center gap-4">
        <div className="h-[2px] flex-1 bg-black dark:bg-muted-gray"></div>
        <h2 className="text-xs font-bold tracking-widest uppercase md:text-sm">
          Biography
        </h2>
      </div>

      {/* CONTENT: Image Left, Text Right */}
      <div className="flex flex-col items-center justify-center gap-8 py-8 md:flex-row md:items-center md:justify-center md:gap-16 md:py-12">
        {/* IMAGE SECTION */}
        <div className="ml-15 flex w-full flex-shrink-0 justify-center md:w-auto md:justify-center">
          <div className="relative mx-auto aspect-square w-72 sm:w-80 md:mx-0 md:w-96 lg:w-[420px]">
            <Image
              src="/picture.jpg"
              alt="About Page Picture"
              fill
              className="rounded-3xl object-cover shadow-sm"
              priority
            />
          </div>
        </div>

        {/* TEXT & SKILLS SECTION */}
        <div className="flex flex-1 flex-col items-center justify-center text-center md:items-start md:text-left">
          {/* BIO TEXT */}
          <div className="text-base leading-relaxed font-semibold text-gray-700 md:text-lg lg:text-xl dark:text-gray-300">
            I am Klexa, an aspiring web and 3D designer with a passion for
            creating visually engaging and functional digital experiences. I
            enjoy designing user-friendly interfaces, working on creative
            projects, and continuously improving my skills in web development
            and digital design.
          </div>

          {/* SKILLS */}
          <div className="mt-10 flex flex-col items-start">
            <h3 className="text-xs font-bold tracking-tighter uppercase md:text-sm">
              CORE SKILLS
            </h3>

            <div className="mt-4 flex flex-wrap justify-center gap-2 md:justify-start md:gap-3">
              {SkillsLists.map((skill, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="rounded-full bg-[#f1f1f1] px-4 py-1 text-xs font-bold text-black hover:bg-gray-200 md:text-sm dark:bg-muted-gray"
                >
                  {skill.name}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
