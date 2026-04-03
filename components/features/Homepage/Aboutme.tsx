import { Section } from "@/components/common/Section"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
export function AboutMe() {
  return (
    <Section>
      <div className="container mx-auto flex flex-col">
        <div className="flex items-center justify-center gap-1">
          <div className="h-[6px] flex-1 bg-black dark:bg-muted-gray"></div>
          <h1 className="ml-5 flex w-fit text-lg font-extrabold md:text-xl">
            WHO AM I
          </h1>
        </div>
        <div className="container mx-auto flex flex-col items-center justify-center gap-6 py-6 md:gap-8 md:py-8 lg:flex-row">
          <div className="flex-2">
            <h1 className="mb-4 w-fit rounded-full bg-[#B4B2B2] px-4 py-2 text-base font-bold">
              HELLO, I&apos;M
            </h1>
            <div className="text-6xl font-extrabold">KLEXA</div>
            <div className="mt-3 text-sm text-muted-foreground md:text-base">
              &quot;I am someone who is passionate about creativity and
              technology, with a strong desire to become a web designer someday.
              I enjoy exploring design ideas, learning new tools, and turning
              simple concepts into visually appealing and user-friendly
              websites.&quot;
            </div>
          </div>
          <div className="relative ml-0 aspect-square max-w-sm flex-1 md:ml-4">
            <Image
              src="/picture.jpg"
              alt="my fucking face"
              fill
              className="rounded-lg object-cover"
            />
          </div>
        </div>
        <div>
          <Link
            href="/about"
            className="flex w-full items-center justify-center md:justify-start"
          >
            <Button className="h-12 w-[70%] rounded-full text-sm md:h-14 md:w-[50%] md:text-base lg:h-16 lg:w-[30%] lg:text-lg">
              Explore More
              <ArrowRight className="size-5 md:size-6 lg:size-7" />
            </Button>
          </Link>
        </div>
        <div className="mt-6 flex items-center justify-center gap-1 md:mt-8">
          <div className="h-[10px] flex-1 bg-black dark:bg-muted-gray"></div>
          <h1 className="ml-5 flex hidden w-fit text-2xl font-extrabold">
            WHO AM I
          </h1>
        </div>
      </div>
    </Section>
  )
}
