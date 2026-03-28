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
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
export function Header() {
  const currentPath = usePathname()
  return (
    <div className="sticky left-0 z-50 flex h-25 items-center justify-between border-b-2 px-5 py-1 shadow-md/10">
      <div className="flex items-center gap-2">
        <Button className="size-12 text-2xl font-extrabold">K</Button>
        <h1 className="text-center text-2xl font-bold">Klexa.</h1>
      </div>
      <div className="dark:muted-card flex hidden h-2/3 items-center justify-center gap-5 rounded-full bg-[#E3E3E3] px-5 text-center text-lg font-bold shadow-md/30 lg:flex">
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
      <div className="text-md rounded-full bg-[#E3E3E3] p-2 px-3">
        Available for Hire!
      </div>
      <div className="ml-20 lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Menu size={35} />
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Are you absolutely sure?</SheetTitle>
              <SheetDescription>This action cannot be undone.</SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  )
}
