import { BlogHeader } from "@/components/blog-header"
import { BlogFooter } from "@/components/blog-footer"
import { Card } from "@/components/ui/card"
import Image from "next/image"
import { Heart, Users, BookOpen, Target } from "lucide-react"

export const metadata = {
  title: "Về chúng tôi - Thiền Blog",
  description: "Tìm hiểu về Thiền Blog và sứ mệnh của chúng tôi",
}

export default function VeChungToiPage() {
  return (
    <main className="min-h-screen">
      <BlogHeader />
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-serif mb-4 text-foreground">Về chúng tôi</h1>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Hành trình khám phá nội tâm và tìm lại sự bình an qua thiền định
            </p>
          </div>

          <div className="mb-16">
            <Card className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-3xl font-serif mb-4 text-foreground">Sứ mệnh của chúng tôi</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Thiền Blog được tạo ra với mong muốn chia sẻ kiến thức và kinh nghiệm về thiền định, chánh niệm
                    đến với mọi người. Chúng tôi tin rằng thiền định không chỉ là một thực hành tâm linh, mà còn là
                    một công cụ mạnh mẽ để cải thiện chất lượng cuộc sống.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Thông qua các bài viết, hướng dẫn thực hành và chia sẻ kinh nghiệm, chúng tôi hy vọng có thể giúp
                    bạn tìm thấy sự bình an trong tâm hồn và sống trọn vẹn hơn với hiện tại.
                  </p>
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted">
                  <Image
                    src="/meditation-cushion-in-peaceful-room.jpg"
                    alt="Thiền định"
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <Card className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-serif text-xl mb-2 text-foreground">Từ tâm</h3>
              <p className="text-sm text-muted-foreground">
                Mọi nội dung đều được tạo ra với tình yêu và sự chân thành
              </p>
            </Card>
            <Card className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-serif text-xl mb-2 text-foreground">Cộng đồng</h3>
              <p className="text-sm text-muted-foreground">
                Xây dựng một cộng đồng cùng nhau học hỏi và phát triển
              </p>
            </Card>
            <Card className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-serif text-xl mb-2 text-foreground">Kiến thức</h3>
              <p className="text-sm text-muted-foreground">
                Chia sẻ kiến thức đáng tin cậy và dễ hiểu về thiền định
              </p>
            </Card>
            <Card className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-serif text-xl mb-2 text-foreground">Mục tiêu</h3>
              <p className="text-sm text-muted-foreground">
                Giúp mọi người tìm thấy sự bình an và hạnh phúc trong cuộc sống
              </p>
            </Card>
          </div>

          <Card className="p-8 md:p-12">
            <h2 className="text-3xl font-serif mb-6 text-foreground text-center">Câu chuyện của chúng tôi</h2>
            <div className="max-w-3xl mx-auto space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Thiền Blog được thành lập từ niềm đam mê và kinh nghiệm cá nhân về thiền định. Chúng tôi nhận ra rằng
                thiền định đã thay đổi cuộc sống của mình theo cách tích cực, và muốn chia sẻ những lợi ích này đến với
                nhiều người hơn.
              </p>
              <p>
                Từ những bài viết đầu tiên về cách bắt đầu thiền định, đến những hướng dẫn chi tiết về các kỹ thuật
                khác nhau, chúng tôi luôn cố gắng tạo ra nội dung có giá trị và dễ tiếp cận.
              </p>
              <p>
                Chúng tôi tin rằng thiền định là dành cho tất cả mọi người, không phân biệt tuổi tác, giới tính, hay
                tôn giáo. Mỗi người có thể tìm thấy phương pháp phù hợp với mình và bắt đầu hành trình khám phá nội tâm.
              </p>
            </div>
          </Card>
        </div>
      </section>
      <BlogFooter />
    </main>
  )
}
