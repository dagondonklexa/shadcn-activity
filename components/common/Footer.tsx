import { Button } from "@/components/ui/button"
export function Footer() {
  return (
    <footer className="border-t">
      <div>
        <div className="flex items-center gap-2">
          <Button className="size-12 text-2xl font-extrabold">K</Button>
          <h1 className="text-center text-2xl font-bold">Klexa.</h1>
        </div>
        <div className="container mx-auto py-4 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} My Website. All rights reserved.
        </div>
      </div>
      <div className="border-t-2 border-gray-700"></div>
    </footer>
  )
}
