import { HeroBanner } from "@/components/features/Homepage/HeroBanner"
import { AboutMe } from "@/components/features/Homepage/Aboutme"
import { Project } from "@/components/features/Homepage/Project"
export default function Page() {
  return (
    <div className="bg-[#D9D9D9] dark:bg-black">
      <HeroBanner />
      <AboutMe />
      <Project />
    </div>
  )
}
