"use client"

import { BlogHeader } from "@/components/blog-header"
import { BlogFooter } from "@/components/blog-footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { useState } from "react"
import { Mail, CheckCircle, Bell } from "lucide-react"

export default function DangKyPage() {
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setIsSubmitting(false)
    setIsSubmitted(true)
    setEmail("")

    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  return (
    <main className="min-h-screen">
      <BlogHeader />
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-12 text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <Bell className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-serif mb-4 text-foreground">Đăng ký nhận bài viết</h1>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Nhận các bài viết mới nhất về thiền định và chánh niệm trực tiếp vào hộp thư của bạn
            </p>
          </div>

          <Card className="p-8 md:p-12 max-w-2xl mx-auto">
            {isSubmitted ? (
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-2xl font-serif mb-4 text-foreground">Đăng ký thành công!</h2>
                <p className="text-muted-foreground mb-6">
                  Cảm ơn bạn đã đăng ký. Chúng tôi sẽ gửi các bài viết mới nhất đến email của bạn.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsSubmitted(false)
                    setEmail("")
                  }}
                >
                  Đăng ký email khác
                </Button>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <h2 className="text-2xl font-serif mb-4 text-foreground">Nhận bài viết mới mỗi tuần</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Đăng ký để nhận các bài viết mới nhất về thiền định, chánh niệm và các hướng dẫn thực hành. Chúng
                    tôi tôn trọng quyền riêng tư của bạn và sẽ không spam.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2 text-foreground">
                      Email của bạn
                    </label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="your.email@example.com"
                          className="pl-10"
                        />
                      </div>
                      <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Đang đăng ký..." : "Đăng ký"}
                      </Button>
                    </div>
                  </div>
                </form>

                <div className="mt-8 pt-8 border-t border-border/40">
                  <h3 className="font-medium mb-4 text-foreground">Bạn sẽ nhận được:</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Bài viết mới mỗi tuần về thiền định và chánh niệm</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Hướng dẫn thực hành chi tiết và dễ hiểu</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Mẹo và kỹ thuật để cải thiện thực hành thiền định</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Câu chuyện và chia sẻ từ cộng đồng</span>
                    </li>
                  </ul>
                </div>
              </>
            )}
          </Card>
        </div>
      </section>
      <BlogFooter />
    </main>
  )
}
