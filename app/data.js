// Real posts, published on Substack. Rows on the Writing page open the post there.
export const POSTS = [
  { id: 'onboarding-flow', title: '[Product sense 101] Onboarding flow', sub: 'Một con dân Claude Pro di cư sang ChatGPT Plus', date: '29/10/2026', read: '4 phút đọc', url: 'https://qunhanhnguynth.substack.com/p/product-sense-101-onboarding-flow' },
  { id: 'parallel-prototype', title: 'Con bò và Parallel Prototype', sub: 'Hôm nay tôi sẽ kể câu chuyện về một con bò', date: '11/10/2026', read: '6 phút đọc', url: 'https://qunhanhnguynth.substack.com/p/con-bo-va-parallel-prototype' }
];

export const PROJECTS = [
  { id: 'j1', name: 'Tĩnh', sub: 'Meditation app · 2024', desc: 'Một ứng dụng thiền nhỏ, tập trung vào hơi thở và sự yên lặng. Không bảng xếp hạng, không chuỗi ngày, chỉ có bạn và một khoảng lặng mỗi sáng.', gallery: ['gallery 01', 'gallery 02', 'gallery 03'] },
  { id: 'j2', name: 'Sổ', sub: 'Journaling tool · 2023', desc: 'Công cụ viết nhật ký tối giản, khuyến khích viết một dòng mỗi ngày. Giao diện lấy cảm hứng từ những cuốn sổ tay giấy mộc.', gallery: ['gallery 01', 'gallery 02', 'gallery 03'] },
  { id: 'j3', name: 'Mộc', sub: 'Furniture studio · 2023', desc: 'Bộ nhận diện và website cho một xưởng nội thất gỗ thủ công. Chậm rãi, ấm áp, và rất con người.', gallery: ['gallery 01', 'gallery 02', 'gallery 03', 'gallery 04'] },
  { id: 'j4', name: 'Ao Nhà', sub: 'Community platform · 2022', desc: 'Một nền tảng cộng đồng nhỏ cho những người thích chia sẻ câu chuyện đời thường, không thuật toán, không quảng cáo.', gallery: ['gallery 01', 'gallery 02', 'gallery 03'] },
  { id: 'j5', name: 'Giấy', sub: 'Reading app · 2022', desc: 'Ứng dụng đọc tập trung vào chữ nghĩa và sự yên tĩnh, với chế độ đọc mô phỏng cảm giác của trang giấy thật.', gallery: ['gallery 01', 'gallery 02', 'gallery 03'] }
];

export const EMAIL = 'quynhanh2202ib@gmail.com';
export const GITHUB = 'https://github.com/quynhanh-creator';
export const LINKEDIN = 'https://www.linkedin.com/in/nguyenquynhanh22/';

// Project thumbnail/cover colours, in PROJECTS order (background, text).
export const PROJECT_COLORS = [['#6B65F5', '#FFFFFF'], ['#73D5D4', '#171717'], ['#A6D94D', '#171717'], ['#F5CE65', '#171717'], ['#A98AE5', '#171717']];
export const GALLERY_TINTS = [['#ECEBFE', '#4B44C9'], ['#E1F6F6', '#135F5F'], ['#F5F5F5', '#555555'], ['#FDF3D8', '#7A5A00']];

// 3D icons scattered around the portrait on the home screen.
// Desktop: left %, top %, width vw. Phone: left, top, width. delay: float animation offset (s).
export const HERO_ICONS = [
  { name: 'planet', left: 66, top: 65, width: 12.4, delay: 0, m: ['64.6%', '59.2%', '100px'] },
  { name: 'pisces', left: 20.3, top: 15, width: 11.5, delay: -3, m: ['1.5%', '20.1%', '78px'] },
  { name: 'star', left: 76, top: 38.7, width: 11.2, delay: -1.5, m: ['78%', '41.5%', '78px'] },
  { name: 'laptop', left: 10.8, top: 42.6, width: 14, delay: -4, m: ['-1.5%', '42.7%', '92px'] },
  { name: 'books', left: 72.5, top: 17.1, width: 9.5, delay: -2, m: ['80%', '21.3%', '68px'] },
  { name: 'shoes', left: 23.6, top: 65.3, width: 11.5, delay: -5, m: ['10.3%', '59.2%', '92px'] }
];
