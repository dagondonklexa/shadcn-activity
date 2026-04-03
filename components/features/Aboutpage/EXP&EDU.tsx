import { Section } from "@/components/common/Section"

interface ExperienceItem {
  period: string
  description: string
}

const experienceData: ExperienceItem[] = [
  {
    period: "2024 - Present",
    description:
      "Currently pursuing a Bachelor of Science in Information Technology while developing web applications such as CRUD systems using PHP, MySQL, and modern frontend frameworks.",
  },
  {
    period: "2023 - 2024",
    description:
      "Worked on academic and personal projects including portfolio websites, Arduino-based systems, and UI/UX design, focusing on creativity and user-friendly interfaces.",
  },
  {
    period: "2021 - 2023",
    description:
      "Completed Senior High School with a focus on technology, building foundational skills in programming, digital design, and problem-solving.",
  },
]

export function Experience_Education() {
  return (
    <Section>
      <div className="container mx-auto">
        <div className="mb-8 flex items-center justify-center gap-5">
          <div className="h-[3px] flex-1 bg-black dark:bg-muted-gray"></div>
          <div className="flex">Experience And Education</div>
        </div>

        <div className="space-y-6">
          {experienceData.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-6 rounded-2xl bg-gray-200 p-6 dark:bg-gray-800"
            >
              <div className="min-w-fit text-lg font-bold whitespace-nowrap">
                {item.period}
              </div>
              <div className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                {item.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
