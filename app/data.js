export const POSTS = [
  { id: 'p1', cat: 'Working', title: 'Những điều nhỏ tôi học được khi xây một sản phẩm', read: '8 phút đọc', body: [
    'Mỗi sản phẩm bắt đầu từ một câu hỏi rất nhỏ: điều gì đang làm phiền người dùng của mình mỗi ngày? Tôi học được rằng câu trả lời hiếm khi nằm ở tính năng lớn, mà ở những chi tiết ta dễ bỏ qua.',
    'Có những tuần tôi chỉ sửa đúng một dòng chữ, đổi đúng một khoảng cách. Nhưng chính những điều nhỏ đó lại là thứ khiến người dùng cảm thấy được lắng nghe.',
    'Xây dựng, với tôi, không phải là thêm vào cho đủ, mà là biết dừng lại đúng lúc. Sự trống trải có chủ đích cũng là một loại thiết kế.',
    'Và cuối cùng, mọi sản phẩm tốt đều là một cuộc trò chuyện dài — giữa người làm ra nó và những người sẽ sống cùng nó mỗi ngày.'] },
  { id: 'p2', cat: 'Living', title: 'Viết mỗi ngày, dù chỉ một dòng', read: '5 phút đọc', body: [
    'Tôi bắt đầu viết không phải vì có điều gì lớn lao để nói, mà vì sợ quên mất những suy nghĩ thoáng qua trong ngày.',
    'Một dòng mỗi ngày nghe có vẻ ít ỏi, nhưng sau một năm, đó là ba trăm sáu mươi lăm lần tôi dừng lại và thật sự nhìn vào chính mình.',
    'Viết là cách tôi làm chậm lại thời gian, giữ lại những điều đáng lẽ đã trôi đi.'] },
  { id: 'p3', cat: 'Designing', title: 'Khoảng lặng giữa các bản thiết kế', read: '6 phút đọc', body: [
    'Người ta thường nghĩ thiết kế là thêm vào: thêm màu, thêm hiệu ứng, thêm sự sinh động. Nhưng những bản thiết kế tôi yêu thích nhất lại là những bản biết chừa lại khoảng trống.',
    'Khoảng lặng không phải là chỗ chưa hoàn thành. Nó là nơi để mắt người xem được nghỉ, để nội dung được thở.',
    'Tôi học cách tin vào sự tối giản không phải vì nó dễ, mà vì nó đòi hỏi ta phải thật sự hiểu điều gì là quan trọng.'] },
  { id: 'p4', cat: 'Living', title: 'Gặp gỡ những người xa lạ', read: '4 phút đọc', body: [
    'Mỗi cuộc trò chuyện với một người lạ là một cánh cửa mở ra thế giới mà tôi chưa từng biết đến.',
    'Tôi tin rằng kết nối thật sự bắt đầu từ sự tò mò chân thành — không phải để lấy điều gì, mà chỉ để hiểu thêm một con người.'] },
  { id: 'p5', cat: 'Designing', title: 'Tại sao tôi thích những giao diện yên tĩnh', read: '10 phút đọc', body: [
    'Một giao diện yên tĩnh không cố gắng gây ấn tượng ngay lập tức. Nó chờ bạn đến, rồi lặng lẽ ở bên cạnh.',
    'Trong một thế giới đầy thông báo và chuyển động, sự tĩnh lặng trở thành một điều xa xỉ — và cũng là điều tôi muốn trao cho người dùng của mình.',
    'Chuyển động, nếu có, nên giống như hơi thở: nhẹ, đều, và gần như vô hình.'] }
];

export const PROJECTS = [
  { id: 'j1', name: 'Tĩnh', sub: 'Meditation app · 2024', desc: 'Một ứng dụng thiền nhỏ, tập trung vào hơi thở và sự yên lặng. Không bảng xếp hạng, không chuỗi ngày, chỉ có bạn và một khoảng lặng mỗi sáng.', gallery: ['gallery 01', 'gallery 02', 'gallery 03'] },
  { id: 'j2', name: 'Sổ', sub: 'Journaling tool · 2023', desc: 'Công cụ viết nhật ký tối giản, khuyến khích viết một dòng mỗi ngày. Giao diện lấy cảm hứng từ những cuốn sổ tay giấy mộc.', gallery: ['gallery 01', 'gallery 02', 'gallery 03'] },
  { id: 'j3', name: 'Mộc', sub: 'Furniture studio · 2023', desc: 'Bộ nhận diện và website cho một xưởng nội thất gỗ thủ công. Chậm rãi, ấm áp, và rất con người.', gallery: ['gallery 01', 'gallery 02', 'gallery 03', 'gallery 04'] },
  { id: 'j4', name: 'Ao Nhà', sub: 'Community platform · 2022', desc: 'Một nền tảng cộng đồng nhỏ cho những người thích chia sẻ câu chuyện đời thường, không thuật toán, không quảng cáo.', gallery: ['gallery 01', 'gallery 02', 'gallery 03'] },
  { id: 'j5', name: 'Giấy', sub: 'Reading app · 2022', desc: 'Ứng dụng đọc tập trung vào chữ nghĩa và sự yên tĩnh, với chế độ đọc mô phỏng cảm giác của trang giấy thật.', gallery: ['gallery 01', 'gallery 02', 'gallery 03'] }
];

export const CATS = ['Tất cả', 'Designing', 'Living', 'Working'];

export const DEFAULT_TAGLINE = "Hi, I'm Quynh Anh. I enjoy building things, writing what I learn and connecting with other people.";

export const HERO_LINES = {
  1: "I was born in the Year of the Horse—maybe that's why I enjoy running",
  2: "My element is Willow Wood",
  3: "my zodiac sign is Pisces—so it's probably no surprise that I often cry when watching k drama :)"
};
