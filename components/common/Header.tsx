"use client"

import { Button } from "@/components/ui/button"
import { NavList } from "@/constant/navBar"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { Menu } from "lucide-react"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { ModeToggle } from "@/components/common/ModeToggle"
export function Header() {
  const currentPath = usePathname()
  return (
    <div className="fixed left-0 z-50 flex h-20 w-full items-center justify-between border-b-2 bg-white/40 px-3 shadow-md/10 backdrop-blur-lg md:px-5 dark:text-black">
      <div className="flex h-2/3 items-center gap-2 rounded-full bg-[#D9D9D9] px-6 py-2 md:px-8">
        <Link
          href="/"
          className="flex cursor-pointer items-center justify-center gap-2"
        >
          <Button className="size-9 cursor-pointer text-lg font-extrabold md:size-10 md:text-xl dark:bg-black dark:text-white">
            K
          </Button>
          <h1 className="h-full rounded-full text-center text-lg font-bold md:text-xl">
            Klexa.
          </h1>
        </Link>
      </div>
      <div className="dark:muted-card flex hidden h-2/3 items-center justify-center gap-3 rounded-full bg-[#E3E3E3] px-4 text-center text-sm font-bold shadow-md/30 md:gap-5 md:text-base lg:flex">
        {NavList.map(({ icon: Icon, ...nav }, index) =>
          currentPath === nav.path ? (
            <div
              key={index}
              className="flex h-2/3 items-center gap-1 rounded-full bg-white px-3"
            >
              <Link href={nav.path} className="flex items-center gap-x-1">
                <Icon />
                {nav.name}
              </Link>
            </div>
          ) : (
            <div
              key={index}
              className="flex h-2/3 items-center gap-1 rounded-full px-3"
            >
              <Link href={nav.path} className="flex items-center gap-x-1">
                <Icon />
                {nav.name}
              </Link>
            </div>
          )
        )}
      </div>
      <div className="flex items-center justify-center gap-3 rounded-full bg-[#E3E3E3] p-2 px-3 text-xs font-bold md:text-sm">
        Available for Hire!
        <ModeToggle />
      </div>
      <div className="ml-8 lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Menu size={28} />
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>MY PORTFOLIO</SheetTitle>
              <SheetDescription>This action cannot be undone.</SheetDescription>
              <div className="text-md mt-5 flex flex-col gap-5 text-center">
                {NavList.map((nav, index) => (
                  <Link href={nav.path} key={index}>
                    <SheetClose>{nav.name}</SheetClose>
                  </Link>
                ))}
              </div>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  )
}
