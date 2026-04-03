import { Section } from "@/components/common/Section"

import Link from "next/link"
import Image from "next/image"
export function HeroBanner() {
  return (
    <Section>
      <div className="container mx-auto flex flex-col rounded-3xl bg-black p-6 text-white md:p-8 lg:p-12 dark:bg-[#B4B2B2] dark:text-black">
        <h1 className="mb-4 ml-3 w-fit rounded-full bg-[#B4B2B2] px-4 py-2 text-base font-bold">
          HELLO, I&apos;M
        </h1>
        <div className="flex flex-col gap-5 md:flex-row md:gap-8">
          <div className="flex-1 pl-3 md:pl-6">
            <h1 className="text-4xl font-extrabold md:text-5xl">KLEXA</h1>
            <p className="mt-2 flex-1 text-sm md:text-base">
              “I am someone who is passionate about creativity and technology,
              with a strong desire to become a web designer someday. I enjoy
              exploring design ideas, learning new tools, and turning simple
              concepts into visually appealing and user-friendly websites.
            </p>
          </div>
          <div className="flex flex-1 items-center justify-center">
            <Image
              src="/picture.jpg"
              alt="my fucking face"
              width={360}
              height={360}
              className="max-w-sm rotate-2 rounded-lg transition-all hover:rotate-0"
            />
          </div>
        </div>
        <div className="mt-4 flex gap-4 pl-3 text-base font-bold md:gap-6 md:pl-6 md:text-lg">
          <Link
            href="#"
            target="_blank"
            className="transition-all hover:scale-105"
          >
            Facebook
          </Link>
          <Link
            href="#"
            target="_blank"
            className="transition-all hover:scale-105"
          >
            Github
          </Link>
          <Link
            href="#"
            target="_blank"
            className="transition-all hover:scale-105"
          >
            Twitter
          </Link>
        </div>
      </div>
    </Section>
  )
}
