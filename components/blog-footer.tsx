import Link from "next/link"

export function BlogFooter() {
  return (
    <footer className="border-t border-border/40 py-12 mt-24">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <span className="text-xl font-serif text-foreground">Thiền Blog</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Hành trình khám phá nội tâm và tìm lại sự bình an qua thiền định
            </p>
          </div>

          <div>
            <h3 className="font-medium mb-4 text-foreground">Khám phá</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/bai-viet" className="text-muted-foreground hover:text-foreground transition-colors">
                  Bài viết
                </Link>
              </li>
              <li>
                <Link href="/thuc-hanh" className="text-muted-foreground hover:text-foreground transition-colors">
                  Thực hành
                </Link>
              </li>
              <li>
                <Link href="/kien-thuc" className="text-muted-foreground hover:text-foreground transition-colors">
                  Kiến thức
                </Link>
              </li>
              <li>
                <Link href="/ve-chung-toi" className="text-muted-foreground hover:text-foreground transition-colors">
                  Về chúng tôi
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-medium mb-4 text-foreground">Kết nối</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/lien-he" className="text-muted-foreground hover:text-foreground transition-colors">
                  Liên hệ
                </Link>
              </li>
              <li>
                <Link href="/dang-ky" className="text-muted-foreground hover:text-foreground transition-colors">
                  Đăng ký nhận bài
                </Link>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Facebook
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/40 text-center text-sm text-muted-foreground">
          <p>© 2025 Thiền Blog. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  )
}
