"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"

export function BlogHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
      <div className="container mx-auto px-4 py-6 flex items-center justify-between max-w-6xl">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
            <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
          </div>
          <span className="text-xl font-serif text-foreground">Thiền Blog</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/bai-viet" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Bài viết
          </Link>
          <Link href="/thuc-hanh" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Thực hành
          </Link>
          <Link href="/kien-thuc" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Kiến thức
          </Link>
          <Link href="/lien-he" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Liên hệ
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="w-9 h-9 md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Mở menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <SheetHeader className="pb-4 border-b border-border/40">
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-0 pt-4">
                <Link
                  href="/bai-viet"
                  className="text-base text-muted-foreground hover:text-foreground transition-colors px-4 py-3 rounded-md hover:bg-accent"
                  onClick={() => setOpen(false)}
                >
                  Bài viết
                </Link>
                <Link
                  href="/thuc-hanh"
                  className="text-base text-muted-foreground hover:text-foreground transition-colors px-4 py-3 rounded-md hover:bg-accent"
                  onClick={() => setOpen(false)}
                >
                  Thực hành
                </Link>
                <Link
                  href="/kien-thuc"
                  className="text-base text-muted-foreground hover:text-foreground transition-colors px-4 py-3 rounded-md hover:bg-accent"
                  onClick={() => setOpen(false)}
                >
                  Kiến thức
                </Link>
                <Link
                  href="/lien-he"
                  className="text-base text-muted-foreground hover:text-foreground transition-colors px-4 py-3 rounded-md hover:bg-accent"
                  onClick={() => setOpen(false)}
                >
                  Liên hệ
                </Link>
                <Link
                  href="/ve-chung-toi"
                  className="text-base text-muted-foreground hover:text-foreground transition-colors px-4 py-3 rounded-md hover:bg-accent"
                  onClick={() => setOpen(false)}
                >
                  Về chúng tôi
                </Link>
                <Link
                  href="/dang-ky"
                  className="text-base text-muted-foreground hover:text-foreground transition-colors px-4 py-3 rounded-md hover:bg-accent"
                  onClick={() => setOpen(false)}
                >
                  Đăng ký nhận bài
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
