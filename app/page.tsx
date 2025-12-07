import { BlogHeader } from "@/components/blog-header"
import { BlogHero } from "@/components/blog-hero"
import { BlogPosts } from "@/components/blog-posts"
import { BlogFooter } from "@/components/blog-footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <BlogHeader />
      <BlogHero />
      <BlogPosts />
      <BlogFooter />
    </main>
  )
}
