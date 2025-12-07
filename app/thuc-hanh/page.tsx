import { BlogHeader } from "@/components/blog-header"
import { BlogFooter } from "@/components/blog-footer"
import { Card } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"
import { getPostsByCategory } from "@/lib/posts"

export const metadata = {
  title: "Thực hành - Thiền Blog",
  description: "Các bài viết về thực hành thiền định và chánh niệm",
}

export default function ThucHanhPage() {
  const posts = getPostsByCategory("Thực hành")

  return (
    <main className="min-h-screen">
      <BlogHeader />
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-serif mb-4 text-foreground">Thực hành</h1>
            <p className="text-muted-foreground leading-relaxed">
              Khám phá các phương pháp thực hành thiền định và chánh niệm để áp dụng vào cuộc sống hàng ngày
            </p>
          </div>

          {posts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Chưa có bài viết nào trong danh mục này.</p>
            </div>
          ) : (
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
          )}
        </div>
      </section>
      <BlogFooter />
    </main>
  )
}
