export type Post = {
  id: number
  title: string
  excerpt: string
  content: string
  image: string
  category: "Thực hành" | "Kiến thức"
  date: string
  author?: string
  readTime?: number
}

export const posts: Post[] = [
  {
    id: 1,
    title: "Thiền và hơi thở",
    excerpt: "Khám phá cách thực hành thiền qua hơi thở, phương pháp cổ xưa giúp tâm trí thư giãn và tập trung",
    content: `
# Thiền và hơi thở

Hơi thở là cầu nối giữa cơ thể và tâm trí, là công cụ mạnh mẽ nhất trong thực hành thiền định. Khi chúng ta tập trung vào hơi thở, chúng ta đang sống trong khoảnh khắc hiện tại, buông bỏ những lo lắng về quá khứ và tương lai.

## Tại sao hơi thở quan trọng?

Hơi thở là điều duy nhất luôn hiện diện với chúng ta. Dù chúng ta ở đâu, làm gì, hơi thở vẫn luôn ở đó. Khi chúng ta chú ý đến hơi thở, chúng ta đang kết nối với hiện tại một cách sâu sắc.

## Cách thực hành

### Bước 1: Tìm một nơi yên tĩnh
Chọn một nơi bạn cảm thấy thoải mái và không bị quấy rầy. Có thể là một góc trong phòng, một chiếc gối thiền, hoặc một không gian ngoài trời.

### Bước 2: Ngồi thoải mái
Ngồi với lưng thẳng nhưng không cứng nhắc. Bạn có thể ngồi trên gối, trên ghế, hoặc trên sàn nhà. Điều quan trọng là bạn cảm thấy thoải mái.

### Bước 3: Nhắm mắt nhẹ nhàng
Nhắm mắt lại hoặc để mắt nhìn xuống một điểm trước mặt. Điều này giúp bạn tập trung vào bên trong.

### Bước 4: Quan sát hơi thở
Bắt đầu chú ý đến hơi thở của bạn. Không cần thay đổi cách thở, chỉ cần quan sát. Cảm nhận không khí đi vào và đi ra khỏi mũi.

### Bước 5: Đếm hơi thở (tùy chọn)
Nếu tâm trí bạn quá bận rộn, hãy thử đếm hơi thở. Đếm từ 1 đến 10, sau đó bắt đầu lại. Nếu bạn quên đếm, chỉ cần bắt đầu lại từ 1.

## Lợi ích của thiền hơi thở

- **Giảm căng thẳng**: Hơi thở sâu giúp kích hoạt hệ thần kinh phó giao cảm, giúp cơ thể thư giãn
- **Cải thiện tập trung**: Tập trung vào hơi thở giúp rèn luyện khả năng tập trung
- **Tăng nhận thức**: Bạn trở nên nhận thức rõ hơn về cơ thể và tâm trí của mình
- **Cải thiện giấc ngủ**: Thực hành thiền hơi thở trước khi ngủ giúp bạn ngủ ngon hơn

## Kết luận

Thiền hơi thở là một thực hành đơn giản nhưng mạnh mẽ. Bắt đầu với 5 phút mỗi ngày và dần dần tăng thời gian. Hãy kiên nhẫn với bản thân và nhớ rằng mỗi khoảnh khắc bạn quay lại với hơi thở là một khoảnh khắc thành công.
    `,
    image: "/person-meditating-peacefully-by-water.jpg",
    category: "Thực hành",
    date: "15/03/2024",
    author: "Thiền Blog",
    readTime: 5,
  },
  {
    id: 2,
    title: "Chánh niệm trong cuộc sống",
    excerpt: "Áp dụng chánh niệm vào những khoảnh khắc hàng ngày để sống trọn vẹn hơn với hiện tại",
    content: `
# Chánh niệm trong cuộc sống

Chánh niệm không chỉ là một thực hành trên gối thiền, mà là một cách sống. Đó là khả năng có mặt hoàn toàn trong từng khoảnh khắc, dù đó là khi bạn đang rửa bát, đi bộ, hay làm việc.

## Chánh niệm là gì?

Chánh niệm là sự chú ý có ý thức đến khoảnh khắc hiện tại, không phán xét. Đó là việc nhận biết những gì đang xảy ra ngay bây giờ, cả bên trong và bên ngoài bạn.

## Áp dụng chánh niệm vào cuộc sống hàng ngày

### Khi thức dậy
Thay vì nhảy ngay ra khỏi giường, hãy dành một vài phút để cảm nhận cơ thể, hơi thở, và không gian xung quanh bạn.

### Khi ăn
Ăn chậm lại và thực sự nếm thức ăn. Chú ý đến kết cấu, hương vị, và cảm giác khi nhai.

### Khi đi bộ
Thay vì suy nghĩ về nơi bạn đang đi, hãy chú ý đến từng bước chân. Cảm nhận mặt đất dưới chân bạn.

### Khi làm việc
Tập trung hoàn toàn vào một nhiệm vụ tại một thời điểm. Khi tâm trí bạn đi lang thang, nhẹ nhàng đưa nó trở lại.

### Khi giao tiếp
Lắng nghe thực sự khi người khác nói. Đừng chỉ chờ đợi đến lượt bạn nói, mà hãy thực sự nghe và hiểu.

## Lợi ích của chánh niệm

- **Giảm lo âu**: Khi bạn tập trung vào hiện tại, bạn không còn lo lắng về tương lai
- **Cải thiện mối quan hệ**: Khi bạn thực sự có mặt, các mối quan hệ của bạn trở nên sâu sắc hơn
- **Tăng năng suất**: Tập trung vào một việc tại một thời điểm giúp bạn làm việc hiệu quả hơn
- **Tăng hạnh phúc**: Sống trong hiện tại giúp bạn đánh giá cao những khoảnh khắc nhỏ bé

## Thực hành chánh niệm

Bắt đầu với những hoạt động đơn giản:
- Rửa bát một cách có ý thức
- Uống trà mà không làm gì khác
- Đi bộ mà không nghe nhạc hoặc điện thoại
- Tắm một cách chậm rãi và có ý thức

## Kết luận

Chánh niệm không phải là thêm một việc vào danh sách việc cần làm của bạn. Đó là cách bạn làm mọi việc. Bắt đầu với một hoạt động mỗi ngày và dần dần mở rộng ra.
    `,
    image: "/zen-garden-with-stones-and-sand.jpg",
    category: "Kiến thức",
    date: "12/03/2024",
    author: "Thiền Blog",
    readTime: 6,
  },
  {
    id: 3,
    title: "Thiền hành trong rừng",
    excerpt: "Thực hành thiền hành giữa thiên nhiên, mỗi bước chân là một phép màu của sự sống",
    content: `
# Thiền hành trong rừng

Thiền hành là một hình thức thiền định trong đó bạn thực hành chánh niệm khi đang di chuyển. Khi kết hợp với thiên nhiên, đặc biệt là trong rừng, thực hành này trở nên đặc biệt mạnh mẽ.

## Tại sao thiền hành trong rừng?

Rừng cung cấp một môi trường tự nhiên để thực hành chánh niệm. Âm thanh của lá cây xào xạc, mùi hương của đất và cây cối, và cảm giác của không khí trong lành - tất cả đều giúp bạn kết nối với hiện tại.

## Cách thực hành thiền hành

### Bước 1: Chọn một con đường
Tìm một con đường trong rừng hoặc công viên. Nó không cần phải dài, chỉ cần đủ để bạn đi bộ một cách chậm rãi.

### Bước 2: Bắt đầu đi bộ chậm
Đi bộ chậm hơn bình thường. Mỗi bước chân là một cơ hội để có mặt hoàn toàn.

### Bước 3: Chú ý đến từng bước
Cảm nhận chân bạn nâng lên, di chuyển qua không gian, và đặt xuống đất. Chú ý đến từng giai đoạn của bước chân.

### Bước 4: Đồng bộ với hơi thở
Kết hợp hơi thở với bước chân. Ví dụ, thở vào trong 3 bước, thở ra trong 3 bước.

### Bước 5: Quan sát xung quanh
Khi tâm trí bạn ổn định, hãy mở rộng nhận thức ra xung quanh. Quan sát cây cối, chim chóc, và không gian xung quanh bạn.

## Lợi ích của thiền hành

- **Kết nối với thiên nhiên**: Giúp bạn cảm thấy gần gũi hơn với thế giới tự nhiên
- **Cải thiện sức khỏe**: Đi bộ là một hình thức tập thể dục nhẹ nhàng
- **Giảm căng thẳng**: Thiên nhiên có tác dụng làm dịu tự nhiên
- **Tăng năng lượng**: Đi bộ ngoài trời giúp tăng mức năng lượng

## Mẹo thực hành

- Đi bộ một mình để có thể tập trung hoàn toàn
- Tắt điện thoại hoặc để ở chế độ máy bay
- Mặc quần áo thoải mái và giày phù hợp
- Bắt đầu với 10-15 phút và tăng dần thời gian

## Kết luận

Thiền hành trong rừng là một cách tuyệt vời để kết hợp thiền định với hoạt động thể chất và kết nối với thiên nhiên. Hãy thử và cảm nhận sự khác biệt.
    `,
    image: "/sunlit-forest-path.png",
    category: "Thực hành",
    date: "08/03/2024",
    author: "Thiền Blog",
    readTime: 5,
  },
  {
    id: 4,
    title: "Buông bỏ và chấp nhận",
    excerpt: "Học cách buông bỏ những gì không thể kiểm soát và chấp nhận những gì đang diễn ra",
    content: `
# Buông bỏ và chấp nhận

Một trong những bài học quan trọng nhất trong thiền định là học cách buông bỏ. Buông bỏ không có nghĩa là từ bỏ, mà là chấp nhận những gì đang là và không cố gắng kiểm soát những gì nằm ngoài tầm kiểm soát của chúng ta.

## Buông bỏ là gì?

Buông bỏ là nghệ thuật chấp nhận hiện tại như nó đang là, không cố gắng thay đổi hoặc kiểm soát nó. Đó là việc nhận ra rằng đau khổ thường đến từ việc chúng ta muốn mọi thứ khác đi.

## Tại sao buông bỏ lại khó?

Chúng ta thường bám víu vào:
- Quá khứ: Những kỷ niệm, hối tiếc, hoặc tổn thương
- Tương lai: Lo lắng, kỳ vọng, hoặc kế hoạch
- Ý kiến: Những quan điểm cứng nhắc về cách mọi thứ nên là
- Cảm xúc: Sự bám víu vào cảm xúc dễ chịu hoặc tránh né cảm xúc khó chịu

## Cách thực hành buông bỏ

### 1. Nhận biết sự bám víu
Bước đầu tiên là nhận ra khi nào bạn đang bám víu. Điều này có thể là một suy nghĩ, cảm xúc, hoặc tình huống.

### 2. Quan sát không phán xét
Thay vì cố gắng thay đổi hoặc tránh né, hãy quan sát nó một cách tò mò và không phán xét.

### 3. Hít thở
Hít thở sâu và nhận ra rằng bạn không cần phải làm gì với nó. Chỉ cần để nó ở đó.

### 4. Buông bỏ
Nhẹ nhàng buông bỏ sự bám víu. Hãy tưởng tượng bạn đang mở bàn tay và để nó trôi đi.

### 5. Quay lại hiện tại
Quay lại với hơi thở và khoảnh khắc hiện tại.

## Chấp nhận không có nghĩa là từ bỏ

Chấp nhận không có nghĩa là bạn không thể thay đổi mọi thứ. Nó có nghĩa là bạn chấp nhận hiện tại trước, sau đó mới quyết định hành động (nếu cần).

## Lợi ích của buông bỏ

- **Giảm đau khổ**: Khi bạn không còn chống lại hiện tại, đau khổ giảm đi
- **Tăng tự do**: Bạn không còn bị ràng buộc bởi quá khứ hoặc tương lai
- **Tăng hạnh phúc**: Bạn có thể tận hưởng hiện tại một cách trọn vẹn
- **Tăng sự linh hoạt**: Bạn có thể thích ứng tốt hơn với những thay đổi

## Thực hành hàng ngày

- Khi bạn cảm thấy căng thẳng, hãy dừng lại và hít thở
- Nhận ra những gì bạn đang cố gắng kiểm soát
- Thực hành chấp nhận những gì đang là
- Nhắc nhở bản thân rằng bạn không thể kiểm soát mọi thứ

## Kết luận

Buông bỏ là một kỹ năng cần thực hành. Bắt đầu với những điều nhỏ và dần dần áp dụng vào những tình huống lớn hơn. Hãy nhớ rằng buông bỏ là một hành trình, không phải là đích đến.
    `,
    image: "/lotus-flower-floating-on-calm-water.jpg",
    category: "Kiến thức",
    date: "05/03/2024",
    author: "Thiền Blog",
    readTime: 7,
  },
  {
    id: 5,
    title: "Thiền tọa: Tìm yên lặng",
    excerpt: "Hướng dẫn chi tiết về tư thế ngồi thiền, cách giữ lưng thẳng và thư giãn cơ thể",
    content: `
# Thiền tọa: Tìm yên lặng

Thiền tọa, hay ngồi thiền, là hình thức thiền định cổ điển nhất. Tư thế ngồi đúng không chỉ giúp bạn ngồi lâu hơn mà còn tạo điều kiện cho tâm trí trở nên yên tĩnh và tập trung.

## Tại sao tư thế quan trọng?

Tư thế ngồi ảnh hưởng trực tiếp đến tâm trí. Khi cơ thể thẳng và ổn định, tâm trí cũng trở nên ổn định hơn. Khi cơ thể thư giãn, tâm trí cũng thư giãn.

## Các tư thế ngồi thiền

### Tư thế ngồi trên gối (Seiza)
Ngồi trên một chiếc gối thiền (zafu) với đầu gối chạm sàn. Đây là tư thế phổ biến và thoải mái cho người mới bắt đầu.

### Tư thế bán già (Half Lotus)
Đặt một chân lên đùi chân kia. Chân còn lại đặt dưới đùi kia. Đây là tư thế trung gian trước khi thực hành tư thế kiết già.

### Tư thế kiết già (Full Lotus)
Đặt cả hai chân lên đùi đối diện. Đây là tư thế ổn định nhất nhưng cần sự linh hoạt.

### Ngồi trên ghế
Nếu bạn không thể ngồi trên sàn, bạn có thể ngồi trên ghế. Điều quan trọng là giữ lưng thẳng và chân đặt phẳng trên sàn.

## Hướng dẫn tư thế đúng

### 1. Lưng thẳng
Giữ lưng thẳng nhưng không cứng nhắc. Hãy tưởng tượng một sợi dây kéo bạn lên từ đỉnh đầu.

### 2. Vai thư giãn
Thả lỏng vai, không nâng chúng lên. Để chúng rơi tự nhiên.

### 3. Cằm hơi thu vào
Cằm hơi thu vào một chút, không quá nhiều. Điều này giúp giữ cổ thẳng.

### 4. Tay đặt thoải mái
Đặt tay trên đùi hoặc trong lòng. Bạn có thể đặt tay này lên tay kia, lòng bàn tay hướng lên.

### 5. Mắt nhắm hoặc mở nhẹ
Bạn có thể nhắm mắt hoặc để mắt mở nhẹ, nhìn xuống một điểm trước mặt.

## Mẹo cho người mới bắt đầu

- Bắt đầu với 5-10 phút và tăng dần
- Sử dụng gối thiền để hỗ trợ
- Đừng lo lắng về việc ngồi "đúng" - điều quan trọng là sự thoải mái
- Nếu bạn cảm thấy đau, hãy điều chỉnh tư thế
- Thực hành đều đặn sẽ giúp bạn ngồi lâu hơn

## Xử lý khó chịu

Khi bạn cảm thấy khó chịu:
1. Nhận biết cảm giác
2. Quan sát nó một cách tò mò
3. Hít thở vào cảm giác
4. Nếu quá đau, hãy điều chỉnh tư thế

## Lợi ích của thiền tọa

- **Tăng sự ổn định**: Tư thế ngồi giúp tâm trí ổn định
- **Cải thiện tư thế**: Thực hành thường xuyên giúp cải thiện tư thế hàng ngày
- **Tăng sự tập trung**: Tư thế ổn định giúp tăng khả năng tập trung
- **Giảm căng thẳng**: Ngồi yên lặng giúp giảm căng thẳng

## Kết luận

Tư thế ngồi thiền là nền tảng của thực hành thiền định. Hãy kiên nhẫn với bản thân và nhớ rằng mỗi người có cơ thể khác nhau. Tìm tư thế phù hợp với bạn và thực hành đều đặn.
    `,
    image: "/meditation-cushion-in-peaceful-room.jpg",
    category: "Thực hành",
    date: "01/03/2024",
    author: "Thiền Blog",
    readTime: 6,
  },
  {
    id: 6,
    title: "Tâm từ bi trong thiền",
    excerpt: "Phát triển lòng từ bi đối với bản thân và người khác qua thiền định",
    content: `
# Tâm từ bi trong thiền

Từ bi (loving-kindness) là một trong những thực hành quan trọng nhất trong thiền định. Đó là khả năng yêu thương và quan tâm đến bản thân và người khác một cách vô điều kiện.

## Từ bi là gì?

Từ bi là mong muốn tất cả chúng sinh được hạnh phúc và thoát khỏi đau khổ. Đó không phải là cảm xúc ích kỷ hay tình cảm lãng mạn, mà là một thái độ căn bản của sự quan tâm và lòng tốt.

## Tại sao từ bi quan trọng?

Khi chúng ta phát triển lòng từ bi:
- Chúng ta trở nên tử tế hơn với chính mình
- Chúng ta trở nên tử tế hơn với người khác
- Chúng ta giảm bớt sự phán xét và chỉ trích
- Chúng ta cảm thấy kết nối hơn với thế giới

## Thực hành thiền từ bi

### Bước 1: Bắt đầu với chính mình
Ngồi thoải mái và nhắm mắt. Hãy tưởng tượng bạn đang ở trong một không gian an toàn và yên bình.

Lặp lại những câu sau trong tâm:
- "Mong tôi được hạnh phúc"
- "Mong tôi được an toàn"
- "Mong tôi được khỏe mạnh"
- "Mong tôi sống với sự dễ dàng"

### Bước 2: Mở rộng đến người thân
Nghĩ về một người bạn thân hoặc người thân yêu. Gửi những lời chúc tương tự đến họ.

### Bước 3: Mở rộng đến người trung tính
Nghĩ về một người bạn không có cảm xúc đặc biệt - có thể là một người bạn gặp hàng ngày nhưng không biết rõ. Gửi lòng từ bi đến họ.

### Bước 4: Mở rộng đến người khó
Nghĩ về một người bạn gặp khó khăn trong việc yêu thương. Nhận ra rằng họ cũng muốn hạnh phúc, giống như bạn. Gửi lòng từ bi đến họ.

### Bước 5: Mở rộng đến tất cả chúng sinh
Cuối cùng, mở rộng lòng từ bi đến tất cả chúng sinh, ở khắp mọi nơi.

## Xử lý khó khăn

Khi bạn gặp khó khăn trong việc gửi lòng từ bi:
- Hãy nhẹ nhàng với chính mình
- Bắt đầu lại với chính mình
- Nhận ra rằng đây là một thực hành, không phải là một bài kiểm tra
- Kiên nhẫn và tiếp tục thực hành

## Lợi ích của thiền từ bi

- **Tăng lòng tự trắc ẩn**: Bạn trở nên tử tế hơn với chính mình
- **Cải thiện mối quan hệ**: Bạn trở nên hiểu biết và thông cảm hơn
- **Giảm sự tức giận**: Lòng từ bi giúp giảm sự tức giận và oán giận
- **Tăng hạnh phúc**: Nghiên cứu cho thấy thiền từ bi làm tăng cảm giác hạnh phúc

## Thực hành hàng ngày

- Dành 10-15 phút mỗi ngày cho thiền từ bi
- Bắt đầu với chính mình trước
- Mở rộng dần dần đến người khác
- Nhớ rằng đây là một thực hành, không phải là một mục tiêu

## Kết luận

Thiền từ bi là một thực hành mạnh mẽ có thể thay đổi cách bạn nhìn nhận bản thân và thế giới. Hãy bắt đầu với chính mình và mở rộng dần dần. Mỗi khoảnh khắc bạn thực hành là một khoảnh khắc bạn đang tạo ra sự khác biệt.
    `,
    image: "/hands-in-meditation-mudra-with-soft-light.jpg",
    category: "Kiến thức",
    date: "28/02/2024",
    author: "Thiền Blog",
    readTime: 7,
  },
]

export function getPostById(id: number): Post | undefined {
  return posts.find((post) => post.id === id)
}

export function getPostsByCategory(category: "Thực hành" | "Kiến thức"): Post[] {
  return posts.filter((post) => post.category === category)
}

export function getAllPosts(): Post[] {
  return posts
}
