import { Button } from "@/components/ui/button"
export function Footer() {
  return (
    <footer className="flex items-center justify-center border-t px-4 py-3 shadow-md md:px-8">
      <div className="h-full w-full rounded-3xl bg-slate-100 dark:bg-slate-900">
        <div className="flex flex-1 items-center justify-center gap-2 p-6 md:p-8 lg:p-10">
          <Button className="size-10 bg-slate-300 text-lg font-extrabold text-black hover:bg-slate-400 md:size-12 md:text-xl dark:bg-slate-700 dark:text-white dark:hover:bg-slate-600">
            K
          </Button>
          <h1 className="text-center text-lg font-bold text-foreground md:text-xl">
            Klexa Gaviola.
          </h1>
        </div>
        <div className="container mx-auto flex flex-col justify-around gap-3 border-t-4 border-slate-300 py-3 text-center text-xs text-muted-foreground md:flex-row md:py-4 md:text-sm dark:border-slate-700">
          <p className="flex-1 text-start">
            &copy; {new Date().getFullYear()} My Website. All rights reserved.
          </p>
          <div className="flex flex-1 justify-center gap-6 md:justify-end md:gap-8">
            <p>Privacy Policy</p>
            <p>Terms of Service</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
