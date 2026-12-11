/**
 * TutorHub — Mô Phỏng Hình Học Trực Quan Toán 8 (HK1)
 * Dành cho học sinh mức yếu: Hình vẽ tương tác kéo thả, tô màu từng bước chứng minh,
 * ẩn/hiện đường phụ, Sơ đồ 6 loại tứ giác & 8 Công cụ vàng.
 */

const GEOMETRY_NOTEBOOK = {
  quadrilaterals: [
    {
      id: 'tu-giac',
      name: 'Tứ Giác',
      color: '#475569',
      badge: 'Hình gốc',
      signs: ['Hình gồm 4 đoạn thẳng khép kín, tổng 4 góc bằng 360°.'],
      props: ['Tổng 4 góc trong bằng 360°.'],
      shapePoints: [{x: -70, y: -45}, {x: 60, y: -55}, {x: 85, y: 50}, {x: -85, y: 45}],
      note: 'Từ Tứ giác muốn lên Hình thang cần: 1 cặp cạnh đối song song (//).'
    },
    {
      id: 'hinh-thang',
      name: 'Hình Thang',
      color: '#0284c7',
      badge: 'Bài 6a, 8b',
      signs: [
        '★ Tứ giác có 2 cạnh đối song song (AB // CD).',
        'Hình thang vuông: Hình thang có 1 góc vuông.'
      ],
      props: ['2 góc kề 1 cạnh bên bù nhau (tổng = 180°).'],
      shapePoints: [{x: -45, y: -50}, {x: 45, y: -50}, {x: 85, y: 50}, {x: -85, y: 50}],
      parallelPairs: [[0, 1, 3, 2]],
      note: 'Từ Hình thang: thêm 2 góc kề 1 đáy = nhau → Hình thang cân; thêm 2 cạnh bên // → Hình bình hành.'
    },
    {
      id: 'hinh-thang-can',
      name: 'Hình Thang Cân',
      color: '#059669',
      badge: 'Bài 6b',
      signs: [
        'Luôn C/M Hình thang trước!',
        '★ 1. Hình thang có 2 góc kề 1 đáy bằng nhau.',
        '2. Hình thang có 2 đường chéo bằng nhau.'
      ],
      props: [
        '2 cạnh bên bằng nhau; 2 đường chéo bằng nhau.',
        '2 góc kề 1 đáy bằng nhau.'
      ],
      shapePoints: [{x: -45, y: -50}, {x: 45, y: -50}, {x: 85, y: 50}, {x: -85, y: 50}],
      parallelPairs: [[0, 1, 3, 2]],
      equalSides: [[1, 2], [3, 0]],
      diagonals: true,
      warning: 'LỖI KINH ĐIỂN: Chứng minh "hình thang có 2 cạnh bên bằng nhau ⇒ hình thang cân" là SAI! (Hình bình hành cũng có 2 cạnh bên bằng nhau). Phải dùng 2 góc kề 1 đáy bằng nhau hoặc 2 đường chéo bằng nhau!'
    },
    {
      id: 'hinh-binh-hanh',
      name: 'Hình Bình Hành',
      color: '#4f46e5',
      badge: 'Bài 6c, 7c, 9b, 12a',
      signs: [
        '★ 1. Tứ giác có 2 cặp cạnh đối song song.',
        '2. Tứ giác có 2 cặp cạnh đối bằng nhau.',
        '★ 3. Tứ giác có 1 cặp cạnh đối vừa // vừa =.',
        '4. Tứ giác có 2 cặp góc đối bằng nhau.',
        '★ 5. Tứ giác có 2 ĐC cắt nhau tại TĐ mỗi đường.'
      ],
      props: [
        'Cạnh đối // và =; Góc đối bằng nhau.',
        '★ 2 đường chéo cắt nhau tại trung điểm mỗi đường (hay dùng để suy ra trung điểm).'
      ],
      shapePoints: [{x: -45, y: -45}, {x: 75, y: -45}, {x: 45, y: 45}, {x: -75, y: 45}],
      parallelPairs: [[0, 1, 3, 2], [0, 3, 1, 2]],
      diagonals: true,
      note: 'Từ HBH: thêm 1 góc vuông (hoặc 2 ĐC bằng nhau) → HCN; thêm 2 cạnh kề bằng nhau (hoặc 2 ĐC ⊥) → Hình thoi.'
    },
    {
      id: 'hinh-chu-nhat',
      name: 'Hình Chữ Nhật',
      color: '#d97706',
      badge: 'Bài 6e, 7b, 8a, 9a, 10a',
      signs: [
        '★ 1. Tứ giác có 3 góc vuông (thấy "hình chiếu", "kẻ ⊥").',
        '★ 2. HBH có 1 góc vuông (thấy "lấy điểm đối xứng / TĐ").',
        '3. HBH có 2 đường chéo bằng nhau.',
        '4. Hình thang cân có 1 góc vuông.'
      ],
      props: [
        '4 góc bằng 90°.',
        '★ 2 ĐC bằng nhau và cắt nhau tại TĐ mỗi đường (⇒ tạo 4 tam giác cân ở tâm!).'
      ],
      shapePoints: [{x: -75, y: -45}, {x: 75, y: -45}, {x: 75, y: 45}, {x: -75, y: 45}],
      rightAngles: [0, 1, 2, 3],
      diagonals: true,
      note: 'Từ HCN: thêm 2 cạnh kề bằng nhau hoặc 2 ĐC ⊥ → Hình vuông.'
    },
    {
      id: 'hinh-thoi',
      name: 'Hình Thoi',
      color: '#db2777',
      badge: 'Bài 6d, 9c',
      signs: [
        '★ 1. Tứ giác có 4 cạnh bằng nhau.',
        '2. HBH có 2 cạnh kề bằng nhau.',
        '★ 3. HBH có 2 đường chéo vuông góc.',
        '4. HBH có 1 ĐC là đường phân giác của 1 góc.'
      ],
      props: [
        '4 cạnh bằng nhau.',
        '★ 2 đường chéo vuông góc với nhau tại trung điểm của mỗi đường.'
      ],
      shapePoints: [{x: 0, y: -60}, {x: 75, y: 0}, {x: 0, y: 60}, {x: -75, y: 0}],
      equalSides: [[0, 1], [1, 2], [2, 3], [3, 0]],
      diagonals: true,
      diagRightAngle: true,
      note: 'Từ Hình thoi: thêm 1 góc vuông hoặc 2 ĐC bằng nhau → Hình vuông.'
    },
    {
      id: 'hinh-vuong',
      name: 'Hình Vuông',
      color: '#dc2626',
      badge: 'Bài 4, 9d',
      signs: [
        'Từ HCN: ★ có 2 cạnh kề =; hoặc 2 ĐC ⊥; hoặc 1 ĐC là phân giác.',
        'Từ Hình thoi: có 1 góc vuông; hoặc ★ 2 ĐC bằng nhau.'
      ],
      props: ['Có đầy đủ tất cả tính chất của cả Hình chữ nhật và Hình thoi!'],
      shapePoints: [{x: -55, y: -55}, {x: 55, y: -55}, {x: 55, y: 55}, {x: -55, y: 55}],
      equalSides: [[0, 1], [1, 2], [2, 3], [3, 0]],
      rightAngles: [0, 1, 2, 3],
      diagonals: true,
      diagRightAngle: true,
      note: 'Hình vuông là "trùm cuối" — hội tụ mọi tính chất đẹp nhất!'
    }
  ],

  goldenTools: [
    {
      id: 'duong-trung-binh',
      num: 1,
      name: 'Đường trung bình của △',
      condition: 'Trong △ABC: M là TĐ AB, N là TĐ AC',
      conclusion: 'MN // BC và MN = ½ BC',
      appears: 'Bài 1, 2, 3, 6, 7, 8c, 10, 12a, 12c',
      tip: 'Cứ thấy 2 trung điểm của 2 cạnh tam giác → nối lại là có ngay song song và bằng một nửa cạnh thứ 3!'
    },
    {
      id: 'thales',
      num: 2,
      name: 'Định lí Thalès',
      condition: 'Trong △ABC: DE // BC (D ∈ AB, E ∈ AC)',
      conclusion: 'AD/AB = AE/AC ; AD/DB = AE/EC',
      appears: 'Bài 2, 7a, 10b, 10c, 11',
      tip: 'Thấy 1 trung điểm + 1 đường song song → dùng Thalès để suy ra trung điểm cạnh còn lại!'
    },
    {
      id: 'he-qua-thales',
      num: 3,
      name: 'Hệ quả Thalès (cả chữ X)',
      condition: 'DE // BC (cắt 2 cạnh hoặc phần kéo dài tạo chữ X)',
      conclusion: 'AD/AB = AE/AC = DE/BC',
      appears: 'Bài 2, 4',
      tip: 'Khi cần tỉ số chứa 2 đoạn song song (đáy nhỏ / đáy lớn), nhớ ngay Hệ quả Thalès!'
    },
    {
      id: 'trung-tuyen-huyen',
      num: 4,
      name: 'Trung tuyến cạnh huyền',
      condition: '△ABC vuông tại A, M là TĐ BC',
      conclusion: 'AM = MB = MC = ½ BC (⇒ tạo 2 △ cân!)',
      appears: 'Bài 8b, 9e, 10b',
      tip: 'Tam giác vuông + Trung điểm cạnh huyền → 3 đoạn bằng nhau → tạo ngay 2 tam giác cân để đổi góc!'
    },
    {
      id: 'tam-giac-can',
      num: 5,
      name: 'Tam giác cân',
      condition: '△ABC cân tại A, AP là trung tuyến',
      conclusion: 'AP cũng là đường cao (AP ⊥ BC); góc B = góc C',
      appears: 'Bài 6b, 6e, 7b',
      tip: 'Đường trung tuyến xuất phát từ đỉnh cân luôn là đường cao (vuông góc đáy)!'
    },
    {
      id: 'truc-tam',
      num: 6,
      name: 'Trực tâm của △',
      condition: 'Giao điểm 2 đường cao là H',
      conclusion: 'Đường thứ 3 qua H cũng là đường cao (⊥ cạnh đối)',
      appears: 'Bài 7c, 8c, 12b',
      tip: 'Bí kíp câu khó: muốn C/M 2 đường vuông góc, hãy tìm tam giác có sẵn 2 đường cao cắt nhau tại trực tâm!'
    },
    {
      id: 'trong-tam',
      num: 7,
      name: 'Trọng tâm của △',
      condition: 'Giao điểm 2 trung tuyến là G',
      conclusion: 'AG = 2/3 AD, GD = 1/3 AD, AG = 2GD',
      appears: 'Bài 4, 10c, 11b',
      tip: 'Trọng tâm chia mỗi đường trung tuyến thành 3 phần: từ đỉnh đến G chiếm 2 phần, từ G đến đáy chiếm 1 phần.'
    },
    {
      id: 'trung-truc',
      num: 8,
      name: 'Đường trung trực',
      condition: 'DA = DH và MA = MH (D ≠ M)',
      conclusion: 'DM là đường trung trực của đoạn AH',
      appears: 'Bài 9e',
      tip: 'Muốn C/M đường thẳng là trung trực của đoạn AH, chỉ cần chỉ ra 2 điểm trên đường đó cùng cách đều A và H.'
    }
  ],

  keywords: [
    { kw: '“D là hình chiếu của H trên AB”', draw: 'Kẻ HD ⊥ AB tại D', think: 'Có góc vuông ∠ADH = 90° → thường tạo HCN (3 góc vuông).' },
    { kw: '“Lấy Q sao cho N là TĐ của PQ”', draw: 'Nối P → N, kéo dài qua N đoạn NQ = NP', think: '2 ĐC cắt nhau tại TĐ → HBH (thêm 90° → HCN).' },
    { kw: '“Cho 2 trung điểm của 2 cạnh △”', draw: 'Đánh dấu gạch bằng nhau', think: 'Đường trung bình → vừa //, vừa bằng ½ cạnh thứ 3.' },
    { kw: '“Cho 1 trung điểm + 1 đường //”', draw: 'Đánh dấu TĐ và song song', think: 'Định lí Thalès → suy ra TĐ cạnh còn lại.' },
    { kw: '“C/M 2 đoạn bằng nhau (AM = DE)”', draw: 'Nối 4 đỉnh tạo tứ giác ADME', think: 'Kiểm tra xem có phải 2 ĐC của HCN không.' },
    { kw: '“C/M tỉ số / tích 2 đoạn thẳng”', draw: 'Khoanh các cặp đường //', think: 'Thalès (nhân chéo) hoặc diện tích △ vuông.' },
    { kw: '“C/M 2 đường vuông góc (câu khó)”', draw: 'Tìm △ chứa sẵn 2 đường cao', think: 'Trực tâm → đường thứ 3 ⊥, rồi đổi qua đường // (Bài 7c, 12b).' },
    { kw: '“△ABC cần thêm ĐK gì để X là Y?”', draw: 'Đọc ngược từ kết luận', think: 'Viết ĐK X → Y, rút gọn dần về cạnh/góc của △ABC.' }
  ]
};

// Danh sách 12 bài tập mô phỏng
const GEOMETRY_PROBLEMS = [
  {
    id: 1,
    round: 1,
    level: 'DỄ',
    title: 'Bài 1 — Khung sắt cây thông Noel',
    shortDesc: 'Đường trung bình tam giác liên tiếp',
    statement: 'Khung sắt hình tam giác cân ABC (hình vẽ), BC = 120 cm. Biết AG = GH = HI = IB và AF = FE = ED = DC. Tính độ dài các thanh HE và GF.',
    dragHint: 'Kéo đỉnh A hoặc B, C để thấy dù cây thông cao hay thấp, tỉ lệ HE = 60 cm và GF = 30 cm luôn không đổi!',
    parts: [
      {
        id: '1a',
        label: 'Tính HE và GF',
        level: 'DỄ',
        hint: 'Tư duy ngược: (1) AB chia làm 4 đoạn bằng nhau → điểm nào ở chính giữa AB? (→ H). (2) Tương tự trên AC? (→ E). (3) HE là đường trung bình △ABC ⇒ HE = ½ BC. (4) Lặp lại trong △AHE để tính GF.',
        toolsUsed: ['Đường trung bình của △'],
        steps: [
          {
            title: 'Bước 1: Tìm trung điểm H của AB và E của AC',
            text: 'Theo ký hiệu trên hình: AG = GH = HI = IB ⇒ AH = HB ⇒ H là trung điểm AB. Tương tự: AF = FE = ED = DC ⇒ AE = EC ⇒ E là trung điểm AC.',
            highlight: { segments: ['AB', 'AC'], points: ['H', 'E'] }
          },
          {
            title: 'Bước 2: Tính thanh HE bằng đường trung bình △ABC',
            text: 'Xét △ABC có H là TĐ AB, E là TĐ AC ⇒ HE là đường trung bình △ABC ⇒ HE = ½ BC = ½ · 120 = 60 (cm).',
            highlight: { polygons: ['ABC'], segments: ['HE', 'BC'], points: ['H', 'E', 'B', 'C'] }
          },
          {
            title: 'Bước 3: Tính thanh GF bằng đường trung bình △AHE',
            text: 'Xét △AHE có G là TĐ AH (AG = GH), F là TĐ AE (AF = FE) ⇒ GF là đường trung bình △AHE ⇒ GF = ½ HE = ½ · 60 = 30 (cm).',
            highlight: { polygons: ['AHE'], segments: ['GF', 'HE'], points: ['G', 'F', 'H', 'E'] }
          }
        ]
      }
    ]
  },
  {
    id: 2,
    round: 1,
    level: 'DỄ',
    title: 'Bài 2 — Đo chiều cao của cây BC',
    shortDesc: 'Từ vuông góc đến song song + Thalès',
    statement: 'Cây BC ⊥ AB tại B, M là trung điểm AB. Cọc gỗ MN ⊥ AB tại M với A, N, C thẳng hàng và MN = 2,25 m. Tính chiều cao BC của cây.',
    dragHint: 'Kéo đỉnh C (chiều cao cây) hoặc điểm A để thấy tam giác thay đổi nhưng chiều cao cây luôn gấp đôi cọc gỗ!',
    parts: [
      {
        id: '2a',
        label: 'Tính chiều cao BC',
        level: 'DỄ',
        hint: 'Muốn BC = 2MN ← MN là đường trung bình △ABC ← mới có M là TĐ AB, thiếu N là TĐ AC ← chứng minh MN // BC rồi dùng Thalès.',
        toolsUsed: ['Từ ⊥ đến //', 'Định lí Thalès', 'Đường trung bình của △'],
        steps: [
          {
            title: 'Bước 1: Chứng minh cọc gỗ // với cây (MN // BC)',
            text: 'Vì cọc gỗ và cây cùng vuông góc với mặt đất AB (MN ⊥ AB và BC ⊥ AB) ⇒ MN // BC (từ vuông góc đến song song).',
            highlight: { segments: ['MN', 'BC'], rightAngles: ['M', 'B'] }
          },
          {
            title: 'Bước 2: Dùng định lí Thalès suy ra N là trung điểm AC',
            text: 'Xét △ABC có MN // BC ⇒ AN/NC = AM/MB = 1 (vì M là TĐ AB) ⇒ AN = NC ⇒ N là trung điểm AC.',
            highlight: { polygons: ['ABC'], segments: ['MN', 'BC', 'AC'], points: ['M', 'N'] }
          },
          {
            title: 'Bước 3: Tính chiều cao BC',
            text: 'MN là đường trung bình △ABC ⇒ MN = ½ BC ⇒ BC = 2·MN = 2 · 2,25 = 4,5 (m). (Cách 2 dùng hệ quả Thalès: MN/BC = AM/AB = ½).',
            highlight: { segments: ['MN', 'BC'], points: ['B', 'C', 'M', 'N'] }
          }
        ]
      }
    ]
  },
  {
    id: 3,
    round: 1,
    level: 'DỄ',
    title: 'Bài 3 — Khoảng cách qua hố nước',
    shortDesc: 'Đổi đơn vị + Đường trung bình',
    statement: 'A, B lần lượt là trung điểm của MK, MD. Bạn Bình đi từ K đến D với vận tốc 2,5 m/giây hết 1 phút 30 giây. Hỏi A và B cách nhau bao nhiêu mét?',
    dragHint: 'Kéo đỉnh K trên hình để thấy dù bờ hồ méo thế nào, đoạn AB luôn bằng nửa quãng đường KD!',
    parts: [
      {
        id: '3a',
        label: 'Tính khoảng cách AB',
        level: 'DỄ',
        hint: 'Đổi 1 phút 30 giây ra giây (90s) trước! Tính quãng đường KD = v·t, rồi dùng đường trung bình △MKD.',
        toolsUsed: ['Đường trung bình của △'],
        steps: [
          {
            title: 'Bước 1: Đổi đơn vị & tính độ dài KD',
            text: 'Đổi: 1 phút 30 giây = 60 + 30 = 90 (giây). Lưu ý KHÔNG lấy 2,5 × 1,3! Quãng đường Bình đi: KD = v · t = 2,5 · 90 = 225 (m).',
            highlight: { segments: ['KD'], points: ['K', 'D'] }
          },
          {
            title: 'Bước 2: Dùng đường trung bình △MKD tính AB',
            text: 'Xét △MKD có A là TĐ MK, B là TĐ MD ⇒ AB là đường trung bình △MKD ⇒ AB = ½ KD = ½ · 225 = 112,5 (m).',
            highlight: { polygons: ['MKD'], segments: ['AB', 'KD'], points: ['A', 'B'] }
          }
        ]
      }
    ]
  },
  {
    id: 4,
    round: 2,
    level: 'TRUNG BÌNH',
    title: 'Bài 4 — Giờ xuất phát để hai bạn gặp nhau',
    shortDesc: 'Hệ quả Thalès chữ X / Trọng tâm',
    statement: 'Nhà An ở B, nhà Hải ở C. AMNC là hình vuông, B là trung điểm AM, D là giao điểm AN và BC. Hai bạn đi bộ cùng vận tốc trên đường BC đến D. An xuất phát lúc 7h30. Hỏi Hải xuất phát lúc mấy giờ để gặp An lúc 8h tại D?',
    dragHint: 'Bấm nút "Chạy mô phỏng 2 bạn đi bộ" bên dưới để xem Hải đi từ C và An đi từ B gặp nhau tại D!',
    hasAnimation: true,
    parts: [
      {
        id: '4a',
        label: 'Tìm giờ xuất phát của Hải',
        level: 'TRUNG BÌNH',
        hint: 'Cùng vận tốc nên cần tìm DC gấp mấy lần DB. Thấy AB // NC dạng chữ X → áp dụng Hệ quả Thalès!',
        toolsUsed: ['Hệ quả Thalès (chữ X)', 'Trọng tâm của △'],
        steps: [
          {
            title: 'Bước 1: Tìm tỉ số AB / NC',
            text: 'Vì AMNC là hình vuông nên AM // NC và AM = NC. Mà B là trung điểm AM ⇒ AB // NC và AB = ½ AM = ½ NC ⇒ AB/NC = ½.',
            highlight: { polygons: ['AMNC'], segments: ['AB', 'NC'], points: ['B'] }
          },
          {
            title: 'Bước 2: Hệ quả Thalès (dạng chữ X) tại D',
            text: 'Xét △DNC có AB // NC (dạng chữ X) ⇒ DB/DC = AB/NC = ½ ⇒ DC = 2·DB. (Cách 2: Kẻ MC cắt AN tại O, D là trọng tâm △AMC ⇒ DC = 2DB).',
            highlight: { polygons: ['DAB', 'DNC'], segments: ['DB', 'DC', 'AB', 'NC'], points: ['D'] },
            showAux: true
          },
          {
            title: 'Bước 3: Tính thời gian & giờ Hải xuất phát',
            text: 'An đi từ B đến D mất: 8h - 7h30 = 30 phút. Vì DC = 2·DB và đi cùng vận tốc, Hải đi mất 2 · 30 = 60 phút = 1 giờ. Vậy Hải phải xuất phát lúc: 8h - 1h = 7 giờ.',
            highlight: { segments: ['BD', 'CD'], points: ['B', 'C', 'D'] }
          }
        ]
      }
    ]
  },
  {
    id: 5,
    round: 3,
    level: 'KHÓ',
    title: 'Bài 5* — Tìm x để diện tích miếng đất lớn nhất',
    shortDesc: 'Mô phỏng biến đổi HCN thành Hình vuông',
    statement: 'Miếng đất hình chữ nhật dài 20 m, rộng bằng nửa dài (10 m). Giảm chiều dài đi x (m) và tăng chiều rộng thêm x (m). Tìm x để diện tích miếng đất thu được là lớn nhất.',
    dragHint: 'Kéo thanh trượt x bên dưới để quan sát miếng đất co giãn và điểm trên đồ thị Parabol tiến tới đỉnh cao nhất tại x = 5!',
    isSliderMode: true,
    parts: [
      {
        id: '5a',
        label: 'Tìm x để S lớn nhất',
        level: 'KHÓ',
        hint: 'Lập biểu thức diện tích S = (20 - x)(10 + x), đưa về dạng -(x - 5)² + 225 ≤ 225.',
        toolsUsed: ['Biến đổi hằng đẳng thức'],
        steps: [
          {
            title: 'Bước 1: Đặt điều kiện & kích thước mới',
            text: 'Chiều rộng ban đầu: 20 : 2 = 10 (m). Điều kiện: 0 < x < 20. Sau khi thay đổi: chiều dài mới là (20 - x) m, chiều rộng mới là (10 + x) m.',
            highlight: {}
          },
          {
            title: 'Bước 2: Lập công thức diện tích & tách hằng đẳng thức',
            text: 'S = (20 - x)(10 + x) = -x² + 10x + 200 = -(x² - 10x + 25) + 225 = -(x - 5)² + 225.',
            highlight: {}
          },
          {
            title: 'Bước 3: Kết luận giá trị lớn nhất',
            text: 'Vì (x - 5)² ≥ 0 ⇒ -(x - 5)² ≤ 0 ⇒ S ≤ 225. Dấu "=" xảy ra khi x = 5 (thỏa ĐK). Lúc này miếng đất thành hình vuông cạnh 15 m, S_max = 225 m².',
            highlight: {}
          }
        ]
      }
    ]
  },
  {
    id: 6,
    round: 1,
    level: 'DỄ',
    title: 'Bài 6 — Bài mẫu ôn đủ 5 loại tứ giác',
    shortDesc: 'Hình thang → Thang cân → HBH → Thoi → HCN',
    statement: 'Cho △ABC cân tại A (AB = AC). Gọi M, N, P lần lượt là trung điểm của AB, AC, BC. Lấy Q sao cho N là trung điểm của PQ. Chứng minh 5 tứ giác bên dưới.',
    dragHint: 'Kéo đỉnh A lên/xuống để thấy dù △ABC nhọn hay tù, cả 5 loại tứ giác vẫn luôn giữ đúng hình dạng tính chất!',
    parts: [
      {
        id: '6a',
        label: 'a) PMAQ là hình thang',
        level: 'DỄ',
        hint: 'Cần 1 cặp cạnh đối // (MA // PQ) ← NP là đường trung bình △ABC.',
        toolsUsed: ['Đường trung bình của △', 'Dấu hiệu Hình thang'],
        steps: [
          {
            title: 'Bước 1: Chứng minh NP // AB',
            text: 'Xét △ABC có N là TĐ AC, P là TĐ BC ⇒ NP là đường trung bình △ABC ⇒ NP // AB (và NP = ½ AB).',
            highlight: { polygons: ['ABC'], segments: ['NP', 'AB'], points: ['N', 'P'] }
          },
          {
            title: 'Bước 2: Kết luận PMAQ là hình thang',
            text: 'Vì M ∈ AB và Q, N, P thẳng hàng (N là TĐ PQ) ⇒ PQ // MA ⇒ Tứ giác PMAQ là hình thang.',
            highlight: { polygons: ['PMAQ'], segments: ['PQ', 'MA'] }
          }
        ]
      },
      {
        id: '6b',
        label: 'b) BMNC là hình thang cân',
        level: 'DỄ',
        hint: 'C/M MN là ĐTB để có hình thang, rồi dùng 2 góc kề đáy BC bằng nhau. TUYỆT ĐỐI không dùng BM = NC!',
        toolsUsed: ['Đường trung bình của △', 'Dấu hiệu Hình thang cân'],
        steps: [
          {
            title: 'Bước 1: Chứng minh BMNC là hình thang',
            text: 'Xét △ABC có M, N là TĐ AB, AC ⇒ MN là đường trung bình △ABC ⇒ MN // BC ⇒ BMNC là hình thang.',
            highlight: { segments: ['MN', 'BC'], points: ['M', 'N'] }
          },
          {
            title: 'Bước 2: Dùng 2 góc kề đáy BC bằng nhau',
            text: 'Vì △ABC cân tại A (AB = AC) nên ∠MBC = ∠NCB. Hình thang BMNC có 2 góc kề đáy BC bằng nhau ⇒ BMNC là hình thang cân.',
            highlight: { polygons: ['BMNC'], points: ['B', 'C'] }
          }
        ]
      },
      {
        id: '6c',
        label: 'c) ABPQ là hình bình hành',
        level: 'DỄ',
        hint: 'Dùng dấu hiệu 1 cặp cạnh đối vừa // vừa = (AB // PQ và AB = PQ = 2NP).',
        toolsUsed: ['Dấu hiệu Hình bình hành'],
        steps: [
          {
            title: 'Bước 1: So sánh AB và PQ',
            text: 'Từ câu a: NP // AB và NP = ½ AB ⇒ AB = 2NP. Lại có N là TĐ PQ ⇒ Q, N, P thẳng hàng và PQ = 2NP.',
            highlight: { segments: ['AB', 'PQ', 'NP'], points: ['N'] }
          },
          {
            title: 'Bước 2: Kết luận ABPQ là HBH',
            text: 'Suy ra AB // PQ và AB = PQ (= 2NP) ⇒ Tứ giác ABPQ là hình bình hành.',
            highlight: { polygons: ['ABPQ'], segments: ['AB', 'PQ'] }
          }
        ]
      },
      {
        id: '6d',
        label: 'd) AMPN là hình thoi',
        level: 'DỄ',
        hint: 'Cách dễ nhất cho HS yếu: chứng minh 4 cạnh bằng nhau (cùng bằng ½ AB = ½ AC).',
        toolsUsed: ['Đường trung bình của △', 'Dấu hiệu Hình thoi'],
        steps: [
          {
            title: 'Bước 1: Tính 4 cạnh AM, AN, NP, MP',
            text: 'M, N là TĐ AB, AC ⇒ AM = ½ AB, AN = ½ AC. NP là ĐTB △ABC ⇒ NP = ½ AB. Tương tự MP là ĐTB △ABC ⇒ MP = ½ AC.',
            highlight: { segments: ['AM', 'AN', 'NP', 'MP'] }
          },
          {
            title: 'Bước 2: Kết luận AMPN là hình thoi',
            text: 'Mà AB = AC (gt) ⇒ AM = AN = NP = MP ⇒ Tứ giác AMPN là hình thoi (4 cạnh bằng nhau).',
            highlight: { polygons: ['AMPN'] }
          }
        ]
      },
      {
        id: '6e',
        label: 'e) APCQ là hình chữ nhật',
        level: 'DỄ',
        hint: '2 đường chéo cắt tại TĐ N ⇒ HBH, cộng thêm ∠APC = 90° (trung tuyến cũng là đường cao △ cân).',
        toolsUsed: ['Tam giác cân', 'Dấu hiệu Hình chữ nhật'],
        steps: [
          {
            title: 'Bước 1: Chứng minh APCQ là HBH',
            text: 'Tứ giác APCQ có 2 đường chéo AC và PQ cắt nhau tại N — là trung điểm của mỗi đường (gt) ⇒ APCQ là HBH.',
            highlight: { polygons: ['APCQ'], segments: ['AC', 'PQ'], points: ['N'] }
          },
          {
            title: 'Bước 2: Tìm 1 góc vuông (∠APC = 90°)',
            text: '△ABC cân tại A, AP là đường trung tuyến (P là TĐ BC) nên đồng thời là đường cao ⇒ AP ⊥ BC ⇒ ∠APC = 90°. Vậy APCQ là hình chữ nhật.',
            highlight: { polygons: ['APCQ'], segments: ['AP', 'BC'], rightAngles: ['P'] }
          }
        ]
      }
    ]
  },
  {
    id: 7,
    round: 1,
    level: 'DỄ + KHÓ',
    title: 'Bài 7 — Tam giác cân tại B',
    shortDesc: 'Chú ý đỉnh cân là B! + Kỹ thuật Trực tâm câu c',
    statement: 'Cho △ABC cân tại B. Gọi H, M lần lượt là trung điểm của AC và BC. a) C/M HM // AB và CH·CB = CM·CA. b) Lấy K sao cho M là TĐ HK. C/M BKCH là HCN. c) Kẻ CE ⊥ AK (E ∈ AK), N là TĐ EA. C/M BN ⊥ CN.',
    dragHint: 'Kéo đỉnh B để thấy độ dốc tam giác thay đổi nhưng BKCH luôn là HCN và BN luôn vuông góc CN!',
    parts: [
      {
        id: '7a',
        label: 'a) HM // AB & CH·CB = CM·CA',
        level: 'DỄ',
        hint: 'HM là đường trung bình △ABC ⇒ HM // AB, sau đó dùng Thalès tại đỉnh C.',
        toolsUsed: ['Đường trung bình của △', 'Định lí Thalès'],
        steps: [
          {
            title: 'Bước 1: Chứng minh HM // AB',
            text: 'Xét △ABC có H là TĐ AC, M là TĐ BC ⇒ HM là đường trung bình △ABC ⇒ HM // AB.',
            highlight: { polygons: ['ABC'], segments: ['HM', 'AB'], points: ['H', 'M'] }
          },
          {
            title: 'Bước 2: Áp dụng Thalès suy ra đẳng thức tích',
            text: 'Vì HM // AB, theo định lí Thalès trong △ABC (đỉnh C): CH/CA = CM/CB ⇒ CH · CB = CM · CA.',
            highlight: { segments: ['HM', 'AB', 'AC', 'BC'] }
          }
        ]
      },
      {
        id: '7b',
        label: 'b) BKCH là hình chữ nhật',
        level: 'DỄ',
        hint: '2 ĐC BC, HK cắt tại TĐ M ⇒ HBH. Tam giác cân tại B có BH là trung tuyến ⇒ BH ⊥ AC ⇒ ∠BHC = 90°.',
        toolsUsed: ['Tam giác cân', 'Dấu hiệu Hình chữ nhật'],
        steps: [
          {
            title: 'Bước 1: Chứng minh BKCH là HBH',
            text: 'Tứ giác BKCH có 2 đường chéo BC và HK cắt nhau tại M — là trung điểm mỗi đường ⇒ BKCH là HBH.',
            highlight: { polygons: ['BKCH'], segments: ['BC', 'HK'], points: ['M'] }
          },
          {
            title: 'Bước 2: Thêm góc vuông ∠BHC = 90°',
            text: '△ABC cân tại B, trung tuyến BH cũng là đường cao ⇒ BH ⊥ AC ⇒ ∠BHC = 90°. Vậy HBH BKCH là hình chữ nhật.',
            highlight: { polygons: ['BKCH'], segments: ['BH', 'AC'], rightAngles: ['H'] }
          }
        ]
      },
      {
        id: '7c',
        label: 'c) Chứng minh BN ⊥ CN',
        level: 'KHÓ',
        hint: 'Kỹ thuật "Trung điểm phụ + HBH + Trực tâm": gọi thêm I là TĐ CE ⇒ BKIN là HBH ⇒ BN // KI; rồi C/M I là trực tâm △KNC ⇒ KI ⊥ CN.',
        toolsUsed: ['Đường trung bình của △', 'Dấu hiệu Hình bình hành', 'Trực tâm của △'],
        steps: [
          {
            title: 'Bước 1: Kẻ đường phụ — gọi I là TĐ của CE',
            text: 'Gọi I là TĐ của CE. Xét △ACE có N là TĐ AE, I là TĐ CE ⇒ NI là đường trung bình △ACE ⇒ NI // AC và NI = ½ AC. (1)',
            highlight: { polygons: ['ACE'], segments: ['NI', 'AC'], points: ['N', 'I'] },
            showAux: true
          },
          {
            title: 'Bước 2: Chứng minh BKIN là hình bình hành',
            text: 'Vì BKCH là HCN ⇒ BK // HC và BK = HC = ½ AC (2). Từ (1),(2) ⇒ NI // BK và NI = BK ⇒ BKIN là HBH ⇒ BN // KI. (3)',
            highlight: { polygons: ['BKIN'], segments: ['BN', 'KI', 'NI', 'BK'] },
            showAux: true
          },
          {
            title: 'Bước 3: Chứng minh I là trực tâm △KNC',
            text: 'Xét △KNC có: CI ⊥ KN (vì CE ⊥ AK) và NI ⊥ KC (vì NI // AC và KC ⊥ AC). Hai đường cao CI và NI cắt nhau tại I ⇒ I là trực tâm △KNC ⇒ KI ⊥ CN. Kết hợp (3) BN // KI ⇒ BN ⊥ CN.',
            highlight: { polygons: ['KNC'], segments: ['CI', 'NI', 'KI', 'CN', 'BN'], points: ['I'] },
            showAux: true
          }
        ]
      }
    ]
  },
  {
    id: 8,
    round: 1,
    level: 'DỄ + TB',
    title: 'Bài 8 — Tam giác vuông & hai hình chiếu',
    shortDesc: 'Rất hay ra thi HK1! Kéo điểm K tìm min AK',
    statement: '△ABC vuông tại A, đường cao AH. D, E là hình chiếu của H trên AB, AC. M, N là trung điểm của BH, CH. P = ED ∩ AH.',
    dragHint: 'Ở câu d, hãy KÉO điểm K trượt trên cạnh BC để tự kiểm chứng khi nào AK ngắn nhất!',
    parts: [
      {
        id: '8a',
        label: 'a) AH = DE & AH·BC = AB·AC',
        level: 'DỄ',
        hint: 'ADHE có 3 góc vuông ⇒ HCN ⇒ 2 ĐC bằng nhau. Dùng công thức diện tích △ vuông theo 2 cách.',
        toolsUsed: ['Dấu hiệu Hình chữ nhật', 'Diện tích △ vuông'],
        steps: [
          {
            title: 'Bước 1: Chứng minh ADHE là hình chữ nhật',
            text: 'Tứ giác ADHE có ∠DAE = 90°, ∠ADH = 90° (HD ⊥ AB), ∠AEH = 90° (HE ⊥ AC) ⇒ ADHE là HCN ⇒ AH = DE (2 đường chéo HCN).',
            highlight: { polygons: ['ADHE'], segments: ['AH', 'DE'], rightAngles: ['A', 'D', 'E'] }
          },
          {
            title: 'Bước 2: Công thức diện tích △ABC',
            text: 'S_△ABC = ½ AH · BC = ½ AB · AC ⇒ AH · BC = AB · AC.',
            highlight: { polygons: ['ABC'], segments: ['AH', 'BC', 'AB', 'AC'] }
          }
        ]
      },
      {
        id: '8b',
        label: 'b) MD ⊥ ED & MDEN là hình thang',
        level: 'TRUNG BÌNH',
        hint: 'Tách ∠MDE = ∠MDH + ∠HDE, đổi sang 2 góc đỉnh H nhờ 2 tam giác cân (△MDH và △PDH)!',
        toolsUsed: ['Trung tuyến cạnh huyền', 'Từ ⊥ đến //'],
        steps: [
          {
            title: 'Bước 1: Xét 2 tam giác cân tại P và M',
            text: 'ADHE là HCN ⇒ PD = PH ⇒ △PDH cân tại P ⇒ ∠HDE = ∠DHA. △BDH vuông tại D có trung tuyến DM ⇒ DM = MH ⇒ △MDH cân tại M ⇒ ∠MDH = ∠BHD.',
            highlight: { polygons: ['PDH', 'MDH'], segments: ['PD', 'PH', 'DM', 'MH'], points: ['P', 'M'] }
          },
          {
            title: 'Bước 2: Cộng góc suy ra MD ⊥ ED',
            text: '∠MDE = ∠MDH + ∠HDE = ∠BHD + ∠DHA = ∠BHA = 90° ⇒ MD ⊥ ED. Chứng minh tương tự: NE ⊥ ED.',
            highlight: { segments: ['MD', 'ED', 'NE'], rightAngles: ['D'] }
          },
          {
            title: 'Bước 3: Kết luận MDEN là hình thang vuông',
            text: 'Vì MD ⊥ ED và NE ⊥ ED ⇒ MD // NE ⇒ Tứ giác MDEN là hình thang (vuông tại D, E).',
            highlight: { polygons: ['MDEN'] }
          }
        ]
      },
      {
        id: '8c',
        label: 'c) P là trực tâm △ABN',
        level: 'TRUNG BÌNH',
        hint: 'P là TĐ AH, N là TĐ CH ⇒ PN là ĐTB △AHC ⇒ PN // AC ⇒ PN ⊥ AB.',
        toolsUsed: ['Đường trung bình của △', 'Trực tâm của △'],
        steps: [
          {
            title: 'Bước 1: Chứng minh PN ⊥ AB',
            text: 'ADHE là HCN có P = AH ∩ DE ⇒ P là TĐ AH. Xét △AHC có P là TĐ AH, N là TĐ CH ⇒ PN là ĐTB △AHC ⇒ PN // AC. Mà AC ⊥ AB ⇒ PN ⊥ AB.',
            highlight: { polygons: ['AHC'], segments: ['PN', 'AC', 'AB'], points: ['P', 'N'] },
            showAux: true
          },
          {
            title: 'Bước 2: Kết luận P là trực tâm △ABN',
            text: 'Xét △ABN có 2 đường cao AH ⊥ BN và NP ⊥ AB cắt nhau tại P ⇒ P là trực tâm △ABN.',
            highlight: { polygons: ['ABN'], segments: ['AH', 'NP'], points: ['P'] },
            showAux: true
          }
        ]
      },
      {
        id: '8d',
        label: 'd) Vị trí K để AK ngắn nhất',
        level: 'DỄ',
        hint: 'Quan hệ đường vuông góc (AH) và đường xiên (AK)! Hãy kéo điểm K trên hình để thấy.',
        toolsUsed: ['Đường vuông góc – đường xiên'],
        steps: [
          {
            title: 'Bước 1: So sánh AK và AH',
            text: 'Với mọi K nằm giữa B, C: nếu K ≡ H thì AK = AH; nếu K ≠ H thì △AHK vuông tại H nên AK > AH (cạnh huyền > cạnh góc vuông).',
            highlight: { polygons: ['AHK'], segments: ['AK', 'AH'], points: ['K', 'H'] },
            showK: true
          },
          {
            title: 'Bước 2: Kết luận',
            text: 'Vậy AK ≥ AH. Dấu "=" xảy ra ⇔ K ≡ H. Kết luận: AK ngắn nhất khi K trùng với chân đường cao H.',
            highlight: { segments: ['AH', 'AK'], points: ['H', 'K'] },
            showK: true
          }
        ]
      }
    ]
  },
  {
    id: 9,
    round: 1,
    level: 'DỄ + TB',
    title: 'Bài 9 — Tam giác vuông & hai điểm đối xứng',
    shortDesc: '6 câu tổng hợp HCN, HBH, Hình thoi, Hình vuông, Trung trực',
    statement: '△ABC vuông tại A, đường cao AH. D là TĐ AC, lấy E sao cho D là TĐ HE. M là TĐ AB, lấy N sao cho M là TĐ HN.',
    dragHint: 'Bấm nút "Thử AB = AC (vuông cân)" ở câu d để tận mắt xem CAIK và AHCE cùng biến thành Hình vuông!',
    parts: [
      {
        id: '9a',
        label: 'a) AHCE và AHBN là HCN',
        level: 'DỄ',
        hint: '2 đường chéo cắt tại TĐ (⇒ HBH) + góc vuông tại H (AH ⊥ BC).',
        toolsUsed: ['Dấu hiệu Hình chữ nhật'],
        steps: [
          {
            title: 'Bước 1: Chứng minh AHCE là HCN',
            text: 'Tứ giác AHCE có D là TĐ của cả AC và HE ⇒ AHCE là HBH; có ∠AHC = 90° ⇒ AHCE là HCN.',
            highlight: { polygons: ['AHCE'], segments: ['AC', 'HE'], rightAngles: ['H'] }
          },
          {
            title: 'Bước 2: Chứng minh AHBN là HCN',
            text: 'Tương tự, tứ giác AHBN có M là TĐ của AB và HN ⇒ AHBN là HBH; có ∠AHB = 90° ⇒ AHBN là HCN.',
            highlight: { polygons: ['AHBN'], segments: ['AB', 'HN'] }
          }
        ]
      },
      {
        id: '9b',
        label: 'b) AEHI là hình bình hành',
        level: 'DỄ',
        hint: 'Qua A kẻ // HE cắt BC tại I ⇒ 2 cặp cạnh đối song song.',
        toolsUsed: ['Dấu hiệu Hình bình hành'],
        steps: [
          {
            title: 'Bước 1: Hai cặp cạnh đối song song',
            text: 'AHCE là HCN ⇒ AE // HC ⇒ AE // HI (do I ∈ BC). Lại có AI // HE (cách vẽ) ⇒ AEHI là hình bình hành.',
            highlight: { polygons: ['AEHI'], segments: ['AE', 'HI', 'AI', 'HE'] }
          }
        ]
      },
      {
        id: '9c',
        label: 'c) CAIK là hình thoi',
        level: 'DỄ',
        hint: 'H là TĐ CI (vì HI = AE = HC) và H là TĐ AK ⇒ HBH có 2 ĐC vuông góc.',
        toolsUsed: ['Dấu hiệu Hình thoi'],
        steps: [
          {
            title: 'Bước 1: Chứng minh H là trung điểm CI',
            text: 'AEHI là HBH ⇒ HI = AE; AHCE là HCN ⇒ HC = AE ⇒ HI = HC. Mà I, H, C thẳng hàng (I ≠ C) ⇒ H là TĐ CI.',
            highlight: { segments: ['HI', 'HC', 'AE'], points: ['H', 'I', 'C'] }
          },
          {
            title: 'Bước 2: Kết luận CAIK là hình thoi',
            text: 'H là TĐ AK và TĐ CI ⇒ CAIK là HBH. Lại có AK ⊥ CI (AH ⊥ BC) ⇒ CAIK là hình thoi.',
            highlight: { polygons: ['CAIK'], segments: ['AK', 'CI'] }
          }
        ]
      },
      {
        id: '9d',
        label: 'd) Điều kiện để CAIK là hình vuông',
        level: 'TRUNG BÌNH',
        hint: 'Hình thoi thành Hình vuông cần 2 ĐC bằng nhau (AK = CI ⇔ AH = CH).',
        toolsUsed: ['Dấu hiệu Hình vuông'],
        hasSquareToggle: true,
        steps: [
          {
            title: 'Bước 1: Đọc ngược điều kiện từ Hình vuông',
            text: 'Hình thoi CAIK là hình vuông ⇔ AK = CI ⇔ 2AH = 2CH ⇔ AH = CH ⇔ △AHC vuông cân tại H ⇔ ∠C = 45° ⇔ △ABC vuông cân tại A (AB = AC).',
            highlight: { polygons: ['CAIK', 'AHC'] }
          },
          {
            title: 'Bước 2: Khi đó AHCE là hình gì?',
            text: 'Khi AH = CH, HCN AHCE có 2 cạnh kề bằng nhau nên AHCE cũng trở thành Hình vuông!',
            highlight: { polygons: ['AHCE'] }
          }
        ]
      },
      {
        id: '9e',
        label: 'e) DM là trung trực của AH',
        level: 'TRUNG BÌNH',
        hint: 'D và M cùng cách đều 2 đầu mút A và H (nhờ tính chất đường chéo HCN).',
        toolsUsed: ['Đường trung trực'],
        steps: [
          {
            title: 'Bước 1: Chứng minh D và M cách đều A và H',
            text: 'AHCE là HCN ⇒ DA = DH ⇒ D thuộc trung trực AH. AHBN là HCN ⇒ MA = MH ⇒ M thuộc trung trực AH. Vậy DM là đường trung trực của AH.',
            highlight: { segments: ['DM', 'AH', 'DA', 'DH', 'MA', 'MH'], points: ['D', 'M'] },
            showAux: true
          }
        ]
      },
      {
        id: '9f',
        label: 'f) Chứng minh EH ⊥ HN',
        level: 'TRUNG BÌNH',
        hint: 'Chứng minh △DAM = △DHM (c.c.c) ⇒ ∠DHM = ∠DAM = 90°.',
        toolsUsed: ['Tam giác bằng nhau (c.c.c)'],
        steps: [
          {
            title: 'Bước 1: Xét △DAM = △DHM (c.c.c)',
            text: 'Có DA = DH, MA = MH, DM chung ⇒ △DAM = △DHM (c.c.c) ⇒ ∠DHM = ∠DAM = ∠BAC = 90°. Vì D ∈ HE, M ∈ HN nên ∠EHN = 90° ⇒ EH ⊥ HN.',
            highlight: { polygons: ['DAM', 'DHM'], segments: ['EH', 'HN'], rightAngles: ['H_EHN'] },
            showAux: true
          }
        ]
      }
    ]
  },
  {
    id: 10,
    round: 1,
    level: 'DỄ + KHÓ',
    title: 'Bài 10 — Tam giác vuông, trọng tâm & thẳng hàng',
    shortDesc: 'HCN + ĐTB + Trọng tâm + Tiên đề Euclid câu c',
    statement: '△ABC vuông tại A (AB < AC), M là TĐ BC. Kẻ MD ⊥ AB, ME ⊥ AC. Câu c: Kẻ AH ⊥ BC, F = AH ∩ DE, G = BF ∩ DH, I là TĐ FM. C/M BG = 2GF và G, I, C thẳng hàng.',
    dragHint: 'Kéo đỉnh A dọc theo cung nửa đường tròn (hoặc đổi tỉ lệ cạnh) để xem G, I, C luôn thẳng hàng!',
    parts: [
      {
        id: '10a',
        label: 'a) Chứng minh AM = DE',
        level: 'DỄ',
        hint: 'ADME có 3 góc vuông ⇒ HCN ⇒ 2 đường chéo bằng nhau.',
        toolsUsed: ['Dấu hiệu Hình chữ nhật'],
        steps: [
          {
            title: 'Bước 1: ADME là hình chữ nhật',
            text: 'Tứ giác ADME có ∠DAE = ∠ADM = ∠AEM = 90° ⇒ ADME là HCN (3 góc vuông) ⇒ AM = DE.',
            highlight: { polygons: ['ADME'], segments: ['AM', 'DE'], rightAngles: ['A', 'D', 'E'] }
          }
        ]
      },
      {
        id: '10b',
        label: 'b) Chứng minh DE // BC',
        level: 'DỄ',
        hint: 'MD // AC + M là TĐ BC ⇒ Thalès suy ra D là TĐ AB. Tương tự E là TĐ AC.',
        toolsUsed: ['Từ ⊥ đến //', 'Định lí Thalès', 'Đường trung bình của △'],
        steps: [
          {
            title: 'Bước 1: Dùng Thalès chứng minh D, E là trung điểm',
            text: 'MD // AC (cùng ⊥ AB) ⇒ BD/DA = BM/MC = 1 ⇒ D là TĐ AB. Tương tự ME // AB ⇒ E là TĐ AC.',
            highlight: { segments: ['MD', 'AC', 'ME', 'AB'], points: ['D', 'E'] }
          },
          {
            title: 'Bước 2: Đường trung bình △ABC',
            text: 'DE là đường trung bình của △ABC ⇒ DE // BC.',
            highlight: { segments: ['DE', 'BC'] }
          }
        ]
      },
      {
        id: '10c',
        label: 'c) BG = 2GF & G, I, C thẳng hàng',
        level: 'KHÓ',
        hint: 'Ý 1: G là trọng tâm △ABH. Ý 2: Kẻ thêm K là TĐ BG, dùng 2 đường trung bình KM và GI cùng // nhau (Tiên đề Euclid).',
        toolsUsed: ['Trọng tâm của △', 'Đường trung bình của △', 'Tiên đề Euclid'],
        steps: [
          {
            title: 'Bước 1: Chứng minh G là trọng tâm △ABH ⇒ BG = 2GF',
            text: 'DF // BH ⇒ AF/FH = AD/DB = 1 ⇒ F là TĐ AH. Trong △ABH có 2 trung tuyến DH và BF cắt tại G ⇒ G là trọng tâm △ABH ⇒ BG = 2GF.',
            highlight: { polygons: ['ABH'], segments: ['DH', 'BF'], points: ['F', 'G'] }
          },
          {
            title: 'Bước 2: Kẻ phụ K là TĐ BG ⇒ KM // GC',
            text: 'Gọi K là TĐ BG ⇒ BK = KG = GF (⇒ G là TĐ KF). Xét △BGC có K là TĐ BG, M là TĐ BC ⇒ KM là ĐTB △BGC ⇒ KM // GC (1).',
            highlight: { polygons: ['BGC'], segments: ['KM', 'GC'], points: ['K', 'M'] },
            showAux: true
          },
          {
            title: 'Bước 3: Dùng Tiên đề Euclid chứng minh G, I, C thẳng hàng',
            text: 'Xét △FKM có G là TĐ FK, I là TĐ FM ⇒ GI là ĐTB △FKM ⇒ GI // KM (2). Qua G có GI // KM và GC // KM ⇒ G, I, C thẳng hàng!',
            highlight: { polygons: ['FKM'], segments: ['GI', 'KM', 'GC'], points: ['G', 'I', 'C'] },
            showAux: true
          }
        ]
      }
    ]
  },
  {
    id: 11,
    round: 2,
    level: 'DỄ + KHÓ',
    title: 'Bài 11 — Định lí Thalès & Trọng tâm tam giác',
    shortDesc: 'Xoay đường thẳng EF quanh trọng tâm G + Trục số trực quan',
    statement: '△ABC có trung tuyến AD, trọng tâm G. Đường thẳng qua G cắt AB, AC tại E, F. Từ B, C kẻ các đường thẳng // EF cắt AD tại M, N.',
    dragHint: 'Kéo điểm E trượt trên cạnh AB để xoay đường thẳng EF quanh trọng tâm G! Nhìn trục số A-G-M-D-N bên dưới sẽ thấy tổng MG + NG luôn bằng AG!',
    isArticle11Axis: true,
    parts: [
      {
        id: '11a',
        label: 'a) BE/AE = MG/AG',
        level: 'DỄ',
        hint: 'Xét △ABM có EG // BM, áp dụng trực tiếp Định lí Thalès.',
        toolsUsed: ['Định lí Thalès'],
        steps: [
          {
            title: 'Bước 1: Thalès trong △ABM',
            text: 'Vì BM // EF và E, G ∈ EF nên EG // BM. Xét △ABM có EG // BM, theo định lí Thalès: BE/AE = MG/AG.',
            highlight: { polygons: ['ABM'], segments: ['EG', 'BM'], points: ['E', 'G', 'M'] }
          }
        ]
      },
      {
        id: '11b',
        label: 'b) BE/AE + CF/AF = 1',
        level: 'KHÓ',
        hint: 'Cộng câu a với tỉ số tương tự bên △ACN thành (MG + NG)/AG. Chứng minh △BMD = △CND (g.c.g) ⇒ DM = DN ⇒ MG + NG = 2GD = AG.',
        toolsUsed: ['Định lí Thalès', 'Trọng tâm của △'],
        steps: [
          {
            title: 'Bước 1: Cộng 2 tỉ số về chung mẫu AG',
            text: 'Tương tự câu a, trong △ACN có FG // CN ⇒ CF/AF = NG/AG. Cộng lại: BE/AE + CF/AF = (MG + NG) / AG. (*)',
            highlight: { polygons: ['ACN'], segments: ['FG', 'CN'] }
          },
          {
            title: 'Bước 2: Chứng minh DM = DN bằng △BMD = △CND',
            text: 'Xét △BMD và △CND (do BM // CN): ∠MBD = ∠NCD (so le trong), BD = CD, ∠BDM = ∠CDN (đối đỉnh) ⇒ △BMD = △CND (g.c.g) ⇒ DM = DN.',
            highlight: { polygons: ['BMD', 'CND'], segments: ['DM', 'DN', 'BM', 'CN'], points: ['D'] }
          },
          {
            title: 'Bước 3: Rút gọn MG + NG = 2GD = AG',
            text: 'Trên trục A-G-M-D-N: MG + NG = (GD - DM) + (GD + DN) = 2GD = AG (vì G là trọng tâm △ABC). Thay vào (*): AG / AG = 1.',
            highlight: { segments: ['AG', 'GD', 'MG', 'NG'], points: ['A', 'G', 'M', 'D', 'N'] }
          }
        ]
      },
      {
        id: '11c',
        label: 'c) AB/AE + AC/AF = 3',
        level: 'TRUNG BÌNH',
        hint: 'Tách tử số AB = AE + BE và AC = AF + CF, chia xuống rồi thay kết quả câu b (= 1).',
        toolsUsed: ['Biến đổi đại số'],
        steps: [
          {
            title: 'Bước 1: Tách tử số & thay câu b',
            text: 'AB/AE + AC/AF = (AE+BE)/AE + (AF+CF)/AF = (1 + BE/AE) + (1 + CF/AF) = 2 + (BE/AE + CF/AF) = 2 + 1 = 3.',
            highlight: { segments: ['AB', 'AC', 'AE', 'AF'] }
          }
        ]
      }
    ]
  },
  {
    id: 12,
    round: 1,
    level: 'DỄ + KHÓ',
    title: 'Bài 12 — Hình chữ nhật & Trực tâm',
    shortDesc: 'Kỹ thuật Trực tâm + HBH giống hệt Bài 7c!',
    statement: 'Hình chữ nhật ABCD có AB = 2AD. Vẽ BH ⊥ AC. Gọi M, N, P lần lượt là trung điểm của AH, BH, CD.',
    dragHint: 'Kéo điểm để thu phóng hình chữ nhật (vẫn giữ tỉ lệ AB = 2AD) để quan sát rõ từng góc vuông!',
    parts: [
      {
        id: '12a',
        label: 'a) MNCP là hình bình hành',
        level: 'DỄ',
        hint: 'MN là ĐTB △ABH ⇒ MN // AB và MN = ½ AB. P là TĐ CD ⇒ PC // AB và PC = ½ AB.',
        toolsUsed: ['Đường trung bình của △', 'Dấu hiệu Hình bình hành'],
        steps: [
          {
            title: 'Bước 1: Đường trung bình MN của △ABH',
            text: 'Xét △ABH có M, N là TĐ AH, BH ⇒ MN là ĐTB △ABH ⇒ MN // AB và MN = ½ AB (1).',
            highlight: { polygons: ['ABH'], segments: ['MN', 'AB'], points: ['M', 'N'] }
          },
          {
            title: 'Bước 2: Kết luận MNCP là HBH',
            text: 'ABCD là HCN, P là TĐ CD ⇒ PC // AB và PC = ½ CD = ½ AB (2). Từ (1),(2) ⇒ MN // PC và MN = PC ⇒ MNCP là hình bình hành.',
            highlight: { polygons: ['MNCP'], segments: ['MN', 'PC'] }
          }
        ]
      },
      {
        id: '12b',
        label: 'b) Chứng minh MP ⊥ BM',
        level: 'KHÓ',
        hint: 'Giống hệt Bài 7c: đổi MP → CN (do MP // CN), rồi C/M N là trực tâm △BMC!',
        toolsUsed: ['Dấu hiệu Hình bình hành', 'Trực tâm của △'],
        steps: [
          {
            title: 'Bước 1: Tìm 2 đường cao trong △BMC',
            text: 'Xét △BMC có: BN ⊥ MC (do BH ⊥ AC) và MN ⊥ BC (do MN // AB và AB ⊥ BC).',
            highlight: { polygons: ['BMC'], segments: ['BN', 'MC', 'MN', 'BC'], points: ['N'] }
          },
          {
            title: 'Bước 2: Kết luận N là trực tâm ⇒ MP ⊥ BM',
            text: 'Hai đường cao BN, MN cắt nhau tại N ⇒ N là trực tâm △BMC ⇒ CN ⊥ BM. Mà MNCP là HBH nên MP // CN ⇒ MP ⊥ BM.',
            highlight: { segments: ['CN', 'BM', 'MP'], rightAngles: ['N_MP'] }
          }
        ]
      },
      {
        id: '12c',
        label: 'c) I là TĐ BP, J = MC ∩ NP. C/M IJ // HN',
        level: 'TRUNG BÌNH',
        hint: 'Rất ngắn! J là TĐ NP (2 ĐC HBH MNCP) ⇒ IJ là đường trung bình △BNP.',
        toolsUsed: ['Đường trung bình của △', 'Tính chất Hình bình hành'],
        steps: [
          {
            title: 'Bước 1: Dùng đường trung bình △BNP',
            text: 'MNCP là HBH có 2 ĐC MC, NP cắt tại J ⇒ J là TĐ NP. Xét △BNP có I là TĐ BP, J là TĐ NP ⇒ IJ là ĐTB △BNP ⇒ IJ // BN. Mà B, N, H thẳng hàng ⇒ IJ // HN.',
            highlight: { polygons: ['BNP'], segments: ['IJ', 'BN', 'HN'], points: ['I', 'J'] },
            showAux: true
          }
        ]
      }
    ]
  }
];

const GeometrySim = {
  initialized: false,
  activeMode: 'problems', // 'problems' | 'quads' | 'tools'
  currentProblemId: 1,
  currentPartIdx: 0,
  currentStepIdx: 0,
  showAuxLines: true,
  showMarks: true,
  isSketching: false,
  sketchStrokes: [],
  currentSketch: null,

  // Interactive runtime state for dragging & sliders
  dragTarget: null,
  state: {
    // Problem 1
    p1_Ax: 310, p1_Ay: 60, p1_Bx: 140, p1_Cx: 480, p1_By: 360,
    // Problem 2
    p2_Ax: 90, p2_Bx: 470, p2_By: 340, p2_Cy: 110,
    // Problem 3
    p3_Kx: 430, p3_Ky: 70, p3_Mx: 110, p3_Dx: 490, p3_My: 330,
    // Problem 4
    p4_animT: 0, p4_animating: false, p4_animId: null,
    // Problem 5
    p5_x: 5,
    // Problem 6
    p6_Ax: 300, p6_Ay: 65, p6_Bx: 140, p6_Cx: 460, p6_By: 345,
    // Problem 7
    p7_Bx: 300, p7_By: 65, p7_Ax: 130, p7_Cx: 470, p7_Ay: 330,
    // Problem 8
    p8_angle: 0.65, p8_KRatio: 0.72,
    // Problem 9
    p9_isSquare: false,
    // Problem 11
    p11_eRatio: 0.58,
    // Selected quad/tool
    selectedQuadId: 'hinh-thang-can',
    selectedToolId: 'duong-trung-binh'
  },

  init() {
    if (!this.initialized) {
      this.cacheElements();
      this.renderProblemList();
      this.renderQuadMap();
      this.renderToolsAndKeywords();
      this.setupCanvasEvents();
      this.initialized = true;
    }
    this.selectProblem(this.currentProblemId);
    if (window.lucide) lucide.createIcons();
  },

  copyParentLink() {
    const isPublicWeb = window.location.protocol.startsWith('http') && !window.location.hostname.includes('localhost') && !window.location.hostname.startsWith('127.0.0.') && !window.location.hostname.startsWith('192.168.');
    const baseUrl = isPublicWeb
      ? window.location.href.substring(0, window.location.href.lastIndexOf('/') + 1)
      : 'https://hoang030206dz-cyber.github.io/tutor-hub/';
    const url = `${baseUrl}hinh-hoc-8.html?bai=${this.currentProblemId}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(() => {
        if (typeof showToast === 'function') {
          showToast(`✅ Đã copy link gửi phụ huynh: ${url}`, 'success');
        } else {
          alert(`Đã copy link:\n${url}`);
        }
      });
    } else {
      prompt('Copy link bên dưới gửi cho phụ huynh:', url);
    }
  },

  cacheElements() {
    this.els = {
      canvas: document.getElementById('gs-canvas'),
      problemList: document.getElementById('gs-problem-list'),
      roundFilter: document.getElementById('gs-round-filter'),
      probTitle: document.getElementById('gs-prob-title'),
      probLevel: document.getElementById('gs-prob-level'),
      probStatement: document.getElementById('gs-prob-statement'),
      dragHint: document.getElementById('gs-drag-hint'),
      partsTabs: document.getElementById('gs-parts-tabs'),
      hintBox: document.getElementById('gs-hint-box'),
      toolsBadges: document.getElementById('gs-tools-badges'),
      stepsList: document.getElementById('gs-steps-list'),
      extraControls: document.getElementById('gs-extra-controls'),
      modeProblems: document.getElementById('gs-mode-problems'),
      modeQuads: document.getElementById('gs-mode-quads'),
      modeTools: document.getElementById('gs-mode-tools'),
      quadDetail: document.getElementById('gs-quad-detail'),
      quadCanvas: document.getElementById('gs-quad-canvas')
    };
  },

  switchMode(mode) {
    this.activeMode = mode;
    document.querySelectorAll('.gs-mode-btn').forEach(btn => {
      const isAct = btn.getAttribute('data-mode') === mode;
      btn.classList.toggle('bg-emerald-600', isAct);
      btn.classList.toggle('text-white', isAct);
      btn.classList.toggle('shadow-xs', isAct);
      btn.classList.toggle('bg-white', !isAct);
      btn.classList.toggle('dark:bg-slate-800', !isAct);
      btn.classList.toggle('text-slate-700', !isAct);
      btn.classList.toggle('dark:text-slate-200', !isAct);
    });

    this.els.modeProblems?.classList.toggle('hidden', mode !== 'problems');
    this.els.modeQuads?.classList.toggle('hidden', mode !== 'quads');
    this.els.modeTools?.classList.toggle('hidden', mode !== 'tools');

    if (mode === 'problems') this.drawCurrentProblem();
    if (mode === 'quads') this.selectQuad(this.state.selectedQuadId);
    if (window.lucide) lucide.createIcons();
  },

  renderProblemList() {
    if (!this.els.problemList) return;
    const roundVal = this.els.roundFilter?.value || 'all';
    const roundLabels = {
      1: { text: 'Vòng 1 • Lấy điểm chắc chắn', cls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300' },
      2: { text: 'Vòng 2 • Trung bình', cls: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300' },
      3: { text: 'Vòng 3 • Câu phân loại', cls: 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300' }
    };

    const filtered = GEOMETRY_PROBLEMS.filter(p => roundVal === 'all' || String(p.round) === roundVal);
    let html = '';
    filtered.forEach(p => {
      const active = p.id === this.currentProblemId;
      const rInfo = roundLabels[p.round];
      html += `
        <button onclick="GeometrySim.selectProblem(${p.id})" class="w-full text-left p-2.5 rounded-xl border transition-all cursor-pointer ${
          active
            ? 'bg-emerald-50/90 border-emerald-500 dark:bg-emerald-950/40 dark:border-emerald-500 shadow-xs'
            : 'bg-white dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700/70 hover:border-emerald-300 dark:hover:border-emerald-700'
        }">
          <div class="flex items-center justify-between gap-2 mb-1">
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${rInfo.cls}">Vòng ${p.round} • ${p.level}</span>
            ${active ? '<span class="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">● Đang xem</span>' : ''}
          </div>
          <div class="text-xs font-bold text-slate-900 dark:text-white truncate">${p.title}</div>
          <div class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">${p.shortDesc}</div>
        </button>
      `;
    });

    this.els.problemList.innerHTML = html;
  },

  selectProblem(id) {
    this.stopAnimation();
    this.currentProblemId = id;
    this.currentPartIdx = 0;
    this.currentStepIdx = 0;
    this.sketchStrokes = [];
    this.renderProblemList();
    this.renderProblemDetails();
    this.drawCurrentProblem();
  },

  selectPart(idx) {
    this.currentPartIdx = idx;
    this.currentStepIdx = 0;
    this.renderProblemDetails();
    this.drawCurrentProblem();
  },

  selectStep(idx) {
    this.currentStepIdx = idx;
    this.renderProblemDetails();
    this.drawCurrentProblem();
  },

  prevStep() {
    if (this.currentStepIdx > 0) {
      this.selectStep(this.currentStepIdx - 1);
    }
  },

  nextStep() {
    const prob = GEOMETRY_PROBLEMS.find(p => p.id === this.currentProblemId);
    const part = prob?.parts[this.currentPartIdx];
    if (part && this.currentStepIdx < part.steps.length - 1) {
      this.selectStep(this.currentStepIdx + 1);
    }
  },

  toggleAuxLines() {
    this.showAuxLines = !this.showAuxLines;
    const btn = document.getElementById('gs-btn-aux');
    if (btn) {
      btn.classList.toggle('bg-amber-100', this.showAuxLines);
      btn.classList.toggle('border-amber-400', this.showAuxLines);
      btn.classList.toggle('text-amber-800', this.showAuxLines);
    }
    this.drawCurrentProblem();
  },

  toggleMarks() {
    this.showMarks = !this.showMarks;
    const btn = document.getElementById('gs-btn-marks');
    if (btn) {
      btn.classList.toggle('bg-indigo-100', this.showMarks);
      btn.classList.toggle('border-indigo-400', this.showMarks);
      btn.classList.toggle('text-indigo-800', this.showMarks);
    }
    this.drawCurrentProblem();
  },

  toggleSketchMode() {
    this.isSketching = !this.isSketching;
    const btn = document.getElementById('gs-btn-sketch');
    if (btn) {
      btn.classList.toggle('bg-rose-600', this.isSketching);
      btn.classList.toggle('text-white', this.isSketching);
    }
    if (this.els.canvas) {
      this.els.canvas.style.cursor = this.isSketching ? 'crosshair' : 'grab';
    }
  },

  clearSketch() {
    this.sketchStrokes = [];
    this.drawCurrentProblem();
  },

  resetGeometryState() {
    this.state.p1_Ax = 310; this.state.p1_Ay = 60; this.state.p1_Bx = 140; this.state.p1_Cx = 480;
    this.state.p2_Ax = 90; this.state.p2_Bx = 470; this.state.p2_Cy = 110;
    this.state.p3_Kx = 430; this.state.p3_Ky = 70;
    this.state.p5_x = 5;
    this.state.p6_Ax = 300; this.state.p6_Ay = 65;
    this.state.p7_Bx = 300; this.state.p7_By = 65;
    this.state.p8_angle = 0.65; this.state.p8_KRatio = 0.72;
    this.state.p9_isSquare = false;
    this.state.p11_eRatio = 0.58;
    this.sketchStrokes = [];
    this.renderProblemDetails();
    this.drawCurrentProblem();
  },

  renderProblemDetails() {
    const prob = GEOMETRY_PROBLEMS.find(p => p.id === this.currentProblemId);
    if (!prob) return;
    const part = prob.parts[this.currentPartIdx] || prob.parts[0];
    const step = part.steps[this.currentStepIdx] || part.steps[0];

    if (this.els.probTitle) this.els.probTitle.textContent = prob.title;
    if (this.els.probLevel) {
      this.els.probLevel.textContent = `Vòng ${prob.round} • ${prob.level}`;
    }
    if (this.els.probStatement) this.els.probStatement.textContent = prob.statement;
    if (this.els.dragHint) this.els.dragHint.textContent = prob.dragHint;

    // Parts tabs
    if (this.els.partsTabs) {
      this.els.partsTabs.innerHTML = prob.parts.map((pt, i) => `
        <button onclick="GeometrySim.selectPart(${i})" class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
          i === this.currentPartIdx
            ? 'bg-emerald-600 text-white shadow-xs'
            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
        }">${pt.label}</button>
      `).join('');
    }

    // Hint & Tools
    if (this.els.hintBox) this.els.hintBox.textContent = part.hint;
    if (this.els.toolsBadges) {
      this.els.toolsBadges.innerHTML = (part.toolsUsed || []).map(t => `
        <span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800">★ ${t}</span>
      `).join('');
    }

    // Steps list
    if (this.els.stepsList) {
      this.els.stepsList.innerHTML = part.steps.map((st, i) => {
        const isCurrent = i === this.currentStepIdx;
        const isDone = i < this.currentStepIdx;
        return `
          <div onclick="GeometrySim.selectStep(${i})" class="p-3 rounded-xl border transition-all cursor-pointer ${
            isCurrent
              ? 'bg-emerald-50/90 border-emerald-500 dark:bg-emerald-950/40 dark:border-emerald-500 shadow-xs ring-1 ring-emerald-500/30'
              : isDone
                ? 'bg-slate-50/80 border-slate-200 dark:bg-slate-800/40 dark:border-slate-700 opacity-85'
                : 'bg-white border-slate-200 dark:bg-slate-800/70 dark:border-slate-700 hover:border-emerald-300'
          }">
            <div class="flex items-center justify-between gap-2 mb-1">
              <span class="text-xs font-extrabold ${isCurrent ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-800 dark:text-slate-200'}">
                ${isDone ? '✅ ' : isCurrent ? '👉 ' : '○ '}${st.title}
              </span>
            </div>
            <p class="text-xs leading-relaxed text-slate-700 dark:text-slate-300">${st.text}</p>
          </div>
        `;
      }).join('');
    }

    // Extra interactive controls (sliders / animations / square toggle)
    if (this.els.extraControls) {
      let extraHtml = '';
      if (prob.id === 4) {
        extraHtml = `
          <div class="flex items-center justify-between gap-3 bg-indigo-50 dark:bg-indigo-950/40 p-2.5 rounded-xl border border-indigo-200 dark:border-indigo-800">
            <div class="text-xs text-indigo-800 dark:text-indigo-200 font-semibold">
              🏃 Mô phỏng An (từ B) & Hải (từ C) cùng đi bộ tới D:
            </div>
            <button onclick="GeometrySim.toggleProb4Anim()" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer shadow-xs shrink-0">
              ${this.state.p4_animating ? '⏸ Dừng' : '▶ Chạy mô phỏng'}
            </button>
          </div>
        `;
      } else if (prob.id === 5) {
        const x = this.state.p5_x;
        const l = (20 - x).toFixed(1);
        const w = (10 + x).toFixed(1);
        const s = ((20 - x) * (10 + x)).toFixed(1);
        extraHtml = `
          <div class="bg-amber-50 dark:bg-amber-950/30 p-3 rounded-xl border border-amber-200 dark:border-amber-800 space-y-2">
            <div class="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
              <span>Kéo giá trị x = <span class="text-rose-600 dark:text-rose-400 text-sm">${x} m</span></span>
              <span>Dài = ${l}m • Rộng = ${w}m • <span class="text-emerald-700 dark:text-emerald-400">Diện tích S = ${s} m²</span></span>
            </div>
            <input type="range" min="0.5" max="19.5" step="0.5" value="${x}" oninput="GeometrySim.setProb5X(this.value)" class="w-full accent-emerald-600 cursor-pointer">
          </div>
        `;
      } else if (prob.id === 8 && part.id === '8d') {
        extraHtml = `
          <div class="bg-emerald-50 dark:bg-emerald-950/30 p-2.5 rounded-xl border border-emerald-200 dark:border-emerald-800 space-y-1.5">
            <div class="flex items-center justify-between text-xs font-bold text-emerald-800 dark:text-emerald-200">
              <span>Kéo điểm K trên cạnh BC (hoặc kéo trực tiếp trên hình):</span>
            </div>
            <input type="range" min="0.05" max="0.95" step="0.01" value="${this.state.p8_KRatio}" oninput="GeometrySim.setProb8K(this.value)" class="w-full accent-emerald-600 cursor-pointer">
          </div>
        `;
      } else if (prob.id === 9 && part.id === '9d') {
        extraHtml = `
          <div class="flex items-center justify-between gap-3 bg-rose-50 dark:bg-rose-950/30 p-2.5 rounded-xl border border-rose-200 dark:border-rose-800">
            <span class="text-xs font-bold text-rose-800 dark:text-rose-200">Thử biến đổi △ABC thành tam giác vuông cân (AB = AC):</span>
            <button onclick="GeometrySim.toggleProb9Square()" class="px-3 py-1.5 rounded-lg ${this.state.p9_isSquare ? 'bg-emerald-600' : 'bg-rose-600'} text-white text-xs font-bold cursor-pointer shadow-xs shrink-0">
              ${this.state.p9_isSquare ? '✓ Đang là Vuông Cân (AB = AC)' : 'Biến thành AB = AC'}
            </button>
          </div>
        `;
      } else if (prob.id === 11) {
        extraHtml = `
          <div class="bg-indigo-50 dark:bg-indigo-950/30 p-2.5 rounded-xl border border-indigo-200 dark:border-indigo-800 space-y-1.5">
            <div class="flex items-center justify-between text-xs font-bold text-indigo-800 dark:text-indigo-200">
              <span>Xoay đường thẳng EF quanh trọng tâm G:</span>
            </div>
            <input type="range" min="0.40" max="0.88" step="0.01" value="${this.state.p11_eRatio}" oninput="GeometrySim.setProb11E(this.value)" class="w-full accent-indigo-600 cursor-pointer">
          </div>
        `;
      }
      this.els.extraControls.innerHTML = extraHtml;
      this.els.extraControls.classList.toggle('hidden', !extraHtml);
    }
  },

  setProb5X(val) {
    this.state.p5_x = parseFloat(val);
    this.renderProblemDetails();
    this.drawCurrentProblem();
  },

  setProb8K(val) {
    this.state.p8_KRatio = parseFloat(val);
    this.drawCurrentProblem();
  },

  toggleProb9Square() {
    this.state.p9_isSquare = !this.state.p9_isSquare;
    this.renderProblemDetails();
    this.drawCurrentProblem();
  },

  setProb11E(val) {
    this.state.p11_eRatio = parseFloat(val);
    this.drawCurrentProblem();
  },

  stopAnimation() {
    this.state.p4_animating = false;
    if (this.state.p4_animId) {
      cancelAnimationFrame(this.state.p4_animId);
      this.state.p4_animId = null;
    }
  },

  toggleProb4Anim() {
    if (this.state.p4_animating) {
      this.stopAnimation();
      this.renderProblemDetails();
      return;
    }
    this.state.p4_animating = true;
    this.state.p4_animT = 0;
    this.renderProblemDetails();
    const tick = () => {
      if (!this.state.p4_animating) return;
      this.state.p4_animT += 0.008;
      if (this.state.p4_animT >= 1) {
        this.state.p4_animT = 1;
        this.state.p4_animating = false;
        this.renderProblemDetails();
      }
      this.drawCurrentProblem();
      if (this.state.p4_animating) {
        this.state.p4_animId = requestAnimationFrame(tick);
      }
    };
    this.state.p4_animId = requestAnimationFrame(tick);
  },

  // ================== GEOMETRY MATH HELPERS ==================
  mid(p1, p2) { return { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 }; },
  lerp(p1, p2, t) { return { x: p1.x + (p2.x - p1.x) * t, y: p1.y + (p2.y - p1.y) * t }; },
  dist(p1, p2) { return Math.hypot(p2.x - p1.x, p2.y - p1.y); },
  project(P, A, B) {
    const dx = B.x - A.x, dy = B.y - A.y;
    const len2 = dx * dx + dy * dy;
    if (len2 === 0) return { x: A.x, y: A.y };
    const t = ((P.x - A.x) * dx + (P.y - A.y) * dy) / len2;
    return { x: A.x + t * dx, y: A.y + t * dy };
  },
  intersect(A, B, C, D) {
    const a1 = B.y - A.y, b1 = A.x - B.x, c1 = a1 * A.x + b1 * A.y;
    const a2 = D.y - C.y, b2 = C.x - D.x, c2 = a2 * C.x + b2 * C.y;
    const det = a1 * b2 - a2 * b1;
    if (Math.abs(det) < 1e-6) return null;
    return { x: (b2 * c1 - b1 * c2) / det, y: (a1 * c2 - a2 * c1) / det };
  },
  reflect(P, M) { return { x: 2 * M.x - P.x, y: 2 * M.y - P.y }; },

  // ================== CANVAS DRAWING PRIMITIVES ==================
  setupCanvas(canvas, w = 640, h = 420) {
    if (!canvas) return null;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = '100%';
    canvas.style.maxWidth = `${w}px`;
    canvas.style.aspectRatio = `${w} / ${h}`;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    // Clean grid background
    const isDark = document.documentElement.classList.contains('dark');
    ctx.fillStyle = isDark ? '#0f172a' : '#ffffff';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.08)' : 'rgba(148, 163, 184, 0.14)';
    ctx.lineWidth = 1;
    for (let x = 20; x < w; x += 20) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 20; y < h; y += 20) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
    return { ctx, w, h, isDark };
  },

  drawPolygonFill(ctx, pts, color = 'rgba(16, 185, 129, 0.18)') {
    if (!pts || pts.length < 3) return;
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  },

  drawSeg(ctx, p1, p2, opts = {}) {
    if (!p1 || !p2) return;
    ctx.save();
    ctx.strokeStyle = opts.color || '#1e293b';
    ctx.lineWidth = opts.width || 2;
    if (opts.dashed) ctx.setLineDash([6, 4]);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
    ctx.restore();
  },

  drawRightAngle(ctx, V, P1, P2, size = 10, color = '#ef4444') {
    if (!this.showMarks || !V || !P1 || !P2) return;
    const d1 = this.dist(V, P1), d2 = this.dist(V, P2);
    if (d1 < 1 || d2 < 1) return;
    const u1 = { x: (P1.x - V.x) / d1 * size, y: (P1.y - V.y) / d1 * size };
    const u2 = { x: (P2.x - V.x) / d2 * size, y: (P2.y - V.y) / d2 * size };
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(V.x + u1.x, V.y + u1.y);
    ctx.lineTo(V.x + u1.x + u2.x, V.y + u1.y + u2.y);
    ctx.lineTo(V.x + u2.x, V.y + u2.y);
    ctx.stroke();
    ctx.restore();
  },

  drawTickMarks(ctx, p1, p2, count = 1, color = '#0284c7') {
    if (!this.showMarks || !p1 || !p2) return;
    const m = this.mid(p1, p2);
    const dx = p2.x - p1.x, dy = p2.y - p1.y;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len, uy = dy / len;
    const nx = -uy, ny = ux;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.8;
    const offset = (count - 1) * 2.5;
    for (let i = 0; i < count; i++) {
      const shift = -offset + i * 5;
      const cx = m.x + ux * shift, cy = m.y + uy * shift;
      ctx.beginPath();
      ctx.moveTo(cx - nx * 5, cy - ny * 5);
      ctx.lineTo(cx + nx * 5, cy + ny * 5);
      ctx.stroke();
    }
    ctx.restore();
  },

  drawPoint(ctx, pt, label, opts = {}) {
    if (!pt) return;
    const isDark = document.documentElement.classList.contains('dark');
    ctx.save();
    if (opts.draggable) {
      ctx.fillStyle = 'rgba(16, 185, 129, 0.25)';
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 11, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = opts.highlight ? '#f59e0b' : (opts.draggable ? '#10b981' : (opts.color || (isDark ? '#f8fafc' : '#0f172a')));
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, opts.r || (opts.draggable ? 5 : 3.5), 0, Math.PI * 2);
    ctx.fill();
    if (label) {
      ctx.font = `bold ${opts.fontSize || 13}px 'Plus Jakarta Sans', sans-serif`;
      ctx.fillStyle = opts.highlight ? '#d97706' : (isDark ? '#f8fafc' : '#0f172a');
      ctx.fillText(label, pt.x + (opts.dx ?? 7), pt.y + (opts.dy ?? -7));
    }
    ctx.restore();
  },

  drawLabel(ctx, text, x, y, color = '#0284c7', size = 12) {
    ctx.save();
    ctx.font = `bold ${size}px 'Plus Jakarta Sans', sans-serif`;
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
    ctx.restore();
  },

  // ================== MAIN PROBLEM RENDERER ==================
  drawCurrentProblem() {
    const setup = this.setupCanvas(this.els.canvas, 640, 420);
    if (!setup) return;
    const { ctx, w, h, isDark } = setup;

    const mainCol = isDark ? '#e2e8f0' : '#0f172a';
    const auxCol = '#f97316';
    const hlCol = '#10b981';
    const fillCol = isDark ? 'rgba(16, 185, 129, 0.22)' : 'rgba(16, 185, 129, 0.16)';

    const prob = GEOMETRY_PROBLEMS.find(p => p.id === this.currentProblemId);
    const part = prob?.parts[this.currentPartIdx];
    const step = part?.steps[this.currentStepIdx];
    const hl = step?.highlight || {};
    const showAux = this.showAuxLines && (step?.showAux !== false);

    this.activeDragPoints = []; // Store { id, pt, onDrag }

    switch (this.currentProblemId) {
      case 1: {
        const A = { x: this.state.p1_Ax, y: this.state.p1_Ay };
        const B = { x: this.state.p1_Bx, y: this.state.p1_By };
        const C = { x: this.state.p1_Cx, y: this.state.p1_By };
        const G = this.lerp(A, B, 0.25), H = this.lerp(A, B, 0.5), I = this.lerp(A, B, 0.75);
        const F = this.lerp(A, C, 0.25), E = this.lerp(A, C, 0.5), D = this.lerp(A, C, 0.75);
        const pts = { A, B, C, G, H, I, F, E, D };

        if (hl.polygons?.includes('ABC')) this.drawPolygonFill(ctx, [A, B, C], fillCol);
        if (hl.polygons?.includes('AHE')) this.drawPolygonFill(ctx, [A, H, E], 'rgba(245, 158, 11, 0.22)');

        this.drawSeg(ctx, A, B, { color: mainCol, width: 2.2 });
        this.drawSeg(ctx, A, C, { color: mainCol, width: 2.2 });
        this.drawSeg(ctx, B, C, { color: hl.segments?.includes('BC') ? hlCol : mainCol, width: hl.segments?.includes('BC') ? 3.5 : 2.2 });
        this.drawSeg(ctx, G, F, { color: hl.segments?.includes('GF') ? '#f59e0b' : mainCol, width: hl.segments?.includes('GF') ? 3.5 : 2 });
        this.drawSeg(ctx, H, E, { color: hl.segments?.includes('HE') ? hlCol : mainCol, width: hl.segments?.includes('HE') ? 3.5 : 2 });
        this.drawSeg(ctx, I, D, { color: mainCol, width: 1.8 });

        [A, G, H, I].forEach((p, idx) => this.drawTickMarks(ctx, p, [G, H, I, B][idx], 1, '#0284c7'));
        [A, F, E, D].forEach((p, idx) => this.drawTickMarks(ctx, p, [F, E, D, C][idx], 2, '#0284c7'));

        this.drawLabel(ctx, 'BC = 120 cm', (B.x + C.x) / 2 - 35, B.y + 22, mainCol);
        if (this.currentStepIdx >= 1) this.drawLabel(ctx, 'HE = 60 cm', E.x + 14, E.y + 4, '#059669');
        if (this.currentStepIdx >= 2) this.drawLabel(ctx, 'GF = 30 cm', F.x + 14, F.y + 4, '#d97706');

        Object.entries(pts).forEach(([k, pt]) => {
          this.drawPoint(ctx, pt, k, {
            draggable: k === 'A',
            highlight: hl.points?.includes(k),
            dx: (k === 'B' || k === 'G' || k === 'H' || k === 'I') ? -18 : 8,
            dy: k === 'A' ? -10 : 4
          });
        });

        this.activeDragPoints.push({
          pt: A,
          onDrag: (nx, ny) => {
            this.state.p1_Ax = Math.max(180, Math.min(460, nx));
            this.state.p1_Ay = Math.max(30, Math.min(200, ny));
          }
        });
        break;
      }

      case 2: {
        const A = { x: this.state.p2_Ax, y: this.state.p2_By };
        const B = { x: this.state.p2_Bx, y: this.state.p2_By };
        const C = { x: this.state.p2_Bx, y: this.state.p2_Cy };
        const M = this.mid(A, B);
        const N = this.mid(A, C);
        const pts = { A, B, C, M, N };

        if (hl.polygons?.includes('ABC')) this.drawPolygonFill(ctx, [A, B, C], fillCol);

        this.drawSeg(ctx, A, B, { color: mainCol, width: 2.2 });
        this.drawSeg(ctx, B, C, { color: hl.segments?.includes('BC') ? hlCol : '#059669', width: hl.segments?.includes('BC') ? 4 : 3 });
        this.drawSeg(ctx, A, C, { color: mainCol, width: 2 });
        this.drawSeg(ctx, M, N, { color: hl.segments?.includes('MN') ? '#f59e0b' : '#b45309', width: hl.segments?.includes('MN') ? 3.5 : 2.5 });

        this.drawRightAngle(ctx, M, A, N, 10);
        this.drawRightAngle(ctx, B, A, C, 10);
        this.drawTickMarks(ctx, A, M, 1, '#0284c7');
        this.drawTickMarks(ctx, M, B, 1, '#0284c7');
        if (this.currentStepIdx >= 1) {
          this.drawTickMarks(ctx, A, N, 2, '#10b981');
          this.drawTickMarks(ctx, N, C, 2, '#10b981');
        }

        this.drawLabel(ctx, 'Cọc 2,25 m', M.x + 8, (M.y + N.y) / 2, '#d97706');
        this.drawLabel(ctx, this.currentStepIdx >= 2 ? 'Cây BC = 4,5 m' : 'Cây BC = ?', B.x + 12, (B.y + C.y) / 2, '#059669');

        Object.entries(pts).forEach(([k, pt]) => {
          this.drawPoint(ctx, pt, k, {
            draggable: k === 'C' || k === 'A',
            highlight: hl.points?.includes(k),
            dx: k === 'A' ? -16 : 8,
            dy: (k === 'A' || k === 'M' || k === 'B') ? 18 : -8
          });
        });

        this.activeDragPoints.push(
          { pt: C, onDrag: (nx, ny) => { this.state.p2_Cy = Math.max(40, Math.min(250, ny)); this.state.p2_Bx = Math.max(320, Math.min(550, nx)); } },
          { pt: A, onDrag: (nx) => { this.state.p2_Ax = Math.max(40, Math.min(240, nx)); } }
        );
        break;
      }

      case 3: {
        const M = { x: this.state.p3_Mx, y: this.state.p3_My };
        const D = { x: this.state.p3_Dx, y: this.state.p3_My };
        const K = { x: this.state.p3_Kx, y: this.state.p3_Ky };
        const A = this.mid(M, K);
        const B = this.mid(M, D);
        const pts = { M, D, K, A, B };

        if (hl.polygons?.includes('MKD')) this.drawPolygonFill(ctx, [M, K, D], fillCol);

        // Draw lake oval between A-B and K-D
        ctx.save();
        ctx.fillStyle = isDark ? 'rgba(14, 165, 233, 0.25)' : 'rgba(56, 189, 248, 0.22)';
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        const lx = (B.x + D.x) / 2 - 20, ly = M.y - 45;
        ctx.ellipse(lx, ly, 58, 28, -0.2, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#0369a1';
        ctx.font = 'bold 11px sans-serif';
        ctx.fillText('Hố nước', lx - 22, ly + 4);
        ctx.restore();

        this.drawSeg(ctx, M, K, { color: mainCol, width: 2.2 });
        this.drawSeg(ctx, M, D, { color: mainCol, width: 2.2 });
        this.drawSeg(ctx, K, D, { color: hl.segments?.includes('KD') ? '#0284c7' : mainCol, width: hl.segments?.includes('KD') ? 3.5 : 2.2 });
        this.drawSeg(ctx, A, B, { color: hl.segments?.includes('AB') ? hlCol : mainCol, width: hl.segments?.includes('AB') ? 3.5 : 2 });

        this.drawTickMarks(ctx, M, A, 1, '#0284c7'); this.drawTickMarks(ctx, A, K, 1, '#0284c7');
        this.drawTickMarks(ctx, M, B, 2, '#0284c7'); this.drawTickMarks(ctx, B, D, 2, '#0284c7');

        this.drawLabel(ctx, 'KD = 225 m', (K.x + D.x) / 2 + 10, (K.y + D.y) / 2, '#0284c7');
        if (this.currentStepIdx >= 1) this.drawLabel(ctx, 'AB = 112,5 m', A.x - 10, A.y + 38, '#059669');

        Object.entries(pts).forEach(([k, pt]) => {
          this.drawPoint(ctx, pt, k, { draggable: k === 'K', highlight: hl.points?.includes(k), dy: (k === 'M' || k === 'B' || k === 'D') ? 18 : -10 });
        });

        this.activeDragPoints.push({
          pt: K,
          onDrag: (nx, ny) => { this.state.p3_Kx = Math.max(250, Math.min(560, nx)); this.state.p3_Ky = Math.max(35, Math.min(220, ny)); }
        });
        break;
      }

      case 4: {
        const s = 220;
        const N = { x: 180, y: 310 }, C = { x: 180 + s, y: 310 }, A = { x: 180 + s, y: 310 - s }, M = { x: 180, y: 310 - s };
        const B = this.mid(A, M);
        const D = this.intersect(A, N, B, C);
        const O = this.mid(M, C);
        const pts = { M, B, A, N, C, D, O };

        if (hl.polygons?.includes('AMNC')) this.drawPolygonFill(ctx, [M, A, C, N], 'rgba(99, 102, 241, 0.10)');
        if (hl.polygons?.includes('DAB')) this.drawPolygonFill(ctx, [D, A, B], 'rgba(16, 185, 129, 0.20)');
        if (hl.polygons?.includes('DNC')) this.drawPolygonFill(ctx, [D, N, C], 'rgba(245, 158, 11, 0.20)');

        [ [M, A], [A, C], [C, N], [N, M], [A, N], [B, C] ].forEach(([p1, p2]) => this.drawSeg(ctx, p1, p2, { color: mainCol, width: 2.2 }));
        if (showAux) this.drawSeg(ctx, M, C, { color: auxCol, width: 1.8, dashed: true });
        this.drawRightAngle(ctx, N, M, C, 10);

        // Animate An & Hai walking
        const t = this.state.p4_animT;
        if (t > 0) {
          const anPos = this.lerp(B, D, t);
          const haiPos = this.lerp(C, D, t);
          this.drawPoint(ctx, anPos, 'An', { color: '#10b981', r: 6, dx: -22, dy: -8 });
          this.drawPoint(ctx, haiPos, 'Hải', { color: '#ef4444', r: 6, dx: 8, dy: 14 });
        }

        this.drawLabel(ctx, 'Nhà An (B)', B.x - 24, B.y - 12, '#059669', 11);
        this.drawLabel(ctx, 'Nhà Hải (C)', C.x + 8, C.y + 18, '#ef4444', 11);

        Object.entries(pts).forEach(([k, pt]) => {
          if (k === 'O' && !showAux) return;
          this.drawPoint(ctx, pt, k, { highlight: hl.points?.includes(k), dy: (k === 'N' || k === 'C') ? 18 : -8 });
        });
        break;
      }

      case 5: {
        const x = this.state.p5_x;
        const scale = 10;
        const ox = 40, oy = 70;
        const w1 = (20 - x) * scale, h1 = (10 + x) * scale;
        const area = (20 - x) * (10 + x);

        // Original 20x10 dashed
        ctx.save();
        ctx.strokeStyle = '#94a3b8';
        ctx.setLineDash([5, 5]);
        ctx.strokeRect(ox, oy, 20 * scale, 10 * scale);
        ctx.restore();

        // New rectangle
        ctx.save();
        ctx.fillStyle = Math.abs(x - 5) < 0.01 ? 'rgba(16, 185, 129, 0.28)' : 'rgba(59, 130, 246, 0.22)';
        ctx.strokeStyle = Math.abs(x - 5) < 0.01 ? '#059669' : '#2563eb';
        ctx.lineWidth = 2.5;
        ctx.fillRect(ox, oy, w1, h1);
        ctx.strokeRect(ox, oy, w1, h1);
        ctx.restore();

        this.drawLabel(ctx, `Dài: ${(20 - x).toFixed(1)} m`, ox + 6, oy - 8, '#2563eb');
        this.drawLabel(ctx, `Rộng: ${(10 + x).toFixed(1)} m`, ox + 6, oy + h1 + 18, '#2563eb');
        this.drawLabel(ctx, `S = ${area.toFixed(1)} m²`, ox + w1 / 2 - 35, oy + h1 / 2 + 5, isDark ? '#fff' : '#0f172a', 14);
        if (Math.abs(x - 5) < 0.01) {
          this.drawLabel(ctx, '★ HÌNH VUÔNG MAX 225 m²!', ox, oy + h1 + 38, '#059669', 13);
        }

        // Parabol Chart on the right side
        const gx = 330, gy = 330, gw = 260, gh = 220;
        this.drawSeg(ctx, { x: gx, y: gy }, { x: gx + gw, y: gy }, { color: mainCol, width: 1.5 });
        this.drawSeg(ctx, { x: gx, y: gy }, { x: gx, y: gy - gh }, { color: mainCol, width: 1.5 });
        this.drawLabel(ctx, 'x (m)', gx + gw - 25, gy + 18, mainCol, 11);
        this.drawLabel(ctx, 'S (m²)', gx - 10, gy - gh - 10, mainCol, 11);

        ctx.save();
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let t = 0; t <= 20; t += 0.5) {
          const st = (20 - t) * (10 + t);
          const px = gx + (t / 20) * (gw - 20);
          const py = gy - (st / 250) * (gh - 20);
          if (t === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();

        // Peak at x=5
        const pkX = gx + (5 / 20) * (gw - 20), pkY = gy - (225 / 250) * (gh - 20);
        this.drawSeg(ctx, { x: pkX, y: gy }, { x: pkX, y: pkY }, { color: '#10b981', dashed: true, width: 1.5 });
        this.drawPoint(ctx, { x: pkX, y: pkY }, 'Đỉnh (5; 225)', { color: '#10b981', r: 4, dx: 6, dy: -6 });

        // Current x dot
        const curX = gx + (x / 20) * (gw - 20), curY = gy - (area / 250) * (gh - 20);
        this.drawPoint(ctx, { x: curX, y: curY }, `x=${x}`, { color: '#ef4444', r: 6, dx: 6, dy: 14 });
        break;
      }

      case 6: {
        const A = { x: this.state.p6_Ax, y: this.state.p6_Ay };
        const B = { x: this.state.p6_Bx, y: this.state.p6_By };
        const C = { x: this.state.p6_Cx, y: this.state.p6_By };
        const M = this.mid(A, B), N = this.mid(A, C), P = this.mid(B, C);
        const Q = this.reflect(P, N);
        const pts = { A, B, C, M, N, P, Q };

        if (hl.polygons?.includes('PMAQ')) this.drawPolygonFill(ctx, [P, M, A, Q], 'rgba(2, 132, 199, 0.22)');
        if (hl.polygons?.includes('BMNC')) this.drawPolygonFill(ctx, [B, M, N, C], 'rgba(16, 185, 129, 0.22)');
        if (hl.polygons?.includes('ABPQ')) this.drawPolygonFill(ctx, [A, B, P, Q], 'rgba(99, 102, 241, 0.22)');
        if (hl.polygons?.includes('AMPN')) this.drawPolygonFill(ctx, [A, M, P, N], 'rgba(245, 158, 11, 0.24)');
        if (hl.polygons?.includes('APCQ')) this.drawPolygonFill(ctx, [A, P, C, Q], 'rgba(236, 72, 153, 0.22)');

        [ [A, B], [B, C], [C, A], [P, Q], [A, Q], [C, Q], [M, N], [M, P], [A, P] ].forEach(([p1, p2]) => {
          this.drawSeg(ctx, p1, p2, { color: mainCol, width: 2 });
        });

        this.drawRightAngle(ctx, P, A, C, 10);
        this.drawTickMarks(ctx, A, M, 1); this.drawTickMarks(ctx, M, B, 1);
        this.drawTickMarks(ctx, A, N, 1); this.drawTickMarks(ctx, N, C, 1);
        this.drawTickMarks(ctx, P, N, 2, '#f59e0b'); this.drawTickMarks(ctx, N, Q, 2, '#f59e0b');

        Object.entries(pts).forEach(([k, pt]) => {
          this.drawPoint(ctx, pt, k, { draggable: k === 'A', highlight: hl.points?.includes(k), dx: (k === 'B' || k === 'M') ? -16 : 8, dy: (k === 'B' || k === 'P' || k === 'C') ? 18 : -8 });
        });
        this.activeDragPoints.push({
          pt: A,
          onDrag: (nx, ny) => { this.state.p6_Ax = Math.max(200, Math.min(400, nx)); this.state.p6_Ay = Math.max(30, Math.min(200, ny)); }
        });
        break;
      }

      case 7: {
        const B = { x: this.state.p7_Bx, y: this.state.p7_By };
        const A = { x: this.state.p7_Ax, y: this.state.p7_Ay };
        const C = { x: this.state.p7_Cx, y: this.state.p7_Ay };
        const H = this.mid(A, C), M = this.mid(B, C);
        const K = this.reflect(H, M);
        const E = this.project(C, A, K);
        const N = this.mid(E, A);
        const I = this.mid(C, E);
        const pts = { A, B, C, H, M, K, E, N, I };

        if (hl.polygons?.includes('BKCH')) this.drawPolygonFill(ctx, [B, K, C, H], 'rgba(2, 132, 199, 0.2)');
        if (hl.polygons?.includes('BKIN')) this.drawPolygonFill(ctx, [B, K, I, N], 'rgba(99, 102, 241, 0.22)');
        if (hl.polygons?.includes('KNC')) this.drawPolygonFill(ctx, [K, N, C], 'rgba(16, 185, 129, 0.18)');

        [ [A, B], [B, C], [A, C], [B, H], [H, M], [B, K], [K, C], [H, K], [A, K], [C, E], [B, N], [C, N] ].forEach(([p1, p2]) => {
          this.drawSeg(ctx, p1, p2, { color: mainCol, width: 1.9 });
        });

        if (showAux) {
          this.drawSeg(ctx, N, I, { color: auxCol, width: 2.2, dashed: true });
          this.drawSeg(ctx, K, I, { color: auxCol, width: 2.2, dashed: true });
        }

        this.drawRightAngle(ctx, H, B, C, 10);
        this.drawRightAngle(ctx, E, A, C, 9);

        Object.entries(pts).forEach(([k, pt]) => {
          if (k === 'I' && !showAux) return;
          this.drawPoint(ctx, pt, k, { draggable: k === 'B', highlight: hl.points?.includes(k), dy: (k === 'A' || k === 'H' || k === 'C') ? 18 : -8 });
        });
        this.activeDragPoints.push({
          pt: B,
          onDrag: (nx, ny) => { this.state.p7_Bx = Math.max(200, Math.min(400, nx)); this.state.p7_By = Math.max(30, Math.min(180, ny)); }
        });
        break;
      }

      case 8: {
        const B = { x: 90, y: 330 }, C = { x: 550, y: 330 };
        const cx = (B.x + C.x) / 2, r = (C.x - B.x) / 2;
        const ang = Math.PI - this.state.p8_angle; // acute at A
        const A = { x: cx + r * Math.cos(ang + 0.55), y: B.y - r * Math.sin(ang + 0.55) };
        // Ensure AB < AC cleanly:
        const A_fixed = { x: 240, y: 120 };
        const vecB = { x: B.x - A_fixed.x, y: B.y - A_fixed.y };
        // Use exact Thales circle so angle A = 90 deg always
        const theta = this.state.p8_angle; // 0.35..1.15
        const A_pt = { x: cx - r * Math.cos(theta), y: B.y - r * Math.sin(theta) };
        const H = { x: A_pt.x, y: B.y };
        const D = this.project(H, A_pt, B);
        const E = this.project(H, A_pt, C);
        const M = this.mid(B, H), N = this.mid(H, C);
        const P = this.mid(A_pt, H);
        const K = this.lerp(B, C, this.state.p8_KRatio);
        const pts = { A: A_pt, B, C, H, D, E, M, N, P };

        if (hl.polygons?.includes('ADHE')) this.drawPolygonFill(ctx, [A_pt, D, H, E], 'rgba(2, 132, 199, 0.22)');
        if (hl.polygons?.includes('MDEN')) this.drawPolygonFill(ctx, [M, D, E, N], 'rgba(16, 185, 129, 0.22)');
        if (hl.polygons?.includes('ABN')) this.drawPolygonFill(ctx, [A_pt, B, N], 'rgba(99, 102, 241, 0.16)');

        [ [A_pt, B], [B, C], [C, A_pt], [A_pt, H], [H, D], [H, E], [D, E], [M, D], [N, E] ].forEach(([p1, p2]) => {
          this.drawSeg(ctx, p1, p2, { color: mainCol, width: 2 });
        });

        if (showAux) {
          this.drawSeg(ctx, P, N, { color: auxCol, width: 2, dashed: true });
          this.drawSeg(ctx, A_pt, N, { color: auxCol, width: 1.6, dashed: true });
        }

        if (hl.showK) {
          this.drawSeg(ctx, A_pt, K, { color: '#ef4444', width: 2.5 });
          this.drawPoint(ctx, K, 'K', { draggable: true, color: '#ef4444', dy: 18 });
          const lenAK = (this.dist(A_pt, K) / 30).toFixed(2);
          const lenAH = (this.dist(A_pt, H) / 30).toFixed(2);
          this.drawLabel(ctx, `AK = ${lenAK} cm  |  AH = ${lenAH} cm`, 360, 55, '#ef4444', 13);
          this.activeDragPoints.push({
            pt: K,
            onDrag: (nx) => { this.state.p8_KRatio = Math.max(0.05, Math.min(0.95, (nx - B.x) / (C.x - B.x))); }
          });
        }

        this.drawRightAngle(ctx, A_pt, B, C, 10);
        this.drawRightAngle(ctx, H, A_pt, C, 9);
        this.drawRightAngle(ctx, D, H, A_pt, 8);
        this.drawRightAngle(ctx, E, H, A_pt, 8);

        Object.entries(pts).forEach(([k, pt]) => {
          this.drawPoint(ctx, pt, k, { draggable: k === 'A', highlight: hl.points?.includes(k), dy: (k === 'B' || k === 'M' || k === 'H' || k === 'N' || k === 'C') ? 18 : -8 });
        });
        this.activeDragPoints.push({
          pt: A_pt,
          onDrag: (nx) => {
            const val = Math.max(-0.9, Math.min(0.9, (cx - nx) / r));
            this.state.p8_angle = Math.max(0.35, Math.min(2.5, Math.acos(val)));
          }
        });
        break;
      }

      case 9: {
        const B = { x: 110, y: 260 }, C = { x: 490, y: 260 };
        const cx = (B.x + C.x) / 2, r = (C.x - B.x) / 2;
        const theta = this.state.p9_isSquare ? Math.PI / 2 : 0.72; // pi/2 => AB = AC
        const A = { x: cx + r * Math.cos(Math.PI - theta), y: B.y - r * Math.sin(Math.PI - theta) };
        const H = { x: A.x, y: B.y };
        const D = this.mid(A, C), M = this.mid(A, B);
        const E = this.reflect(H, D), N = this.reflect(H, M);
        const K = this.reflect(A, H);
        const I = { x: 2 * H.x - C.x, y: B.y };
        const pts = { A, B, C, H, D, E, M, N, I, K };

        if (hl.polygons?.includes('AHCE')) this.drawPolygonFill(ctx, [A, H, C, E], 'rgba(2, 132, 199, 0.22)');
        if (hl.polygons?.includes('AHBN')) this.drawPolygonFill(ctx, [A, H, B, N], 'rgba(16, 185, 129, 0.18)');
        if (hl.polygons?.includes('AEHI')) this.drawPolygonFill(ctx, [A, E, H, I], 'rgba(99, 102, 241, 0.22)');
        if (hl.polygons?.includes('CAIK')) this.drawPolygonFill(ctx, [C, A, I, K], 'rgba(245, 158, 11, 0.22)');

        [ [A, B], [B, C], [C, A], [A, K], [H, E], [H, N], [A, E], [E, C], [A, N], [N, B], [A, I], [I, K], [K, C] ].forEach(([p1, p2]) => {
          this.drawSeg(ctx, p1, p2, { color: mainCol, width: 1.8 });
        });
        if (showAux) this.drawSeg(ctx, D, M, { color: auxCol, width: 2.2, dashed: true });

        this.drawRightAngle(ctx, H, A, C, 9);
        this.drawRightAngle(ctx, A, B, C, 9);
        Object.entries(pts).forEach(([k, pt]) => {
          this.drawPoint(ctx, pt, k, { highlight: hl.points?.includes(k), dy: (k === 'K' || k === 'B' || k === 'I' || k === 'H' || k === 'C') ? 16 : -8 });
        });
        break;
      }

      case 10: {
        const B = { x: 100, y: 310 }, C = { x: 540, y: 310 };
        const cx = (B.x + C.x) / 2, r = (C.x - B.x) / 2;
        const A = { x: cx - r * Math.cos(1.15), y: B.y - r * Math.sin(1.15) };
        const M = this.mid(B, C);
        const D = this.project(M, A, B), E = this.project(M, A, C);
        const H = { x: A.x, y: B.y };
        const F = this.mid(A, H);
        const G = this.intersect(B, F, D, H);
        const I = this.mid(F, M);
        const K = this.mid(B, G);
        const pts = { A, B, C, M, D, E, H, F, G, I, K };

        if (hl.polygons?.includes('ADME')) this.drawPolygonFill(ctx, [A, D, M, E], 'rgba(2, 132, 199, 0.22)');
        if (hl.polygons?.includes('ABH')) this.drawPolygonFill(ctx, [A, B, H], 'rgba(16, 185, 129, 0.16)');

        [ [A, B], [B, C], [C, A], [A, M], [D, E], [M, D], [M, E], [A, H], [B, F], [D, H], [F, M], [G, C] ].forEach(([p1, p2]) => {
          this.drawSeg(ctx, p1, p2, { color: mainCol, width: 1.9 });
        });

        if (showAux) {
          this.drawSeg(ctx, K, M, { color: auxCol, width: 2.2, dashed: true });
          this.drawSeg(ctx, G, I, { color: '#ef4444', width: 2.5 });
        }

        this.drawRightAngle(ctx, A, B, C, 9);
        this.drawRightAngle(ctx, D, M, B, 8);
        this.drawRightAngle(ctx, E, M, C, 8);
        this.drawRightAngle(ctx, H, A, C, 8);

        Object.entries(pts).forEach(([k, pt]) => {
          if (k === 'K' && !showAux) return;
          this.drawPoint(ctx, pt, k, { highlight: hl.points?.includes(k), dy: (k === 'B' || k === 'H' || k === 'M' || k === 'C') ? 18 : -8 });
        });
        break;
      }

      case 11: {
        const A = { x: 290, y: 45 }, B = { x: 110, y: 290 }, C = { x: 510, y: 290 };
        const D = this.mid(B, C);
        const G = this.lerp(A, D, 2 / 3);
        const E = this.lerp(A, B, this.state.p11_eRatio);
        const F = this.intersect(E, G, A, C);
        // BM // EF => vector E->G
        const B_dir = { x: B.x + (F.x - E.x), y: B.y + (F.y - E.y) };
        const C_dir = { x: C.x + (F.x - E.x), y: C.y + (F.y - E.y) };
        const M = this.intersect(A, D, B, B_dir);
        const N = this.intersect(A, D, C, C_dir);
        const pts = { A, B, C, D, G, E, F, M, N };

        if (hl.polygons?.includes('ABM')) this.drawPolygonFill(ctx, [A, B, M], 'rgba(2, 132, 199, 0.16)');
        if (hl.polygons?.includes('ACN')) this.drawPolygonFill(ctx, [A, C, N], 'rgba(16, 185, 129, 0.16)');

        [ [A, B], [B, C], [C, A], [A, N], [E, F] ].forEach(([p1, p2]) => this.drawSeg(ctx, p1, p2, { color: mainCol, width: 2 }));
        this.drawSeg(ctx, B, M, { color: auxCol, width: 1.8, dashed: true });
        this.drawSeg(ctx, C, N, { color: auxCol, width: 1.8, dashed: true });

        Object.entries(pts).forEach(([k, pt]) => {
          this.drawPoint(ctx, pt, k, { draggable: k === 'E', highlight: hl.points?.includes(k), dx: (k === 'B' || k === 'E') ? -18 : 8 });
        });

        // Trục số A-G-M-D-N ở đáy canvas
        const axY = 375, xA = 90, xD = 370;
        const lenAD = this.dist(A, D);
        const ratioMG = this.dist(M, G) / lenAD, ratioNG = this.dist(N, G) / lenAD;
        const valAG = 2.0, valGD = 1.0;
        const valMG = (this.dist(M, G) / (lenAD * 2 / 3)) * 2;
        const valNG = (this.dist(N, G) / (lenAD * 2 / 3)) * 2;

        this.drawSeg(ctx, { x: xA, y: axY }, { x: 540, y: axY }, { color: '#6366f1', width: 2 });
        const xG = xA + 180;
        const xM = xA + (this.dist(A, M) / lenAD) * 270;
        const xN = xA + (this.dist(A, N) / lenAD) * 270;
        [ ['A', xA], ['G', xG], ['M', xM], ['D', xA + 270], ['N', xN] ].forEach(([lb, xp]) => {
          this.drawPoint(ctx, { x: xp, y: axY }, lb, { color: '#4f46e5', r: 4, dy: -10 });
        });
        this.drawLabel(ctx, `MG=${valMG.toFixed(2)} | NG=${valNG.toFixed(2)} | MG+NG=${(valMG + valNG).toFixed(2)} = AG (2.00) ⇒ BE/AE + CF/AF = 1`, 90, 405, '#059669', 11.5);

        this.activeDragPoints.push({
          pt: E,
          onDrag: (nx, ny) => {
            const t = ((ny - A.y) / (B.y - A.y));
            this.state.p11_eRatio = Math.max(0.40, Math.min(0.88, t));
          }
        });
        break;
      }

      case 12: {
        const A = { x: 110, y: 80 }, B = { x: 510, y: 80 }, C = { x: 510, y: 280 }, D = { x: 110, y: 280 };
        const H = this.project(B, A, C);
        const M = this.mid(A, H), N = this.mid(B, H), P = this.mid(C, D);
        const J = this.mid(N, P), I = this.mid(B, P);
        const pts = { A, B, C, D, H, M, N, P, I, J };

        if (hl.polygons?.includes('MNCP')) this.drawPolygonFill(ctx, [M, N, C, P], 'rgba(2, 132, 199, 0.2)');
        if (hl.polygons?.includes('BMC')) this.drawPolygonFill(ctx, [B, M, C], 'rgba(16, 185, 129, 0.16)');
        if (hl.polygons?.includes('BNP')) this.drawPolygonFill(ctx, [B, N, P], 'rgba(245, 158, 11, 0.2)');

        [ [A, B], [B, C], [C, D], [D, A], [A, C], [B, H], [M, N], [N, C], [M, P], [B, M], [M, C], [N, P], [B, P] ].forEach(([p1, p2]) => {
          this.drawSeg(ctx, p1, p2, { color: mainCol, width: 1.9 });
        });
        if (showAux) this.drawSeg(ctx, I, J, { color: auxCol, width: 2.5, dashed: true });

        this.drawRightAngle(ctx, H, B, C, 9);
        this.drawRightAngle(ctx, A, B, D, 9);
        Object.entries(pts).forEach(([k, pt]) => {
          this.drawPoint(ctx, pt, k, { highlight: hl.points?.includes(k), dy: (k === 'D' || k === 'P' || k === 'C') ? 18 : -8 });
        });
        break;
      }
    }

    // Draw user freehand sketch overlays
    this.sketchStrokes.forEach(st => {
      if (st.length < 2) return;
      ctx.save();
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(st[0].x, st[0].y);
      for (let i = 1; i < st.length; i++) ctx.lineTo(st[i].x, st[i].y);
      ctx.stroke();
      ctx.restore();
    });
  },

  setupCanvasEvents() {
    const canvas = this.els.canvas;
    if (!canvas) return;

    const getPt = (e) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: (e.clientX - rect.left) * (640 / rect.width),
        y: (e.clientY - rect.top) * (420 / rect.height)
      };
    };

    canvas.addEventListener('pointerdown', (e) => {
      const pt = getPt(e);
      if (this.isSketching) {
        this.currentSketch = [pt];
        this.sketchStrokes.push(this.currentSketch);
        canvas.setPointerCapture(e.pointerId);
        return;
      }
      // Check draggable points
      const hit = (this.activeDragPoints || []).find(d => Math.hypot(d.pt.x - pt.x, d.pt.y - pt.y) < 18);
      if (hit) {
        this.dragTarget = hit;
        canvas.setPointerCapture(e.pointerId);
        canvas.style.cursor = 'grabbing';
      }
    });

    canvas.addEventListener('pointermove', (e) => {
      const pt = getPt(e);
      if (this.isSketching && this.currentSketch) {
        this.currentSketch.push(pt);
        this.drawCurrentProblem();
        return;
      }
      if (this.dragTarget) {
        this.dragTarget.onDrag(pt.x, pt.y);
        this.drawCurrentProblem();
      }
    });

    const endDrag = () => {
      this.currentSketch = null;
      this.dragTarget = null;
      canvas.style.cursor = this.isSketching ? 'crosshair' : 'grab';
    };
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);
  },

  // ================== MODE 2: QUADRILATERAL MINDMAP ==================
  renderQuadMap() {
    const container = document.getElementById('gs-quad-buttons');
    if (!container) return;
    container.innerHTML = GEOMETRY_NOTEBOOK.quadrilaterals.map(q => `
      <button onclick="GeometrySim.selectQuad('${q.id}')" data-quad="${q.id}" class="gs-quad-btn px-3 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-between gap-2 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-emerald-400">
        <span class="flex items-center gap-2">
          <span class="w-3 h-3 rounded-full" style="background:${q.color}"></span>
          <span>${q.name}</span>
        </span>
        <span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">${q.badge}</span>
      </button>
    `).join('');
  },

  selectQuad(id) {
    this.state.selectedQuadId = id;
    const q = GEOMETRY_NOTEBOOK.quadrilaterals.find(item => item.id === id);
    if (!q) return;

    document.querySelectorAll('.gs-quad-btn').forEach(btn => {
      const act = btn.getAttribute('data-quad') === id;
      btn.classList.toggle('ring-2', act);
      btn.classList.toggle('ring-emerald-500', act);
      btn.classList.toggle('bg-emerald-50', act);
      btn.classList.toggle('dark:bg-emerald-950/40', act);
    });

    // Render card info
    if (this.els.quadDetail) {
      this.els.quadDetail.innerHTML = `
        <div class="space-y-3">
          <div class="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-2">
            <h3 class="text-base font-extrabold text-slate-900 dark:text-white" style="color:${q.color}">${q.name}</h3>
            <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800">${q.badge}</span>
          </div>
          <div>
            <div class="text-xs font-bold uppercase text-emerald-700 dark:text-emerald-400 mb-1">Dấu hiệu nhận biết:</div>
            <ul class="space-y-1 text-xs text-slate-700 dark:text-slate-300 list-disc pl-4">
              ${q.signs.map(s => `<li>${s}</li>`).join('')}
            </ul>
          </div>
          <div>
            <div class="text-xs font-bold uppercase text-indigo-700 dark:text-indigo-400 mb-1">Tính chất:</div>
            <ul class="space-y-1 text-xs text-slate-700 dark:text-slate-300 list-disc pl-4">
              ${q.props.map(p => `<li>${p}</li>`).join('')}
            </ul>
          </div>
          ${q.note ? `<div class="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-xs text-indigo-800 dark:text-indigo-200 font-medium">💡 ${q.note}</div>` : ''}
          ${q.warning ? `<div class="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200 font-bold">⚠️ ${q.warning}</div>` : ''}
        </div>
      `;
    }

    // Draw quadrilateral preview
    const setup = this.setupCanvas(this.els.quadCanvas, 340, 220);
    if (setup) {
      const { ctx, w, h } = setup;
      const cx = w / 2, cy = h / 2;
      const pts = q.shapePoints.map(p => ({ x: cx + p.x, y: cy + p.y }));
      this.drawPolygonFill(ctx, pts, q.color + '28');
      for (let i = 0; i < 4; i++) {
        this.drawSeg(ctx, pts[i], pts[(i + 1) % 4], { color: q.color, width: 2.8 });
      }
      if (q.diagonals) {
        this.drawSeg(ctx, pts[0], pts[2], { color: '#94a3b8', width: 1.6, dashed: true });
        this.drawSeg(ctx, pts[1], pts[3], { color: '#94a3b8', width: 1.6, dashed: true });
      }
      if (q.rightAngles) {
        q.rightAngles.forEach(idx => this.drawRightAngle(ctx, pts[idx], pts[(idx + 3) % 4], pts[(idx + 1) % 4], 10, '#ef4444'));
      }
      if (q.equalSides) {
        q.equalSides.forEach(([i, j]) => this.drawTickMarks(ctx, pts[i], pts[j], 1, q.color));
      }
      if (q.diagRightAngle) {
        const center = this.mid(pts[0], pts[2]);
        this.drawRightAngle(ctx, center, pts[0], pts[1], 9, '#ef4444');
      }
      ['A', 'B', 'C', 'D'].forEach((lb, i) => this.drawPoint(ctx, pts[i], lb, { color: q.color }));
    }
  },

  // ================== MODE 3: 8 GOLDEN TOOLS & KEYWORDS ==================
  renderToolsAndKeywords() {
    const toolsGrid = document.getElementById('gs-tools-grid');
    const kwTable = document.getElementById('gs-keywords-table');
    if (toolsGrid) {
      toolsGrid.innerHTML = GEOMETRY_NOTEBOOK.goldenTools.map(t => `
        <div class="p-3.5 rounded-2xl bg-white dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 shadow-2xs space-y-2">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-extrabold text-emerald-700 dark:text-emerald-400">#${t.num}. ${t.name}</span>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">${t.appears}</span>
          </div>
          <div class="text-xs text-slate-700 dark:text-slate-300"><strong class="text-slate-900 dark:text-white">Giả thiết:</strong> ${t.condition}</div>
          <div class="text-xs text-indigo-700 dark:text-indigo-300 font-semibold"><strong class="text-indigo-900 dark:text-indigo-200">Suy ra:</strong> ${t.conclusion}</div>
          <div class="text-[11px] text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 p-2 rounded-lg border border-amber-200/70 dark:border-amber-800/50">💡 ${t.tip}</div>
        </div>
      `).join('');
    }
    if (kwTable) {
      kwTable.innerHTML = GEOMETRY_NOTEBOOK.keywords.map(k => `
        <tr class="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50">
          <td class="py-2.5 px-3 text-xs font-bold text-indigo-700 dark:text-indigo-300">${k.kw}</td>
          <td class="py-2.5 px-3 text-xs text-slate-700 dark:text-slate-300">${k.draw}</td>
          <td class="py-2.5 px-3 text-xs font-semibold text-emerald-700 dark:text-emerald-400">${k.think}</td>
        </tr>
      `).join('');
    }
  }
};

window.GeometrySim = GeometrySim;
