import { BlogHeader } from "@/components/blog-header"
import { BlogFooter } from "@/components/blog-footer"
import { getPostById, getAllPosts } from "@/lib/posts"
import { Card } from "@/components/ui/card"
import { ShareButtons } from "@/components/share-buttons"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Clock, User } from "lucide-react"

type Props = {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((post) => ({
    id: post.id.toString(),
  }))
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params
  const post = getPostById(Number(id))

  if (!post) {
    return {
      title: "Không tìm thấy bài viết - Thiền Blog",
    }
  }

  const url = `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/bai-viet/${id}`
  const imageUrl = post.image ? `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}${post.image}` : `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/meditation-cushion-in-peaceful-room.jpg`

  return {
    title: `${post.title} - Thiền Blog`,
    description: post.excerpt,
    keywords: [post.category, "thiền định", "chánh niệm"],
    authors: [{ name: post.author || "Thiền Blog" }],
    openGraph: {
      type: "article",
      locale: "vi_VN",
      url,
      siteName: "Thiền Blog",
      title: post.title,
      description: post.excerpt,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      publishedTime: post.date,
      authors: [post.author || "Thiền Blog"],
      section: post.category,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [imageUrl],
    },
  }
}

export default async function PostDetailPage({ params }: Props) {
  const { id } = await params
  const post = getPostById(Number(id))

  if (!post) {
    notFound()
  }

  // Chuyển đổi markdown content thành HTML (đơn giản hóa)
  const formatContent = (content: string) => {
    const lines = content.split("\n")
    let inList = false
    let result = ""

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i]
      const trimmedLine = line.trim()

      // Headers
      if (trimmedLine.startsWith("# ")) {
        if (inList) {
          result += "</ul>"
          inList = false
        }
        result += `<h1 class="text-4xl font-serif mb-6 mt-8 text-foreground first:mt-0">${trimmedLine.substring(2)}</h1>`
        continue
      }
      if (trimmedLine.startsWith("## ")) {
        if (inList) {
          result += "</ul>"
          inList = false
        }
        result += `<h2 class="text-3xl font-serif mb-4 mt-6 text-foreground first:mt-0">${trimmedLine.substring(3)}</h2>`
        continue
      }
      if (trimmedLine.startsWith("### ")) {
        if (inList) {
          result += "</ul>"
          inList = false
        }
        result += `<h3 class="text-2xl font-serif mb-3 mt-5 text-foreground first:mt-0">${trimmedLine.substring(4)}</h3>`
        continue
      }

      // Lists
      if (trimmedLine.startsWith("- ")) {
        if (!inList) {
          result += '<ul class="list-disc list-inside space-y-2 mb-4 text-muted-foreground">'
          inList = true
        }
        let listContent = trimmedLine.substring(2)
        // Process bold in list items
        listContent = listContent.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')
        result += `<li class="ml-4">${listContent}</li>`
        continue
      }

      // Close list if we're not in a list item anymore
      if (inList && trimmedLine !== "") {
        result += "</ul>"
        inList = false
      }

      // Empty lines
      if (trimmedLine === "") {
        if (!inList) {
          result += "<br />"
        }
        continue
      }

      // Regular paragraphs
      let paragraphContent = trimmedLine
      // Process bold
      paragraphContent = paragraphContent.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')
      result += `<p class="mb-4 text-muted-foreground leading-relaxed">${paragraphContent}</p>`
    }

    // Close any open list
    if (inList) {
      result += "</ul>"
    }

    return result
  }

  return (
    <main className="min-h-screen">
      <BlogHeader />
      <article className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link
            href="/bai-viet"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Quay lại danh sách bài viết</span>
          </Link>

          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-sm font-medium text-primary px-3 py-1 bg-primary/10 rounded-full">
                {post.category}
              </span>
              <span className="text-sm text-muted-foreground">{post.date}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif mb-6 text-foreground leading-tight">{post.title}</h1>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{post.excerpt}</p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              {post.author && (
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>{post.author}</span>
                </div>
              )}
              {post.readTime && (
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{post.readTime} phút đọc</span>
                </div>
              )}
            </div>
          </div>

          <div className="relative aspect-[16/9] overflow-hidden rounded-lg mb-12 bg-muted">
            <Image
              src={post.image || "/placeholder.svg"}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 896px"
              className="object-cover"
            />
          </div>

          <div
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: formatContent(post.content) }}
          />

          {/* Share Buttons */}
          <div className="mt-12 pt-8 border-t border-border/40">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-medium mb-3 text-foreground">Chia sẻ bài viết</h3>
                <ShareButtons 
                  title={post.title}
                  url={`${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/bai-viet/${post.id}`}
                />
              </div>
              <Link
                href="/bai-viet"
                className="inline-flex items-center gap-2 text-primary hover:underline"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Xem thêm bài viết khác</span>
              </Link>
            </div>
          </div>

          {/* Related Posts */}
          {(() => {
            const relatedPosts = getAllPosts()
              .filter((p) => p.id !== post.id && p.category === post.category)
              .slice(0, 3)

            if (relatedPosts.length === 0) return null

            return (
              <div className="mt-12 pt-8 border-t border-border/40">
                <h3 className="text-2xl font-serif mb-6 text-foreground">Bài viết liên quan</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  {relatedPosts.map((relatedPost) => (
                    <Link key={relatedPost.id} href={`/bai-viet/${relatedPost.id}`}>
                      <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 group border-border/50">
                        <div className="relative aspect-[3/2] overflow-hidden bg-muted">
                          <Image
                            src={relatedPost.image || "/placeholder.svg"}
                            alt={relatedPost.title}
                            fill
                            loading="lazy"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs font-medium text-primary px-2 py-1 bg-primary/10 rounded-full">
                              {relatedPost.category}
                            </span>
                            <span className="text-xs text-muted-foreground">{relatedPost.date}</span>
                          </div>
                          <h4 className="text-base font-serif mb-2 text-foreground group-hover:text-primary transition-colors text-balance">
                            {relatedPost.title}
                          </h4>
                          <p className="text-xs text-muted-foreground leading-relaxed text-pretty line-clamp-2">
                            {relatedPost.excerpt}
                          </p>
                        </div>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            )
          })()}
        </div>
      </article>
      <BlogFooter />
    </main>
  )
}
