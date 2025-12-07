import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { getAllPosts } from "@/lib/posts"
import { ArrowRight } from "lucide-react"

export function BlogPosts() {
  const posts = getAllPosts().slice(0, 6) // Hiển thị 6 bài viết mới nhất
  const allPosts = getAllPosts()

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-serif mb-4 text-foreground">Bài viết mới nhất</h2>
          <p className="text-muted-foreground leading-relaxed">Khám phá những bài viết về thiền định và chánh niệm</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Link key={post.id} href={`/bai-viet/${post.id}`}>
              <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 group border-border/50">
                <div className="relative aspect-[3/2] overflow-hidden bg-muted">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-medium text-primary px-2 py-1 bg-primary/10 rounded-full">
                      {post.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{post.date}</span>
                  </div>
                  <h3 className="text-xl font-serif mb-2 text-foreground group-hover:text-primary transition-colors text-balance">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed text-pretty">{post.excerpt}</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Link
            href="/bai-viet"
            className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
          >
            Xem tất cả bài viết
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {allPosts.length > 6 && (
          <div className="mt-12 text-center">
            <Link href="/bai-viet">
              <Button variant="outline" size="lg" className="gap-2">
                Xem tất cả bài viết
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
