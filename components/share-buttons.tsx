"use client"

import { Button } from "@/components/ui/button"
import { Facebook, Twitter, Link2 } from "lucide-react"
import { toast } from "sonner"

type ShareButtonsProps = {
  title: string
  url: string
}

export function ShareButtons({ title, url }: ShareButtonsProps) {
  const handleShare = (platform: "facebook" | "twitter" | "copy") => {
    if (typeof window === "undefined") return

    switch (platform) {
      case "facebook":
        window.open(
          `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
          "_blank"
        )
        break
      case "twitter":
        window.open(
          `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
          "_blank"
        )
        break
      case "copy":
        navigator.clipboard.writeText(url)
        toast.success("Đã sao chép link!")
        break
    }
  }

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleShare("facebook")}
        className="gap-2"
      >
        <Facebook className="w-4 h-4" />
        Facebook
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleShare("twitter")}
        className="gap-2"
      >
        <Twitter className="w-4 h-4" />
        Twitter
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => handleShare("copy")}
        className="gap-2"
      >
        <Link2 className="w-4 h-4" />
        Sao chép link
      </Button>
    </div>
  )
}

